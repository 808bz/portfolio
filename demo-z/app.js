/**
 * app.js - 广告投放图片素材合规处理台主逻辑（内置飞猪 Logo + 自由拖拽位置 + 严格 <300KB）
 */
(function () {
  'use strict';

  const DEFAULT_PRESETS = [
    { id: 'p_720x1280', w: 720, h: 1280, label: '竖版', tag: '720x1280_竖版', checked: true },
    { id: 'p_1280x720', w: 1280, h: 720, label: '横版', tag: '1280x720_横版', checked: true },
    { id: 'p_750x750', w: 750, h: 750, label: '正方形-灯火', tag: '750x750_灯火', checked: true },
    { id: 'p_800x800', w: 800, h: 800, label: '正方形-广点通', tag: '800x800_广点通', checked: true }
  ];

  let presets = loadPresets();
  let sources = []; // [{ id, name, baseName, img, thumbUrl, origW, origH, origSize }]
  let results = []; // [{ id, focusKey, source, preset, filename, folderName, blob, previewUrl, sizeBytes, format, qualityNote, logoRect }]
  const cropFocusMap = new Map(); // `${sourceId}_${preset.id}` -> { x: 0.5, y: 0.5 }
  const logoPosMap = new Map();   // `${sourceId}_${preset.id}` -> { rx: number, ry: number } (单张自定义拖拽后的位置)
  let pasteSeq = 1;

  // 飞猪 Logo 状态（默认开启，默认左上角）
  let logoImg = null;
  let logoSrcUrl = '';
  let logoAnchor = 'top-left'; // top-left | top-center | top-right | bottom-left | bottom-center | bottom-right

  // DOM 引用
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  const clearAllBtn = document.getElementById('clearAllBtn');
  const presetListEl = document.getElementById('presetList');
  const toggleAllPresetsBtn = document.getElementById('toggleAllPresetsBtn');
  const customWInput = document.getElementById('customW');
  const customHInput = document.getElementById('customH');
  const customNameInput = document.getElementById('customName');
  const addCustomBtn = document.getElementById('addCustomBtn');

  // Logo 控件
  const logoEnableCheck = document.getElementById('logoEnableCheck');
  const logoControlsWrap = document.getElementById('logoControlsWrap');
  const currentLogoThumb = document.getElementById('currentLogoThumb');
  const changeLogoBtn = document.getElementById('changeLogoBtn');
  const resetDefaultLogoBtn = document.getElementById('resetDefaultLogoBtn');
  const logoFileInput = document.getElementById('logoFileInput');
  const logoAnchorGrid = document.getElementById('logoAnchorGrid');
  const logoScaleRange = document.getElementById('logoScaleRange');
  const logoScaleVal = document.getElementById('logoScaleVal');
  const logoMarginRange = document.getElementById('logoMarginRange');
  const logoMarginVal = document.getElementById('logoMarginVal');
  const syncLogoDragCheck = document.getElementById('syncLogoDragCheck');

  const fitModeSelect = document.getElementById('fitModeSelect');
  const padColorRow = document.getElementById('padColorRow');
  const autoEdgeColor = document.getElementById('autoEdgeColor');
  const manualBgColor = document.getElementById('manualBgColor');
  const enableRenameCheck = document.getElementById('enableRenameCheck');
  const renameControlsWrap = document.getElementById('renameControlsWrap');
  const renamePrefixInput = document.getElementById('renamePrefixInput');
  const renameStartInput = document.getElementById('renameStartInput');
  const renamePreviewBox = document.getElementById('renamePreviewBox');
  const formatSelect = document.getElementById('formatSelect');
  const maxKbInput = document.getElementById('maxKbInput');
  const processBtn = document.getElementById('processBtn');
  const statsText = document.getElementById('statsText');
  const statsSub = document.getElementById('statsSub');
  const sourceStrip = document.getElementById('sourceStrip');
  const resultsGrid = document.getElementById('resultsGrid');
  const downloadZipBtn = document.getElementById('downloadZipBtn');
  const exportFolderBtn = document.getElementById('exportFolderBtn');

  function loadPresets() {
    try {
      const saved = JSON.parse(localStorage.getItem('ad_img_presets_v1') || 'null');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    return DEFAULT_PRESETS.map((p) => ({ ...p }));
  }

  function savePresets() {
    try {
      localStorage.setItem('ad_img_presets_v1', JSON.stringify(presets));
    } catch {}
  }

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function sanitizeBaseName(filename) {
    return (
      String(filename || '素材')
        .replace(/\.[a-z0-9]{2,5}$/i, '')
        .replace(/[\\/:*?"<>|\r\n\t]+/g, '_')
        .trim()
        .slice(0, 50) || '素材'
    );
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  /**
   * 按你的命名规范计算比例后缀：
   * - 1:1 (如 750x750、800x800) -> 不加任何比例注释 ('')
   * - 9:16 (如 720x1280) -> ' 9 16'
   * - 16:9 (如 1280x720) -> ' 16 9'
   */
  function getRatioSuffix(w, h) {
    if (w === h) return '';
    const g = gcd(w, h);
    const rw = w / g;
    const rh = h / g;
    if (rw <= 32 && rh <= 32) {
      return ` ${rw} ${rh}`;
    }
    return ` ${w} ${h}`;
  }

  /** 计算第 index 张原图的序号字符串（自动保留如 01、02 的前导零位数，也支持单图自定义序号） */
  function getSequenceForIndex(index, customSeq) {
    if (customSeq && String(customSeq).trim()) {
      return String(customSeq).trim().replace(/[\\/:*?"<>|]+/g, '');
    }
    const raw = renameStartInput.value.trim();
    if (!raw) return String(index + 1);
    const m = raw.match(/^(.*?)(\d+)$/);
    if (m) {
      const lead = m[1];
      const digits = m[2];
      const padLen = digits.length;
      const num = parseInt(digits, 10) + index;
      return `${lead}${String(num).padStart(padLen, '0')}`;
    }
    return sources.length > 1 ? `${raw}${index + 1}` : raw;
  }

  /** 根据当前重命名规则生成最终导出文件名 */
  function buildOutputFilename(source, preset, ext) {
    const cleanExt = ext.toLowerCase();
    const ratioSuffix = getRatioSuffix(preset.w, preset.h);
    if (!enableRenameCheck.checked) {
      return `${source.baseName}${ratioSuffix || '_' + preset.tag}.${cleanExt}`;
    }
    const idx = Math.max(0, sources.indexOf(source));
    const prefix = (renamePrefixInput.value || '').replace(/[\\/:*?"<>|\r\n\t]+/g, '').trim();
    const seq = getSequenceForIndex(idx, source.customSeq);
    return `${prefix}${seq}${ratioSuffix}.${cleanExt}`;
  }

  function updateRenamePreviewUI() {
    const ext = formatSelect.value === 'png' ? 'png' : 'jpg';
    const prefix = (renamePrefixInput.value || '').replace(/[\\/:*?"<>|\r\n\t]+/g, '').trim();
    const seq = getSequenceForIndex(0, sources[0]?.customSeq);
    renamePreviewBox.innerHTML =
      `1:1 &nbsp;→ <b>${prefix}${seq}.${ext}</b><br/>` +
      `9:16 → <b>${prefix}${seq} 9 16.${ext}</b><br/>` +
      `16:9 → <b>${prefix}${seq} 16 9.${ext}</b>`;
  }

  /** 修改前缀或序号时，0延迟原地刷新所有已生成卡片的文件名（无需重新压缩画布！） */
  function refreshAllFilenamesLive() {
    try {
      localStorage.setItem(
        'ad_img_rename_v1',
        JSON.stringify({
          enabled: enableRenameCheck.checked,
          prefix: renamePrefixInput.value,
          start: renameStartInput.value
        })
      );
    } catch {}

    updateRenamePreviewUI();
    if (!results.length) return;

    for (const item of results) {
      const ext = item.format.toLowerCase();
      item.filename = buildOutputFilename(item.source, item.preset, ext);
    }
    renderSourceStrip();
    renderResults();
  }

  /* ==================== 0. 初始化内置飞猪 Logo ==================== */
  function loadLogoFromDataUrl(dataUrl, isCustom = false) {
    return new Promise((resolve) => {
      if (!dataUrl) {
        resolve(false);
        return;
      }
      const img = new Image();
      img.onload = () => {
        logoImg = img;
        logoSrcUrl = dataUrl;
        currentLogoThumb.src = dataUrl;
        resetDefaultLogoBtn.style.display = isCustom ? 'inline-flex' : 'none';
        resolve(true);
      };
      img.onerror = () => resolve(false);
      img.src = dataUrl;
    });
  }

  changeLogoBtn.addEventListener('click', () => logoFileInput.click());
  logoFileInput.addEventListener('change', () => {
    const f = logoFileInput.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await loadLogoFromDataUrl(String(reader.result || ''), true);
      if (sources.length) runBatchProcess();
    };
    reader.readAsDataURL(f);
    logoFileInput.value = '';
  });

  resetDefaultLogoBtn.addEventListener('click', async () => {
    await loadLogoFromDataUrl(window.DEFAULT_FEIZHU_LOGO_DATA_URL || '', false);
    if (sources.length) runBatchProcess();
  });

  logoEnableCheck.addEventListener('change', () => {
    logoControlsWrap.style.display = logoEnableCheck.checked ? 'flex' : 'none';
    if (sources.length) runBatchProcess();
  });

  logoAnchorGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.anchor-btn');
    if (!btn) return;
    logoAnchor = btn.dataset.anchor || 'top-left';
    logoAnchorGrid.querySelectorAll('.anchor-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    // 点击全局方位预设时，将所有卡片对齐到该预设角落
    logoPosMap.clear();
    if (sources.length) runBatchProcess();
  });

  logoScaleRange.addEventListener('input', () => {
    logoScaleVal.textContent = `${logoScaleRange.value}%`;
  });
  logoScaleRange.addEventListener('change', () => {
    if (sources.length) runBatchProcess();
  });

  logoMarginRange.addEventListener('input', () => {
    logoMarginVal.textContent = `${logoMarginRange.value}%`;
  });
  logoMarginRange.addEventListener('change', () => {
    logoPosMap.clear();
    if (sources.length) runBatchProcess();
  });

  /* ==================== 1. 渲染尺寸预设列表 ==================== */
  function renderPresets() {
    presetListEl.innerHTML = '';
    for (const p of presets) {
      const row = document.createElement('label');
      row.className = 'preset-item';

      const left = document.createElement('div');
      left.className = 'preset-left';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(p.checked);
      cb.addEventListener('change', () => {
        p.checked = cb.checked;
        savePresets();
        if (sources.length) runBatchProcess();
      });

      const txt = document.createElement('span');
      txt.textContent = p.label;

      left.appendChild(cb);
      left.appendChild(txt);

      const right = document.createElement('div');
      right.style.display = 'flex';
      right.style.alignItems = 'center';
      right.style.gap = '6px';

      const dim = document.createElement('span');
      dim.className = 'preset-dim';
      dim.textContent = `${p.w}×${p.h}`;
      right.appendChild(dim);

      if (p.isCustom) {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'source-remove';
        del.textContent = '×';
        del.title = '删除此自定义尺寸';
        del.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          presets = presets.filter((x) => x.id !== p.id);
          savePresets();
          renderPresets();
          if (sources.length) runBatchProcess();
        });
        right.appendChild(del);
      }

      row.appendChild(left);
      row.appendChild(right);
      presetListEl.appendChild(row);
    }
  }

  toggleAllPresetsBtn.addEventListener('click', () => {
    const allChecked = presets.every((p) => p.checked);
    presets.forEach((p) => {
      p.checked = !allChecked;
    });
    savePresets();
    renderPresets();
    if (sources.length) runBatchProcess();
  });

  addCustomBtn.addEventListener('click', () => {
    const w = parseInt(customWInput.value, 10);
    const h = parseInt(customHInput.value, 10);
    if (!w || !h || w < 32 || h < 32 || w > 5000 || h > 5000) {
      alert('请输入有效的宽高像素（32 ~ 5000）');
      return;
    }
    const label = customNameInput.value.trim() || '自定义版位';
    const cleanLabel = label.replace(/[\\/:*?"<>|\s]+/g, '');
    presets.push({
      id: `custom_${Date.now()}`,
      w,
      h,
      label,
      tag: `${w}x${h}_${cleanLabel}`,
      checked: true,
      isCustom: true
    });
    customWInput.value = '';
    customHInput.value = '';
    customNameInput.value = '';
    savePresets();
    renderPresets();
    if (sources.length) runBatchProcess();
  });

  /* ==================== 2. 导入图片（选文件 / 拖拽 / Ctrl+V 粘贴） ==================== */
  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => resolve({ img, url });
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`无法读取图片: ${file.name}`));
      };
      img.src = url;
    });
  }

  async function addFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (!files.length) return;

    for (const f of files) {
      try {
        const { img, url } = await loadImageFromFile(f);
        const rawName = f.name && f.name !== 'image.png' ? f.name : `粘贴图片_${pasteSeq++}.png`;
        sources.push({
          id: `src_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: rawName,
          baseName: sanitizeBaseName(rawName),
          img,
          thumbUrl: url,
          origW: img.naturalWidth,
          origH: img.naturalHeight,
          origSize: f.size
        });
      } catch (err) {
        console.warn(err);
      }
    }

    renderSourceStrip();
    await runBatchProcess();
  }

  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files);
    fileInput.value = '';
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  });

  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => {
    if (e.target.closest('#dropzone')) return;
    e.preventDefault();
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  });

  window.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const pastedFiles = [];
    for (const item of items) {
      if (item.type && item.type.startsWith('image/')) {
        const f = item.getAsFile();
        if (f) pastedFiles.push(f);
      }
    }
    if (pastedFiles.length) addFiles(pastedFiles);
  });

  clearAllBtn.addEventListener('click', () => {
    sources.forEach((s) => URL.revokeObjectURL(s.thumbUrl));
    results.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    sources = [];
    results = [];
    cropFocusMap.clear();
    logoPosMap.clear();
    renderSourceStrip();
    renderResults();
  });

  function renderSourceStrip() {
    if (!sources.length) {
      sourceStrip.style.display = 'none';
      sourceStrip.innerHTML = '';
      return;
    }
    sourceStrip.style.display = 'flex';
    sourceStrip.innerHTML = '';
    sources.forEach((s, idx) => {
      const chip = document.createElement('div');
      chip.className = 'source-chip';
      const autoSeq = getSequenceForIndex(idx, '');
      const prefix = (renamePrefixInput.value || '').trim();
      const previewBase = enableRenameCheck.checked ? `${prefix}${s.customSeq || autoSeq}` : s.baseName;

      const thumb = document.createElement('img');
      thumb.src = s.thumbUrl;
      thumb.alt = '';

      const infoDiv = document.createElement('div');
      infoDiv.innerHTML = `
        <div style="font-weight:600;max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="导出主名称">${previewBase}</div>
        <div style="color:#94a3b8;font-size:11px;">${s.origW}×${s.origH} · ${formatKb(s.origSize)}</div>
      `;

      // 单张独立改序号小输入框（留空则自动跟随左侧起始序号递增）
      const seqInput = document.createElement('input');
      seqInput.type = 'text';
      seqInput.className = 'input-sm';
      seqInput.style.width = '54px';
      seqInput.style.padding = '3px 5px';
      seqInput.style.textAlign = 'center';
      seqInput.placeholder = autoSeq;
      seqInput.value = s.customSeq || '';
      seqInput.title = '可单独指定这张图的序号(如 08)，留空则按左侧起始序号自动顺延';
      seqInput.addEventListener('change', () => {
        s.customSeq = seqInput.value.trim();
        refreshAllFilenamesLive();
      });

      const rm = document.createElement('button');
      rm.className = 'source-remove';
      rm.type = 'button';
      rm.textContent = '×';
      rm.title = '移除该原图';
      rm.addEventListener('click', () => {
        URL.revokeObjectURL(s.thumbUrl);
        sources = sources.filter((x) => x.id !== s.id);
        renderSourceStrip();
        runBatchProcess();
      });

      chip.appendChild(thumb);
      chip.appendChild(infoDiv);
      if (enableRenameCheck.checked) chip.appendChild(seqInput);
      chip.appendChild(rm);
      sourceStrip.appendChild(chip);
    });
  }

  /* ==================== 3. 画面排版 + 飞猪 Logo 坐标与合成计算 ==================== */
  function detectEdgeColor(img) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 32, 32);
    const d = ctx.getImageData(0, 0, 32, 32).data;
    const coords = [
      [0, 0], [31, 0], [0, 31], [31, 31],
      [15, 0], [15, 31], [0, 15], [31, 15]
    ];
    let r = 0, g = 0, b = 0;
    for (const [x, y] of coords) {
      const idx = (y * 32 + x) * 4;
      r += d[idx];
      g += d[idx + 1];
      b += d[idx + 2];
    }
    const n = coords.length;
    return `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
  }

  /** 绘制不含 Logo 的底图画布（供拖拽 Logo 时作为无重影干净底图，以及合成前基底） */
  function renderBaseCanvas(img, targetW, targetH, mode, focus) {
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const sw = img.naturalWidth;
    const sh = img.naturalHeight;

    if (Math.abs(sw / sh - targetW / targetH) < 0.015 || mode === 'stretch') {
      ctx.drawImage(img, 0, 0, targetW, targetH);
      return canvas;
    }

    if (mode === 'cover-crop') {
      const scale = Math.max(targetW / sw, targetH / sh);
      const drawW = sw * scale;
      const drawH = sh * scale;
      const fx = typeof focus?.x === 'number' ? focus.x : 0.5;
      const fy = typeof focus?.y === 'number' ? focus.y : 0.5;
      const dx = (targetW - drawW) * fx;
      const dy = (targetH - drawH) * fy;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      return canvas;
    }

    if (mode === 'color-pad') {
      ctx.fillStyle = autoEdgeColor.checked ? detectEdgeColor(img) : manualBgColor.value;
      ctx.fillRect(0, 0, targetW, targetH);
      const scale = Math.min(targetW / sw, targetH / sh);
      const drawW = Math.round(sw * scale);
      const drawH = Math.round(sh * scale);
      ctx.drawImage(img, Math.round((targetW - drawW) / 2), Math.round((targetH - drawH) / 2), drawW, drawH);
      return canvas;
    }

    // 默认：blur-pad 高斯模糊背景延展
    const bgScale = Math.max(targetW / sw, targetH / sh) * 1.12;
    const bgW = sw * bgScale;
    const bgH = sh * bgScale;
    ctx.save();
    ctx.filter = 'blur(26px) brightness(0.88) saturate(1.1)';
    ctx.drawImage(img, (targetW - bgW) / 2, (targetH - bgH) / 2, bgW, bgH);
    ctx.restore();

    const fgScale = Math.min(targetW / sw, targetH / sh);
    const fgW = Math.round(sw * fgScale);
    const fgH = Math.round(sh * fgScale);
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 18;
    ctx.drawImage(img, Math.round((targetW - fgW) / 2), Math.round((targetH - fgH) / 2), fgW, fgH);
    ctx.restore();

    return canvas;
  }

  /** 计算当前卡片上飞猪 Logo 的像素坐标与宽高 { x, y, w, h } */
  function computeLogoRect(targetW, targetH, cardKey) {
    if (!logoEnableCheck.checked || !logoImg) return null;

    const shortEdge = Math.min(targetW, targetH);
    const scalePct = parseFloat(logoScaleRange.value) || 13;
    const marginPct = parseFloat(logoMarginRange.value) || 3.5;

    const w = Math.max(16, Math.round(shortEdge * (scalePct / 100)));
    const aspect = (logoImg.naturalWidth || 380) / (logoImg.naturalHeight || 320);
    const h = Math.max(16, Math.round(w / aspect));
    const margin = Math.round(shortEdge * (marginPct / 100));

    const maxX = Math.max(1, targetW - w);
    const maxY = Math.max(1, targetH - h);

    // 若用户在该张卡片上手动拖动过 Logo，按保存的归一化坐标 (rx, ry) 定位
    const custom = logoPosMap.get(cardKey);
    if (custom && typeof custom.rx === 'number' && typeof custom.ry === 'number') {
      return {
        x: Math.round(Math.max(0, Math.min(1, custom.rx)) * maxX),
        y: Math.round(Math.max(0, Math.min(1, custom.ry)) * maxY),
        w,
        h,
        isCustom: true
      };
    }

    let x = margin;
    let y = margin;

    if (logoAnchor.includes('center')) {
      x = Math.round((targetW - w) / 2);
    } else if (logoAnchor.includes('right')) {
      x = Math.max(0, targetW - w - margin);
    }

    if (logoAnchor.startsWith('bottom')) {
      y = Math.max(0, targetH - h - margin);
    } else {
      y = Math.min(maxY, margin);
    }

    return {
      x: Math.max(0, Math.min(maxX, x)),
      y: Math.max(0, Math.min(maxY, y)),
      w,
      h,
      isCustom: false
    };
  }

  function drawLogoOnCanvas(canvas, logoRect) {
    if (!logoRect || !logoImg) return;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(logoImg, logoRect.x, logoRect.y, logoRect.w, logoRect.h);
    ctx.restore();
  }

  /* ==================== 4. 批量生成与 <300KB 压缩 ==================== */
  async function generateSingleItem(source, preset, fitMode, format, maxBytes) {
    const cardKey = `${source.id}_${preset.id}`;
    if (!cropFocusMap.has(cardKey)) {
      cropFocusMap.set(cardKey, { x: 0.5, y: 0.5 });
    }
    const focus = cropFocusMap.get(cardKey);

    const canvas = renderBaseCanvas(source.img, preset.w, preset.h, fitMode, focus);
    const logoRect = computeLogoRect(preset.w, preset.h, cardKey);
    if (logoRect) {
      drawLogoOnCanvas(canvas, logoRect);
    }

    const encoded =
      format === 'png'
        ? await window.AdImageEncoder.encodePngUnderLimit(canvas, maxBytes)
        : await window.AdImageEncoder.encodeJpgUnderLimit(canvas, maxBytes);

    const ext = format === 'png' ? 'png' : 'jpg';
    const filename = buildOutputFilename(source, preset, ext);
    const previewUrl = URL.createObjectURL(encoded.blob);

    return {
      id: cardKey,
      focusKey: cardKey,
      source,
      preset,
      filename,
      folderName: preset.tag,
      blob: encoded.blob,
      previewUrl,
      sizeBytes: encoded.blob.size,
      format: ext.toUpperCase(),
      qualityNote: encoded.qualityNote,
      logoRect
    };
  }

  async function runBatchProcess() {
    results.forEach((r) => URL.revokeObjectURL(r.previewUrl));
    results = [];

    const activePresets = presets.filter((p) => p.checked);
    if (!sources.length || !activePresets.length) {
      renderResults();
      return;
    }

    const fitMode = fitModeSelect.value;
    const format = formatSelect.value;
    const limitKb = Math.max(30, parseInt(maxKbInput.value, 10) || 300);
    const maxBytes = window.AdImageEncoder.calcSafeMaxBytes(limitKb);

    processBtn.disabled = true;
    const totalTasks = sources.length * activePresets.length;
    let done = 0;

    for (const src of sources) {
      for (const preset of activePresets) {
        done++;
        statsText.textContent = `正在合成飞猪 Logo 并压缩素材 (${done} / ${totalTasks})...`;
        const item = await generateSingleItem(src, preset, fitMode, format, maxBytes);
        results.push(item);
      }
    }

    processBtn.disabled = false;
    renderResults();
  }

  /* ==================== 5. 渲染结果网格（支持直接鼠标拖动飞猪 Logo 位置！） ==================== */
  function renderResults() {
    const limitKb = Math.max(30, parseInt(maxKbInput.value, 10) || 300);
    const hardLimitBytes = limitKb * 1024;
    const isCoverMode = fitModeSelect.value === 'cover-crop';

    downloadZipBtn.disabled = results.length === 0;
    exportFolderBtn.disabled = results.length === 0;

    if (!sources.length) {
      statsText.textContent = '尚未导入图片 — 请在左侧选图、拖入图片或按 Ctrl+V 粘贴';
      statsSub.textContent = '导入后自动加上左上角飞猪 Logo 并压到 300KB 以内（每张图的飞猪 Logo 均可鼠标自由拖动改位置）';
      resultsGrid.innerHTML = `
        <div class="empty-box">
          <div style="font-size:36px;margin-bottom:8px;">🐷✨</div>
          <div>把 Gemini 生成完的原图拖进来（或在网页复制图片后按 <b>Ctrl + V</b>）</div>
          <div>自动贴好<b>左上角飞猪 Logo</b>（可在任意预览图上鼠标自由拖动挪位置），并一次性输出 <b>720×1280、1280×720、750×750（灯火）、800×800（广点通）</b> 且严格 <b>&lt; 300KB</b> 的合规成品图！</div>
        </div>
      `;
      return;
    }

    if (!results.length) {
      statsText.textContent = '请在左侧至少勾选 1 个目标投放尺寸';
      resultsGrid.innerHTML = '<div class="empty-box">未勾选任何投放尺寸</div>';
      return;
    }

    const passCount = results.filter((r) => r.sizeBytes < hardLimitBytes).length;
    statsText.textContent = `已生成 ${results.length} 张带 Logo 合规素材（来自 ${sources.length} 张原图），达标 ${passCount}/${results.length} 张`;
    statsSub.textContent = logoEnableCheck.checked
      ? '提示：把鼠标放到任意预览图的「飞猪 Logo」上即可直接按住拖动改位置，松手自动重新压入 300KB 内！'
      : '当前已关闭 Logo 叠加；点击右下角可单张下载，或点右上角一键打包 ZIP。';

    resultsGrid.innerHTML = '';
    const frag = document.createDocumentFragment();

    for (const item of results) {
      const card = document.createElement('div');
      card.className = 'result-card';

      const frame = document.createElement('div');
      frame.className = `preview-frame${isCoverMode ? ' draggable' : ''}`;

      // 1:1 紧贴画布比例的舞台容器，确保百分比 Logo 拖拽热区与真实像素 0 误差对齐
      const stageWrap = document.createElement('div');
      stageWrap.className = 'stage-wrap';

      const imgEl = document.createElement('img');
      imgEl.className = 'main-preview';
      imgEl.src = item.previewUrl;
      imgEl.alt = item.filename;
      stageWrap.appendChild(imgEl);

      // 叠加飞猪 Logo 自由拖拽交互层
      if (item.logoRect && logoImg) {
        const hotspot = document.createElement('div');
        hotspot.className = 'logo-hotspot';
        hotspot.style.left = `${(item.logoRect.x / item.preset.w) * 100}%`;
        hotspot.style.top = `${(item.logoRect.y / item.preset.h) * 100}%`;
        hotspot.style.width = `${(item.logoRect.w / item.preset.w) * 100}%`;
        hotspot.style.height = `${(item.logoRect.h / item.preset.h) * 100}%`;

        const liveLogo = document.createElement('img');
        liveLogo.className = 'live-logo';
        liveLogo.src = logoSrcUrl;
        liveLogo.alt = '';

        const tip = document.createElement('span');
        tip.className = 'logo-badge-tip';
        tip.textContent = '✥ 拖动调整 Logo';

        hotspot.appendChild(liveLogo);
        hotspot.appendChild(tip);
        stageWrap.appendChild(hotspot);

        bindLogoDrag(hotspot, stageWrap, imgEl, item);
      }

      frame.appendChild(stageWrap);

      if (isCoverMode) {
        const tip = document.createElement('span');
        tip.className = 'drag-tip';
        tip.textContent = '拖动背景调构图 · 拖动飞猪调Logo';
        frame.appendChild(tip);
        bindFocalDrag(frame, imgEl, item);
      }

      const body = document.createElement('div');
      body.className = 'card-body';

      const title = document.createElement('div');
      title.className = 'card-title';
      title.textContent = item.filename;
      title.title = item.filename;

      const tags = document.createElement('div');
      tags.className = 'card-tags';

      const isOk = item.sizeBytes <= limitKb * 1000;
      tags.innerHTML = `
        <span class="tag tag-dim">${item.preset.w}×${item.preset.h}</span>
        <span class="tag tag-fmt">${item.format} · ${item.qualityNote}</span>
        <span class="tag ${isOk ? 'tag-ok' : 'tag-warn'}">${isOk ? '✅' : '⚠️'} ${formatKb(item.sizeBytes)}</span>
      `;

      const footer = document.createElement('div');
      footer.className = 'card-footer';

      if (item.logoRect?.isCustom) {
        const resetPosBtn = document.createElement('button');
        resetPosBtn.type = 'button';
        resetPosBtn.className = 'btn btn-ghost';
        resetPosBtn.style.flex = '0 0 auto';
        resetPosBtn.textContent = '归位';
        resetPosBtn.title = '将此图 Logo 恢复到左侧设定的默认角落';
        resetPosBtn.addEventListener('click', async () => {
          logoPosMap.delete(item.focusKey);
          const maxBytes = window.AdImageEncoder.calcSafeMaxBytes(limitKb);
          const updated = await generateSingleItem(
            item.source,
            item.preset,
            fitModeSelect.value,
            formatSelect.value,
            maxBytes
          );
          URL.revokeObjectURL(item.previewUrl);
          Object.assign(item, updated);
          renderResults();
        });
        footer.appendChild(resetPosBtn);
      }

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-primary';
      dlBtn.textContent = '⬇ 下载此张';
      dlBtn.addEventListener('click', () => triggerDownload(item.blob, item.filename));

      footer.appendChild(dlBtn);
      body.appendChild(title);
      body.appendChild(tags);
      body.appendChild(footer);

      card.appendChild(frame);
      card.appendChild(body);
      frag.appendChild(card);
    }

    resultsGrid.appendChild(frag);
  }

  /** 60帧无重影直接拖拽飞猪 Logo 位置，松手后自动合成并重压至 <300KB */
  function bindLogoDrag(hotspotEl, stageWrapEl, imgEl, item) {
    let dragging = false;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let latestRx = 0;
    let latestRy = 0;

    const onMove = (e) => {
      if (!dragging) return;
      const stageRect = stageWrapEl.getBoundingClientRect();
      const hotRect = hotspotEl.getBoundingClientRect();
      const maxCssX = Math.max(1, stageRect.width - hotRect.width);
      const maxCssY = Math.max(1, stageRect.height - hotRect.height);

      const rawCssX = e.clientX - stageRect.left - grabOffsetX;
      const rawCssY = e.clientY - stageRect.top - grabOffsetY;

      const clampedCssX = Math.max(0, Math.min(maxCssX, rawCssX));
      const clampedCssY = Math.max(0, Math.min(maxCssY, rawCssY));

      latestRx = clampedCssX / maxCssX;
      latestRy = clampedCssY / maxCssY;

      const canvasX = latestRx * Math.max(0, item.preset.w - item.logoRect.w);
      const canvasY = latestRy * Math.max(0, item.preset.h - item.logoRect.h);

      hotspotEl.style.left = `${(canvasX / item.preset.w) * 100}%`;
      hotspotEl.style.top = `${(canvasY / item.preset.h) * 100}%`;
    };

    const onUp = async () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (!dragging) return;
      dragging = false;
      hotspotEl.classList.remove('dragging');

      const limitKb = Math.max(30, parseInt(maxKbInput.value, 10) || 300);
      const maxBytes = window.AdImageEncoder.calcSafeMaxBytes(limitKb);

      if (syncLogoDragCheck.checked) {
        // 同步应用到所有图片
        for (const r of results) {
          logoPosMap.set(r.focusKey, { rx: latestRx, ry: latestRy });
        }
        await runBatchProcess();
      } else {
        // 仅更新当前单张图片
        logoPosMap.set(item.focusKey, { rx: latestRx, ry: latestRy });
        const updated = await generateSingleItem(
          item.source,
          item.preset,
          fitModeSelect.value,
          formatSelect.value,
          maxBytes
        );
        URL.revokeObjectURL(item.previewUrl);
        Object.assign(item, updated);
        renderResults();
      }
    };

    hotspotEl.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation(); // 阻止触发底层背景裁切拖拽
      dragging = true;

      const hotRect = hotspotEl.getBoundingClientRect();
      grabOffsetX = e.clientX - hotRect.left;
      grabOffsetY = e.clientY - hotRect.top;

      const maxX = Math.max(1, item.preset.w - item.logoRect.w);
      const maxY = Math.max(1, item.preset.h - item.logoRect.h);
      latestRx = item.logoRect.x / maxX;
      latestRy = item.logoRect.y / maxY;

      // 拖动瞬间把底图临时切换为未盖章干净底图，由浮动层实时展示移动中的飞猪 Logo，完全无重影！
      const focus = cropFocusMap.get(item.focusKey) || { x: 0.5, y: 0.5 };
      const cleanBase = renderBaseCanvas(
        item.source.img,
        item.preset.w,
        item.preset.h,
        fitModeSelect.value,
        focus
      );
      imgEl.src = cleanBase.toDataURL('image/jpeg', 0.88);
      hotspotEl.classList.add('dragging');

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });
  }

  /** 在满屏铺满裁切模式下，拖动背景区域微调构图焦点（与 Logo 拖动互不干扰） */
  function bindFocalDrag(frameEl, imgEl, item) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origFx = 0.5;
    let origFy = 0.5;

    const onMove = (e) => {
      if (!dragging) return;
      const dx = (e.clientX - startX) / 160;
      const dy = (e.clientY - startY) / 160;
      const nextFx = Math.max(0, Math.min(1, origFx - dx));
      const nextFy = Math.max(0, Math.min(1, origFy - dy));
      cropFocusMap.set(item.focusKey, { x: nextFx, y: nextFy });
      const liveCanvas = renderBaseCanvas(item.source.img, item.preset.w, item.preset.h, 'cover-crop', {
        x: nextFx,
        y: nextFy
      });
      if (item.logoRect) drawLogoOnCanvas(liveCanvas, item.logoRect);
      imgEl.src = liveCanvas.toDataURL('image/jpeg', 0.82);
    };

    const onUp = async () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (!dragging) return;
      dragging = false;
      const limitKb = Math.max(30, parseInt(maxKbInput.value, 10) || 300);
      const maxBytes = window.AdImageEncoder.calcSafeMaxBytes(limitKb);
      const updated = await generateSingleItem(
        item.source,
        item.preset,
        'cover-crop',
        formatSelect.value,
        maxBytes
      );
      URL.revokeObjectURL(item.previewUrl);
      Object.assign(item, updated);
      renderResults();
    };

    frameEl.addEventListener('mousedown', (e) => {
      if (e.target.closest('.logo-hotspot')) return;
      e.preventDefault();
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const cur = cropFocusMap.get(item.focusKey) || { x: 0.5, y: 0.5 };
      origFx = cur.x;
      origFy = cur.y;
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });
  }

  /* ==================== 6. 导出与打包下载 ==================== */
  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
  }

  downloadZipBtn.addEventListener('click', async () => {
    if (!results.length) return;
    downloadZipBtn.disabled = true;
    const origTxt = downloadZipBtn.textContent;
    downloadZipBtn.textContent = '⏳ 正在打包...';

    try {
      const entries = results.map((r) => ({
        path: `${r.folderName}/${r.filename}`,
        blob: r.blob
      }));
      const zipBlob = await window.AdImageEncoder.buildZipBlob(entries);
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      triggerDownload(zipBlob, `飞猪广告合规图片素材_${dateStr}_${results.length}张.zip`);
    } finally {
      downloadZipBtn.disabled = false;
      downloadZipBtn.textContent = origTxt;
    }
  });

  exportFolderBtn.addEventListener('click', async () => {
    if (!results.length) return;
    if (typeof window.showDirectoryPicker !== 'function') {
      alert('当前通过本地 file:// 打开时浏览器限制直接写目录，已自动为你切换为一键打包 ZIP 下载（解压即按尺寸分好文件夹）！');
      downloadZipBtn.click();
      return;
    }
    try {
      const rootHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      exportFolderBtn.disabled = true;
      exportFolderBtn.textContent = '⏳ 正在写入...';

      const subDirs = new Map();
      for (const r of results) {
        if (!subDirs.has(r.folderName)) {
          subDirs.set(r.folderName, await rootHandle.getDirectoryHandle(r.folderName, { create: true }));
        }
        const dir = subDirs.get(r.folderName);
        const fh = await dir.getFileHandle(r.filename, { create: true });
        const writable = await fh.createWritable();
        await writable.write(r.blob);
        await writable.close();
      }
      alert(`已成功导出 ${results.length} 张带飞猪 Logo 的合规素材到所选文件夹！`);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        alert(`导出提示：${err.message || err}`);
      }
    } finally {
      exportFolderBtn.disabled = false;
      exportFolderBtn.textContent = '📁 导出到文件夹';
    }
  });

  /* ==================== 7. 配置变更联动与启动 ==================== */
  fitModeSelect.addEventListener('change', () => {
    padColorRow.style.display = fitModeSelect.value === 'color-pad' ? 'flex' : 'none';
    if (sources.length) runBatchProcess();
  });
  autoEdgeColor.addEventListener('change', () => {
    if (sources.length) runBatchProcess();
  });
  manualBgColor.addEventListener('change', () => {
    if (!autoEdgeColor.checked && sources.length) runBatchProcess();
  });
  formatSelect.addEventListener('change', () => {
    updateRenamePreviewUI();
    if (sources.length) runBatchProcess();
  });
  enableRenameCheck.addEventListener('change', () => {
    renameControlsWrap.style.display = enableRenameCheck.checked ? 'flex' : 'none';
    refreshAllFilenamesLive();
  });
  renamePrefixInput.addEventListener('input', refreshAllFilenamesLive);
  renameStartInput.addEventListener('input', refreshAllFilenamesLive);

  processBtn.addEventListener('click', () => {
    if (sources.length) runBatchProcess();
  });
  maxKbInput.addEventListener('change', () => {
    if (sources.length) runBatchProcess();
  });

  // 读取上次保存的重命名前缀与序号习惯
  try {
    const savedRename = JSON.parse(localStorage.getItem('ad_img_rename_v1') || 'null');
    if (savedRename && typeof savedRename === 'object') {
      if (typeof savedRename.enabled === 'boolean') enableRenameCheck.checked = savedRename.enabled;
      if (typeof savedRename.prefix === 'string') renamePrefixInput.value = savedRename.prefix;
      if (typeof savedRename.start === 'string') renameStartInput.value = savedRename.start;
      renameControlsWrap.style.display = enableRenameCheck.checked ? 'flex' : 'none';
    }
  } catch {}

  updateRenamePreviewUI();
  renderPresets();
  loadLogoFromDataUrl(window.DEFAULT_FEIZHU_LOGO_DATA_URL || '', false);
})();
