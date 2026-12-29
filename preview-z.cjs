const fs=require('fs'),base=fs.readFileSync('hotel-preview.html','utf8').replaceAll('全部推广位 · 50','全部推广位 · 53').replace('length:50','length:53').replace('length:51','length:data.length+1').replace('50 个推广位 · 每日汇总','53 个推广位 · 每日汇总'),cut=(a,b)=>base.split(a)[1].split(b)[0]
const html=`<!doctype html><html lang=zh-CN><meta charset=utf-8><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5' fill='%23862318'/%3E%3Cpath d='M7 6h19v4L13 22h12v4H6v-4l13-12H7z' fill='%23ffefd4'/%3E%3C/svg%3E"><meta name=viewport content="width=device-width,initial-scale=1"><title>赵天翔 / 增长运营与 AI 产品实践</title><meta name="description" content="赵天翔的个人作品集，记录广告投放与策略优化、AI 产品与工作流、内容生态与增长运营。"><style>${cut('<style>','</style>')}
:root{--ink:#110e0c;--paper:#ffefd4;--red:#eb100e;--rip:polygon(2% 6%,31% 0,34% 5%,76% 1%,78% 5%,100% 0,98% 36%,99% 40%,96% 96%,65% 100%,62% 95%,23% 100%,22% 96%,0 100%,2% 70%,1% 68%)}
body{background:#f30906;color:var(--ink);overflow-x:hidden}body:before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(#260600 1px,transparent 1.8px) 0 0/6px 6px;mask-image:linear-gradient(40deg,#0009,transparent 40%,transparent 70%,#0005)}
header{position:relative;z-index:3;border:0;padding:18px 0;height:86px}nav,.badge,.enter,.logo{display:inline-flex;background:var(--paper);clip-path:var(--rip);padding:12px 28px;transform:rotate(-3deg) skew(-9deg);font-weight:1000;gap:24px;font-size:18px}
nav{transform:rotate(1deg) skew(-8deg)}nav a:hover{color:#d00}.logo,.enter{background:var(--ink);color:var(--paper);font:bold italic 34px Arial}.enter{font:bold 23px Arial;margin-top:34px;padding:17px 32px}.enter:hover{transform:rotate(1deg) scale(1.05)}
#hero{position:relative;display:flex;align-items:center;min-height:max(510px,calc(100svh - 232px));padding-left:6vw}
#art{position:absolute;right:1%;width:56%;height:106%;top:-4%;object-fit:contain;mask-image:radial-gradient(ellipse closest-side,black 90%,#000e 100%,transparent 133%);transition:.35s}#art:hover{transform:scale(1.03) rotate(2deg)}
#name{position:relative;transform:rotate(-6deg);pointer-events:none}#name a{pointer-events:auto}h1{font-size:13vw;color:var(--paper);letter-spacing:-.09em;-webkit-text-stroke:.045em;text-shadow:.055em .08em black,.09em .11em black;transform:skew(-13deg);margin:0 0 26px}
#name .badge{display:table;transform:skew(-15deg);font-size:clamp(18px,2vw,34px);margin:3px 0}#name .en{font:1000 italic 3.1vw/.98 Arial;letter-spacing:-.06em}
#menu{position:relative;background:var(--ink);padding:34px 3% 19px;display:flex;clip-path:polygon(0 12%,12% 0,16% 10%,36% 2%,43% 11%,67% 0,71% 8%,100% 0,100% 100%,0 100%)}
#menu a{flex:1;color:var(--paper);display:flex;align-items:center;justify-content:center;gap:1vw;font-weight:1000;font-size:1.8vw;transform:skew(-8deg);padding:12px 0;clip-path:var(--rip);transition:.18s}
#menu b{font:1000 italic 4.4vw Arial;letter-spacing:-.08em}#menu a.current,#menu a:hover{background:var(--paper);color:black}#menu a:hover{transform:translateY(-6px) skew(-8deg)}
#page{width:min(90%,1250px);margin:32px auto 60px;position:relative;animation:open .4s ease-out}@keyframes open{from{transform:translateY(25vh) rotate(-4deg);opacity:0}}
h3{font-size:clamp(32px,5vw,85px);margin:20px 0 38px;color:var(--paper);text-shadow:5px 6px black;transform:skew(-10deg) rotate(-2deg);-webkit-text-stroke:.025em}
.grid{display:grid;grid-template-columns:1.65fr 1fr;gap:34px;align-items:start}section,.sheet{background:var(--paper);border:4px solid black;border-radius:0;box-shadow:10px 11px var(--ink);padding:clamp(18px,3vw,38px);min-width:0}.sheet{transform:rotate(1deg)}p{color:#30251b}button,input{background:#fff9ec;border:1px solid black;font-weight:bold}button:hover,button.selected,#toggle{background:black;color:var(--paper)}.chart{background:repeating-linear-gradient(to top,#3113 0 1px,transparent 1px 25%)}.pair i{border-radius:0}.pair span,span{color:#403934}.metrics b{font-size:clamp(17px,2vw,36px)}#list{background:#ffefd4}.metric{font:1000 italic clamp(36px,4vw,62px) Arial;color:#db120c;display:block;margin:18px 0}.tag{font-weight:900;border-bottom:3px solid;padding-bottom:12px;margin-bottom:20px}.hidden,[hidden]{display:none!important}#board{grid-column:1}#extra{margin-top:32px}#extra .row{justify-content:start}#extra h2{margin:24px 0 12px}
@media(max-width:850px){.grid{grid-template-columns:1fr}nav{gap:12px;font-size:14px;padding:12px 16px}.logo{font-size:24px;padding:10px 17px}#hero{min-height:625px;align-items:start;padding-top:24px}#art{width:94%;height:59%;top:auto;bottom:0}h1{font-size:20vw;margin-bottom:16px}#name .en{font-size:6vw}.enter{font-size:16px;margin-top:10px;padding:12px 22px}#menu{flex-direction:column;clip-path:none;padding:12px}#menu a{font-size:19px;gap:18px;padding:9px}#menu b{font-size:28px}.sheet{transform:none}header{height:68px}.badge{font-size:15px}.metrics b{font-size:4vw}.pair span{font-size:10px}.pair:first-child:after{left:0}.pair:last-child:after{right:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
:root{--paper:#fffaf0;--red:#b52820}
body{background:#f3eee3}
body:before{opacity:.19}
nav{background:transparent;clip-path:none}
h1,h3{color:var(--ink);text-shadow:.032em .035em var(--paper),.065em .07em #b62c24}
h3{letter-spacing:-.03em;margin:38px 0 54px}
#name .en,#page>.badge{background:var(--ink);color:var(--paper)}
#name .badge:not(.en){background:transparent;padding-left:8px}
.enter{background:var(--red)}
#art{filter:saturate(.36) contrast(1.06);mix-blend-mode:multiply;clip-path:polygon(6% 8%,32% 1%,42% 6%,70% 0,97% 8%,92% 20%,100% 18%,95% 69%,99% 68%,93% 94%,67% 100%,49% 94%,23% 99%,2% 91%,6% 74%,0 76%,4% 30%,0 31%);height:95%;width:min(54%,68svh);right:6%;top:2%}
section,.sheet{border:2px solid;box-shadow:6px 7px var(--ink)}
.metric,em,.flow small,#menu a.current b{color:var(--red)}
.pair i+i{background:var(--red)}
.flow{list-style:none;margin:0;padding:0}
.flow li{display:grid;grid-template-columns:52px 1fr;position:relative;gap:18px}
.flow li:not(:last-child){padding-bottom:28px}
.flow li:not(:last-child):before{content:'';position:absolute;left:23px;top:38px;height:calc(100% - 38px);border-left:2px dashed #baa995}
.step{background:var(--ink);color:var(--paper);font:italic 900 24px/40px Arial;text-align:center;clip-path:var(--rip);align-self:start;transform:rotate(-5deg)}
.flow h2{margin:4px 0 8px;font-size:clamp(18px,1.7vw,25px)}
.flow p{margin:0;line-height:1.75}
.jump{font-weight:bold;text-decoration:underline;text-underline-offset:5px}
#story button{transform:skew(-6deg);padding:10px 14px;font-weight:800;background:transparent}
#story button.selected,#story button:hover{background:var(--ink)}
@media(max-width:850px){#art{width:96%;right:2%;top:auto;bottom:0;height:57%}.flow li{gap:10px;grid-template-columns:40px 1fr}.flow li:not(:last-child):before{left:18px}.step{font-size:19px}h3{margin:26px 0 34px}}
#name h1{letter-spacing:.015em;-webkit-text-stroke:0;font-weight:700;transform:skew(-8deg);text-shadow:.017em .019em var(--paper),.031em .035em var(--red);font-size:min(12.5vw,23vh)}
@media(max-width:850px){#name h1{font-size:20vw}}
${fs.readFileSync("journey.css","utf8")}</style><header><a href="#home" class="logo">ZTX</a><span class="roleZ">增长运营　 /　 AI 产品实践</span><nav><a href="#works">作品</a><a href="#career">经历</a><a href="#lab">实验室</a><a href="#about">关于</a></nav></header>
<div id="hero"><a href="#one"><img id="art" src="poster-z.png" alt="打开飞猪酒店投放分析看板"></a><div id="name"><h1>赵天翔</h1><div class="badge en">ZHAO TIANXIANG</div><p class="motto" lang="en">I love what&rsquo;s possible.<br>I enjoy bringing it to life.</p><a class="enter" href="#one">查看作品 ↗</a></div></div>
<div id="page" hidden><a class="badge" href="#home">↖ 返回首页</a><h3 id="title"></h3><div class="grid"><section id="board">${cut('<section>','</section>')}</section><section id="story"></section><div class="sheet" id="note"></div></div><div id="cases"></div><div id="extra"></div></div>
<div id="menu"><a href="#one"><b>01</b>广告投放与策略优化 ↗</a><a href="#two"><b>02</b>AI 产品与工作流 ↗</a><a href="#three"><b>03</b>内容生态与增长运营 ↗</a></div>
${fs.readFileSync("journey.html","utf8")}<script>const projects=${JSON.stringify(require("./src/content.json").PROJECTS.map(({slug,brief})=>({slug,brief})))}; ${cut('<script>','</script>')}
`+fs.readFileSync('routes-z.js','utf8').split('function navigate()')[0]+fs.readFileSync('journey.js','utf8')+fs.readFileSync('folio.js','utf8').replace('/* embeddedFrameData */{}',()=>JSON.stringify(Object.fromEntries(['cb-newtask','cb-review','cb-export','bili-tool-ui','bili-tool','mc-mcmod','mc-servers','mc-curseforge'].map(name=>[name,fs.readFileSync('public/content/'+name+(name.startsWith('mc-')?'.jpg':'.png')).toString('base64')]))))+'</script></html>'

if (process.argv.includes('--publish')) {
  const path = require('node:path')
  const assets = [
    'poster-z.png', 'film-z.png', 'arcade-z.png', 'dusk-z.png', 'prints-z.png', 'horizon-z.png',
    'handwriting/LICENSE', 'handwriting/files/allura-latin-400-normal.woff2',
    'demo-z/images.html', 'demo-z/style.css', 'demo-z/app.js', 'demo-z/encoder.js',
    'demo-z/logo-data.js', 'demo-z/feizhu-logo.png', 'demo-z/sample.mp4','demo-z/cb.mp4','demo-z/ba.mp4'
  ]
  new Function(html.split('<script>')[1].split('</script>')[0])
  for (const file of assets) {
    const target = path.join('dist', file)
    fs.mkdirSync(path.dirname(target), {recursive:true})
    fs.copyFileSync(file, target)
  }
  fs.writeFileSync('dist/index.html', html)
  console.log('Built portfolio with '+assets.length+' assets')
} else {
  fs.writeFileSync('comic.html', html)
}
