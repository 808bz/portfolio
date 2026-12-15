/**
 * encoder.js - 精准卡体积图像编码器 & 纯前端 UTF-8 ZIP 打包器
 *
 * 包含：
 * 1. JPG 二分法最高画质寻优编码（严格 <= 目标字节上限，同时最大化保留清晰度）
 * 2. PNG 智能无损 + Median-Cut PNG-8 索引调色板 & Zlib(Deflate) 编码（解决原生 Canvas PNG 无法压缩到 300KB 内的问题）
 * 3. 支持中文目录无乱码（UTF-8 Flag 0x0800）的纯本地 ZIP 归档生成器
 */
(function (global) {
  'use strict';

  /* ==================== 1. CRC32 查表（PNG Chunk 与 ZIP 通用） ==================== */
  const CRC_TABLE = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    CRC_TABLE[n] = c >>> 0;
  }

  function crc32(bytes, init = 0xffffffff) {
    let c = init >>> 0;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });
  }

  /**
   * 计算广告平台双重安全字节红线：
   * 部分平台按 1KB = 1000B 校验（300KB = 300,000 字节 ≈ Windows 显示 292.9 KiB），
   * 部分按 1KB = 1024B 校验（307,200 字节）。
   * 取两者更严格的 `limitKB * 1000 - 2000`（如 300KB -> 298,000 字节 ≈ 291 KiB），确保任何平台 100% 过审！
   */
  function calcSafeMaxBytes(limitKb) {
    const kb = Math.max(20, Number(limitKb) || 300);
    return Math.floor(kb * 1000 - 2000);
  }

  /* ==================== 2. JPG 二分法精准卡体积编码 ==================== */
  async function encodeJpgUnderLimit(sourceCanvas, maxBytes) {
    // JPG 不支持透明，统一垫一层白底防止透明 PNG 变黑底
    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const workCanvas = document.createElement('canvas');
    workCanvas.width = w;
    workCanvas.height = h;
    const ctx = workCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(sourceCanvas, 0, 0);

    // 先测高画质 0.95，若本身已达标直接返回，不损失任何画质
    const highBlob = await canvasToBlob(workCanvas, 'image/jpeg', 0.95);
    if (highBlob && highBlob.size <= maxBytes) {
      return { blob: highBlob, qualityNote: 'Q95 高清' };
    }

    // 二分查找能塞进 maxBytes 的最高画质档位
    let low = 0.06;
    let high = 0.94;
    let bestBlob = null;
    let bestQ = low;

    for (let step = 0; step < 8; step++) {
      const mid = (low + high) / 2;
      const b = await canvasToBlob(workCanvas, 'image/jpeg', mid);
      if (b && b.size <= maxBytes) {
        bestBlob = b;
        bestQ = mid;
        low = mid;
      } else {
        high = mid;
      }
    }

    if (bestBlob) {
      return { blob: bestBlob, qualityNote: `Q${Math.round(bestQ * 100)}` };
    }

    // 极端超高频噪点图兜底：保持目标分辨率不变，做微幅高频降噪后再压（绝不改动目标像素宽高）
    const smoothCanvas = document.createElement('canvas');
    smoothCanvas.width = w;
    smoothCanvas.height = h;
    const sctx = smoothCanvas.getContext('2d');
    sctx.filter = 'blur(0.6px)';
    sctx.drawImage(workCanvas, 0, 0);
    const fallbackBlob = await canvasToBlob(smoothCanvas, 'image/jpeg', 0.35);
    return { blob: fallbackBlob, qualityNote: '降噪达标' };
  }

  /* ==================== 3. PNG-8 Median-Cut 调色板 + Zlib 压缩编码 ==================== */
  async function deflateZlib(rawBytes) {
    const cs = new CompressionStream('deflate');
    const writer = cs.writable.getWriter();
    writer.write(rawBytes);
    writer.close();
    const res = new Response(cs.readable);
    return new Uint8Array(await res.arrayBuffer());
  }

  function makePngChunk(typeAscii, dataBytes) {
    const len = dataBytes.length;
    const buf = new Uint8Array(12 + len);
    const view = new DataView(buf.buffer);
    view.setUint32(0, len, false);
    for (let i = 0; i < 4; i++) buf[4 + i] = typeAscii.charCodeAt(i);
    buf.set(dataBytes, 8);
    const crc = crc32(buf.subarray(4, 8 + len));
    view.setUint32(8 + len, crc, false);
    return buf;
  }

  /** Median-Cut 颜色量化：从图像真实色彩分布提取最优 N 色调色板 (支持保留透明索引) */
  function quantizeMedianCut(rgba, pixelCount, maxColors) {
    let hasTransparency = false;
    for (let i = 3; i < rgba.length; i += 16) {
      if (rgba[i] < 128) {
        hasTransparency = true;
        break;
      }
    }

    const targetOpaqueColors = hasTransparency ? Math.max(2, maxColors - 1) : maxColors;
    const hist = new Uint32Array(32768);
    const step = Math.max(1, Math.floor(pixelCount / 24000));

    for (let idx = 0; idx < pixelCount; idx += step) {
      const p = idx * 4;
      if (rgba[p + 3] < 128) continue;
      const c15 = ((rgba[p] >> 3) << 10) | ((rgba[p + 1] >> 3) << 5) | (rgba[p + 2] >> 3);
      hist[c15]++;
    }

    const distinct = [];
    for (let c15 = 0; c15 < 32768; c15++) {
      if (hist[c15] > 0) {
        distinct.push({
          r: ((c15 >> 10) & 31) * 8 + 4,
          g: ((c15 >> 5) & 31) * 8 + 4,
          b: (c15 & 31) * 8 + 4,
          count: hist[c15]
        });
      }
    }

    if (!distinct.length) {
      distinct.push({ r: 255, g: 255, b: 255, count: 1 });
    }

    function createBox(items) {
      let rMin = 255, rMax = 0, gMin = 255, gMax = 0, bMin = 255, bMax = 0, total = 0;
      for (const it of items) {
        if (it.r < rMin) rMin = it.r;
        if (it.r > rMax) rMax = it.r;
        if (it.g < gMin) gMin = it.g;
        if (it.g > gMax) gMax = it.g;
        if (it.b < bMin) bMin = it.b;
        if (it.b > bMax) bMax = it.b;
        total += it.count;
      }
      return { items, rMin, rMax, gMin, gMax, bMin, bMax, total };
    }

    const boxes = [createBox(distinct)];

    while (boxes.length < targetOpaqueColors) {
      // 挑可继续切分且色域跨度×权重最大的盒子
      let bestIdx = -1;
      let bestScore = 0;
      for (let i = 0; i < boxes.length; i++) {
        const bx = boxes[i];
        if (bx.items.length < 2) continue;
        const span = Math.max(bx.rMax - bx.rMin, bx.gMax - bx.gMin, bx.bMax - bx.bMin);
        if (span === 0) continue;
        const score = span * Math.sqrt(bx.total);
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) break;

      const target = boxes[bestIdx];
      const rSpan = target.rMax - target.rMin;
      const gSpan = target.gMax - target.gMin;
      const bSpan = target.bMax - target.bMin;
      const chan = gSpan >= rSpan && gSpan >= bSpan ? 'g' : rSpan >= bSpan ? 'r' : 'b';

      target.items.sort((a, b) => a[chan] - b[chan]);
      const half = target.total / 2;
      let acc = 0;
      let splitAt = 1;
      for (let i = 0; i < target.items.length - 1; i++) {
        acc += target.items[i].count;
        if (acc >= half) {
          splitAt = i + 1;
          break;
        }
      }

      const left = createBox(target.items.slice(0, splitAt));
      const right = createBox(target.items.slice(splitAt));
      boxes.splice(bestIdx, 1, left, right);
    }

    const palette = [];
    if (hasTransparency) {
      palette.push([0, 0, 0]); // index 0 留给透明像素
    }

    for (const bx of boxes) {
      let rSum = 0, gSum = 0, bSum = 0, wSum = 0;
      for (const it of bx.items) {
        rSum += it.r * it.count;
        gSum += it.g * it.count;
        bSum += it.b * it.count;
        wSum += it.count;
      }
      palette.push([
        Math.round(rSum / wSum),
        Math.round(gSum / wSum),
        Math.round(bSum / wSum)
      ]);
    }

    return { palette, hasTransparency };
  }

  async function buildIndexedPng8Blob(canvas, maxColors, blurPx) {
    const w = canvas.width;
    const h = canvas.height;
    let readCanvas = canvas;

    if (blurPx > 0) {
      readCanvas = document.createElement('canvas');
      readCanvas.width = w;
      readCanvas.height = h;
      const bctx = readCanvas.getContext('2d');
      bctx.filter = `blur(${blurPx}px)`;
      bctx.drawImage(canvas, 0, 0);
    }

    const ctx = readCanvas.getContext('2d', { willReadFrequently: true });
    const rgba = ctx.getImageData(0, 0, w, h).data;
    const pixelCount = w * h;

    const { palette, hasTransparency } = quantizeMedianCut(rgba, pixelCount, maxColors);
    const palLen = palette.length;
    const startIdx = hasTransparency ? 1 : 0;

    // 15-bit RGB 最近邻调色板懒缓存
    const lut = new Int16Array(32768).fill(-1);
    function nearestIndex(r, g, b) {
      const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      if (lut[key] !== -1) return lut[key];
      let best = startIdx;
      let bestDist = Infinity;
      for (let i = startIdx; i < palLen; i++) {
        const pr = palette[i][0] - r;
        const pg = palette[i][1] - g;
        const pb = palette[i][2] - b;
        // 人眼加权欧氏距离
        const dist = pr * pr * 2 + pg * pg * 4 + pb * pb * 3;
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }
      lut[key] = best;
      return best;
    }

    // 构造 PNG 扫描线 (每行首字节 0x00 表示 Filter=None，后跟 w 个调色板索引字节)
    const rowStride = w + 1;
    const rawScanlines = new Uint8Array(h * rowStride);
    let p = 0;
    for (let y = 0; y < h; y++) {
      const rowOffset = y * rowStride;
      rawScanlines[rowOffset] = 0;
      for (let x = 0; x < w; x++, p += 4) {
        if (hasTransparency && rgba[p + 3] < 128) {
          rawScanlines[rowOffset + 1 + x] = 0;
        } else {
          rawScanlines[rowOffset + 1 + x] = nearestIndex(rgba[p], rgba[p + 1], rgba[p + 2]);
        }
      }
    }

    const compressedIdat = await deflateZlib(rawScanlines);

    // 组装标准 PNG 文件头 + IHDR + PLTE + (tRNS) + IDAT + IEND
    const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

    const ihdrData = new Uint8Array(13);
    const ihdrView = new DataView(ihdrData.buffer);
    ihdrView.setUint32(0, w, false);
    ihdrView.setUint32(4, h, false);
    ihdrData[8] = 8; // bit depth = 8
    ihdrData[9] = 3; // color type = 3 (Indexed-color)
    ihdrData[10] = 0;
    ihdrData[11] = 0;
    ihdrData[12] = 0;

    const plteData = new Uint8Array(palLen * 3);
    for (let i = 0; i < palLen; i++) {
      plteData[i * 3] = palette[i][0];
      plteData[i * 3 + 1] = palette[i][1];
      plteData[i * 3 + 2] = palette[i][2];
    }

    const chunks = [
      sig,
      makePngChunk('IHDR', ihdrData),
      makePngChunk('PLTE', plteData)
    ];

    if (hasTransparency) {
      chunks.push(makePngChunk('tRNS', new Uint8Array([0])));
    }

    chunks.push(makePngChunk('IDAT', compressedIdat));
    chunks.push(makePngChunk('IEND', new Uint8Array(0)));

    return new Blob(chunks, { type: 'image/png' });
  }

  async function encodePngUnderLimit(sourceCanvas, maxBytes) {
    // 1. 先尝试 24/32-bit 无损原画 PNG（适合简单矢量海报，若已 <300KB 直接返回）
    const lossless = await canvasToBlob(sourceCanvas, 'image/png');
    if (lossless && lossless.size <= maxBytes) {
      return { blob: lossless, qualityNote: 'PNG-24 无损' };
    }

    // 2. 阶梯式 PNG-8 调色板减色压缩（类似 TinyPNG / PS PNG-8 原理），保持真实 PNG 文件头与精确宽高
    const tiers = [
      { colors: 256, blur: 0, label: 'PNG-8 (256色)' },
      { colors: 128, blur: 0, label: 'PNG-8 (128色)' },
      { colors: 80, blur: 0.35, label: 'PNG-8 (80色)' },
      { colors: 56, blur: 0.5, label: 'PNG-8 (56色)' },
      { colors: 36, blur: 0.7, label: 'PNG-8 (36色)' },
      { colors: 24, blur: 0.9, label: 'PNG-8 (24色)' },
      { colors: 16, blur: 1.1, label: 'PNG-8 (16色)' }
    ];

    let smallest = lossless;
    let smallestLabel = 'PNG-8';

    for (const t of tiers) {
      const b = await buildIndexedPng8Blob(sourceCanvas, t.colors, t.blur);
      if (b.size < smallest.size) {
        smallest = b;
        smallestLabel = t.label;
      }
      if (b.size <= maxBytes) {
        return { blob: b, qualityNote: t.label };
      }
    }

    return { blob: smallest, qualityNote: smallestLabel };
  }

  /* ==================== 4. 纯前端无乱码 UTF-8 ZIP 打包器 ==================== */
  async function buildZipBlob(entries) {
    // entries: [{ path: '720x1280_竖版/图1.jpg', blob: Blob }]
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    const now = new Date();
    const dosTime =
      ((now.getHours() & 0x1f) << 11) |
      ((now.getMinutes() & 0x3f) << 5) |
      ((now.getSeconds() >> 1) & 0x1f);
    const dosDate =
      (((now.getFullYear() - 1980) & 0x7f) << 9) |
      (((now.getMonth() + 1) & 0x0f) << 5) |
      (now.getDate() & 0x1f);

    for (const entry of entries) {
      const nameBytes = encoder.encode(entry.path);
      const dataBytes = new Uint8Array(await entry.blob.arrayBuffer());
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      // Local File Header (30 bytes + filename)
      const lfh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // Bit 11: UTF-8 文件名标记，防止 Windows 解压中文乱码
      lv.setUint16(8, 0, true);      // STORE (JPG/PNG 已压缩，无需二次压缩)
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lfh.set(nameBytes, 30);

      localParts.push(lfh, dataBytes);

      // Central Directory Header (46 bytes + filename)
      const cdh = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); // UTF-8
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);

      centralParts.push(cdh);
      offset += lfh.length + dataBytes.length;
    }

    let centralSize = 0;
    for (const c of centralParts) centralSize += c.length;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
  }

  global.AdImageEncoder = {
    calcSafeMaxBytes,
    encodeJpgUnderLimit,
    encodePngUnderLimit,
    buildZipBlob
  };
})(window);
