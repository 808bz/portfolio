const pages={
one:['01 / 广告投放与策略优化','投放成果','↓ 75.5%','单均成本从 108.32 元降至 26.54 元。','首周（11.04–11.10）与第六周（12.08–12.13）对比，剔除尚未结算的 12.14。'],
two:['02 / AI 产品与工作流'],
three:['03 / 内容生态与增长运营','杭州猛犸互动 · 游戏媒介运营','每周小游戏日','我对接 50 多位创作者，参与策划团体积分赛。首场比赛留住了核心玩家，却没能吸引更多新人。我们决定换个玩法。','<a class="jump" href="#three" data-read="game-live-ops">看赛事复盘 ↗</a>',[
['最初的设想','让更多主播上场','我参与把一对一改成一对七，加入团体积分和奖励，希望带动中小主播参与。'],['复盘','新观众跟得上吗？','规则复杂、互动少，熟悉游戏的观众看得懂，新观众却很难中途加入。'],['调整','把比赛做成每周的小活动','团队改用麦序房轮流参与小游戏。我把活动配置和执行步骤写进手册，方便下一周直接复用。']]],
career:['经历 / EXPERIENCE','最近一份工作','杭州微车','2026.10 — 2026.12 · 商业化投放运营','独立负责飞猪酒店信息流投放，累计搭建 53 个推广位。测试不同人群与落地页，优化获客成本，并开发投放看板和素材处理工具。',[
['微车','商业化投放运营','2026.10 — 2026.12 · 从投放数据到团队实际使用的提效工具。'],['猛玛互动','游戏媒介运营','2025.10 — 2026.01 · 维护 50 多位创作者，参与主播赛事机制优化。'],['融媒体中心','新闻制作','2025.08 — 2025.10 · 搭建数字人口播及自动剪辑流程。']]],
lab:['实验室 / LAB','个人开发','AI × 内容','从自己反复遇到的问题出发，先做出可用版本，再根据使用反馈迭代。','这些工具服务于素材收集、视频制作与评论复盘。',[
['评论洞察','B 站评论洞察','从命令行到网页再到桌面应用，把评论清洗、观点聚类和反馈提取串起来。'],['素材采集','Universal Media Saver','浏览器插件，用于识别和保存创作素材。'],['视频译制','跨语种视频译制','<a href="#three">查看完整项目 ↗</a>']]],
about:['关于 / 赵天翔','教育背景','应用物理学','中国计量大学 · 2022 — 2026','曾在杭州微车负责飞猪酒店信息流投放。',[
['我的方向','AI 产品 × 增长策略','我从游戏内容运营走到酒店广告投放，把每天重复的工作做成工具，也记录工具怎样改变了团队的工作方式。'],['成长记录','从做给自己用到同事也在用','当同事也开始使用看板和素材工具，我开始更多关注他们怎样查找数据、核对结果。']]]}
function stage(i){
const steps=pages[location.hash.slice(1)][5]
$('story').innerHTML='<div class="tag">ZTX / '+(i+1)+' — '+steps.length+'</div>'+steps.map((s,j)=>'<button class="'+(i===j?'selected':'')+'" onclick="stage('+j+')">'+s[0]+'</button>').join('')+'<br><br><h2>'+steps[i][1]+'</h2><p>'+steps[i][2]+'</p>'
}
const growthCase=`
<div class="cut"><small>01 / 飞猪酒店 · 灯火信息流</small><h2>预算投在哪，效果怎么看？</h2></div>
<div class="field"><div><b>01　测试投放组合</b><p>我比较不同人群、转化目标和落地页的表现。先看引入一个访客要花多少钱，再看有多少人支付、能收回多少佣金。</p></div><div><b>02　重新分配预算</b><p>第三周，5 个推广位占了 23% 的消耗，却只贡献了 7% 的收入。我削减了这组预算，把钱转到回收表现更好的推广位。</p></div><div><b>03　复查停投效果</b><p>我用自建看板对比近三天的消耗和佣金。停投后，尾单和退订仍会改变回收率，所以我会在首周内复查，判断是否值得重开。</p></div></div>
<div class="cut"><small>02 / 投放支持</small><h2>新推广位需要独立素材</h2></div>
<p>为持续测试新推广位，我用工具批量适配图片规格、自动剪辑视频，自己负责成片验收。累计交付 35 条广告视频。</p>
<div class="supportLinks"><a href="#two" data-pick="1">查看图片工作流 ↗</a><a href="#two" data-pick="0">查看自动剪辑流程 ↗</a></div>`
const creatorCase=`
<div class="cut"><small>02 / PERSONAL CHANNELS</small><h2>自己做账号，我怎么选内容？</h2></div>
<div class="pipeline channels">
<div><small>抖音　/　游戏内容</small><h2>同一个账号，两个游戏方向</h2><strong>4 万+</strong> 累计播放
<div class="bars"><small>单条平均播放量</small><p>无畏契约 · 9 条　≈ 1,000</p><i style="width:16.13%"></i><p>哈利波特：魔法觉醒 · 5 条　≈ 6,200</p><i></i></div>
<p>后一个方向里，图文和视频各有一条破万。我会优先沿这个方向继续试。样本只有 14 条，还不能断定差异全由游戏题材带来。</p></div>
<div><small>B 站　/　海外音乐</small><h2>让听众跟得上每一句歌词</h2><strong>8,000+</strong> 累计播放 · 15 条已发布
<p>我选喜欢的海外音乐做双语视频。录音室版重在译准歌词，现场版还要听清临场改词和停顿，让字幕跟上演唱节奏。</p>
<p>这些作品让我跑通了稳定更新的流程。播放量能说明有人看，能否让观众回来，还要看后续投稿的回访表现。</p>
<a href="#three" data-read="personal-accounts">看双平台复盘 ↗</a></div></div>`
let pendingTool=null
$('cases').addEventListener('click',e=>{
 const target=e.target.closest('[data-pick]')
 if(target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)pendingTool=Number(target.dataset.pick)
})
function route(){
const key=location.hash.slice(1),p=pages[key]
$('hero').hidden=!!p;$('page').hidden=!p
document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('current',a.hash==='#'+(p?key:'one')))
$('cases').innerHTML=key==='one'?growthCase:key==='three'?creatorCase:''
$('page').classList.toggle('creator',key==='three')
if(p){
$('title').textContent=p[0];$('board').hidden=key!=='one';$('story').hidden=key==='one'
$('note').innerHTML=key==='one'?'<div class="sourceZ realZ"><b>实际数据</b>飞猪酒店投放记录</div><div class="tag">单均成本 · 第六周较首周</div><strong class="metric">'+p[2]+'</strong><p>'+p[3]+'</p><table class="deltaZ"><caption>实际投放记录 · 金额单位为元</caption><thead><tr><th>指标</th><th>首周<br>11.04–10</th><th>第六周<br>12.08–13</th></tr></thead><tbody><tr><th>消耗</th><td>2,816.31</td><td>1,724.93</td></tr><tr><th>支付订单</th><td>26</td><td>65</td></tr><tr><th>单均成本</th><td>108.32</td><td>26.54</td></tr><tr><th>预估履约佣金回收率</th><td>11.1%</td><td>69.9%</td></tr></tbody></table><div class="costPeriod">首周 7 天，第六周 6 天，未计入 12 月 14 日未结算数据。佣金尚未覆盖广告消耗。</div><div class="adTotals"><div><b>53 个</b>累计搭建推广位</div><div><b>35 条</b>累计交付广告视频</div></div>':'<div class="tag">'+p[1]+'</div><strong class="metric">'+p[2]+'</strong><p>'+p[3]+'</p><p>'+p[4]+'</p>'
page.classList.toggle('ai',key==='two');if(key==='two'){showTools()}else if(key==='three'){
 $('story').innerHTML='<ol class="flow">'+p[5].map(([label,title,copy],i)=>'<li><div class="step">0'+(i+1)+'</div><div><small>'+label+'</small><h2>'+title+'</h2><p>'+copy+'</p></div></li>').join('')+'</ol>'
}else if(p[5])stage(0)
$('extra').innerHTML='<a class="enter" href="#'+({one:'two',two:'three'}[key]||'home')+'">'+(['one','two'].includes(key)?'下一个作品 ↗':'返回首页 ↖')+'</a>'
}
window.scrollTo(0,0)}
const links=[...document.querySelectorAll('#menu a')]
const pictures=['poster-z.png','film-z.png','arcade-z.png'].map(src=>{const img=new Image();img.src=src;return img})
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function idleHero(){
 if($('hero').hidden)return
 document.body.classList.add('idle')
 links.forEach(a=>a.classList.remove('current'))
 $('name').querySelector('a').href='#works'
}
function preview(i){
 if($('hero').hidden)return
 const art=$('art'),link=links[i]
 links.forEach((a,j)=>a.classList.toggle('current',i===j))
 art.parentElement.href=$('name').querySelector('a').href=link.hash
 art.alt='打开'+pages[link.hash.slice(1)][0].slice(5)
 art.getAnimations().forEach(a=>a.cancel())
 art.src=pictures[i].src
 if(!motion.matches)art.animate([{opacity:.22,transform:'translate(28px,14px) rotate(-4deg) scale(.94)'},{opacity:1,transform:'translate(-3px,-2px) rotate(.6deg) scale(1.012)',offset:.72},{opacity:1,transform:'none'}],{duration:410,easing:'cubic-bezier(.19,.72,.32,1)'})
}
links.forEach((a,i)=>{
 a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')preview(i)})
 a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))preview(i)})
 a.addEventListener('pointerleave',idleHero)
 a.addEventListener('blur',idleHero)
})
const toolsAI=[
['✂','WorkBuddy 工作流','广告视频自动剪辑','累计交付 35 条广告视频','广告投放需要持续补充视频素材。我用 WorkBuddy 把重复剪辑步骤串成一条自动化流程，再由我检查成片是否符合平台要求。','原始素材 → 自动剪辑 → 人工验收','整理出 12 项成片验收标准。'],
['✦','多模型协作 · 本地工具','广告素材生成与适配','从参考图到多种投放规格','我让模型拆解参考图的构图、色彩和文案位置，整理成提示词生成候选图。选定创意后，本地工具按平台要求批量裁剪、压缩。','参考图 → 生成候选图 → 适配尺寸与体积','一次可选横版、竖版和方图。图片在浏览器本地处理。'],
['▥','离线网页','投放分析看板','从全局汇总到单个推广位','每天对账需要反复筛选表格。我把总消耗与佣金放在顶部，收起推广位列表，让最近三天的对比留在同一屏。','导入表格 → 定位推广位 → 对比三日回收','原工具支持离线导入和本地暂存。这里可以用模拟数据体验筛选和对比。'],
['文','本地视频工具','双语视频译制','每条从 1–2 小时到约 15 分钟','我在 B 站分享海外音乐，需要反复听译、打轴和校对。我把识别、翻译和双语字幕制作串起来，最后自己复查语境与时间轴。','原视频 → 识别与翻译 → 双语字幕','这里展示单条视频的字幕制作。完整的音乐创作流程见 CB-BiliAgent。'],
['◎','桌面应用','B 站评论洞察','从脚本到桌面应用','面对几千条评论，我想知道观众反复提到什么。先用脚本验证，再做成网页，最后为了处理账号登录和本地存储，改成桌面应用。','采集评论 → 清洗聚类 → 提炼反馈','桌面版双击即可运行。尚未在企业业务中验证选题效果。','bili-sentiment'],
['↯','内容生产 Agent','CB-BiliAgent','把创作准备放在一起','准备一条视频时，素材、转写、歌词和发布文案原本散在几个环节里。我把这些步骤整合进一个内容生产助手。','视频素材 → 转写与歌词对齐 → 文案生成','现场演唱和录音室版节奏不同。我保留逐句校对入口，方便修正自动对齐的偏差。','cb-biliagent']]
function showTools(){
 $('story').innerHTML='<div class="row"><b>六个应用 · 两个重点案例</b><button id="again">↻ 重新发牌</button></div><div id="hand"></div><dialog id="focusTool" aria-labelledby="toolName"></dialog>'
 const hand=$('hand'),dlg=$('focusTool')
 let picked,returnFlight,closing=false
 dlg.onclose=()=>{closing=false;returnFlight=null;dlg.querySelector('video')?.pause();picked?.classList.remove('inflight');picked=null;dlg.replaceChildren()}
 function openTool(i){
 if(closing)return
 const fresh=!dlg.open
 const card=cards[i],face=card.querySelector('.stock')
 const box=face.getBoundingClientRect(),angle=(i-2.5)*18
 const ink=getComputedStyle(face).color
 const w=face.offsetWidth,h=face.offsetHeight
 const [icon,kind,name,impact,copy,path,end,next]=toolsAI[i]
 dlg.querySelector('video')?.pause();dlg.innerHTML='<div class=shade></div><div class=sheetAI><form method="dialog"><button aria-label="关闭">✕</button></form><small>0'+(i+1)+' / '+kind+'</small><h2 id="toolName">'+name+'</h2><b>'+impact+'</b><p>'+copy+'</p><div class="path">'+path+'</div><p>'+end+'</p>'+repoLink(i)+toolEvidence(i,next)+'<button id="moreTool">下一个应用 →</button>'
 $('moreTool').onclick=()=>openTool((i+1)%6);const cb=dlg.querySelector('[data-cb]');if(cb)cb.onclick=()=>openTool(5)
 if(fresh){picked=card;dlg.showModal()}
 const panel=dlg.querySelector('.sheetAI')
 if(!motion.matches){
 const ease='cubic-bezier(.22,.75,.22,1)'
 if(fresh){
 const target=panel.getBoundingClientRect()
 const x=box.left+box.width/2-w/2,y=box.top+box.height/2-h/2
 const dx=target.left+target.width/2-w/2-x,dy=target.top+target.height/2-h/2-y
 const fly=document.createElement('div')
 fly.className='flight'
 fly.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;color:'+ink
 fly.setAttribute('aria-hidden','true')
 fly.append(face.cloneNode(true));dlg.append(fly)
 card.classList.add('inflight')
 const landscape='translate('+dx+'px,'+dy+'px) rotate(90deg)'
 const fit=landscape+' scale('+(target.height/w)+','+(target.width/h)+')'
 const pathFrames=[
 {transform:'rotate('+angle+'deg)',easing:ease},
 {transform:'translate('+dx*.18+'px,'+(dy*.22-42)+'px) rotate('+(angle+12)+'deg) scale(1.06)',offset:.2,easing:'cubic-bezier(.44,0,.18,1)'},
 {transform:landscape+' scale(1.15)',offset:.61,easing:ease},
 {transform:fit,offset:1}
 ]
 const move=fly.animate(pathFrames,{duration:450,fill:'forwards'})
 returnFlight=()=>{
  const sheet=dlg.querySelector('.sheetAI')
  const back=fly.cloneNode(true)
  dlg.querySelector('.flight')?.remove()
  dlg.append(back)
  sheet.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'})
  dlg.querySelector('.shade').animate([{opacity:1},{opacity:0}],{duration:325,fill:'forwards'})
  back.animate([{opacity:0},{opacity:1}],{duration:95})
  const reverse=back.animate(pathFrames,{duration:340,direction:'reverse',fill:'both'})
  reverse.onfinish=()=>{if(dlg.open)dlg.close()}
 }
 fly.firstChild.animate([{opacity:1},{opacity:0}],{delay:290,duration:135,fill:'forwards'})
 move.onfinish=()=>fly.remove()
 dlg.querySelector('.shade').animate([{opacity:0},{opacity:1}],{duration:270,fill:'both'})
 panel.animate([{opacity:0,transform:'scale('+h*1.15/target.width+','+w*1.15/target.height+')'},{opacity:1,offset:.35},{opacity:1,transform:'scale(1)'}],{delay:250,duration:220,easing:ease,fill:'backwards'})
 }
 Array.from(panel.children).forEach((el,j)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:220,delay:(fresh?365:0)+j*22,easing:'ease-out',fill:'backwards'}))
 }
 dlg.querySelector('button').focus({preventScroll:true})
 }
 function closeTool(e){
  e.preventDefault()
  if(closing)return
  if(motion.matches||!returnFlight||dlg.querySelector('.flight'))return dlg.close()
  closing=true
  dlg.querySelector('video')?.pause()
  returnFlight()
 }
 dlg.onsubmit=dlg.oncancel=closeTool
 dlg.onclick=e=>{if(e.target===dlg)closeTool(e)}
 const labels=toolsAI.map(t=>t[2])
 const suits=['♠','♥','♣','♦','♠','♥']
 const hint=document.createElement('div')
 hint.id='handHint'
 hand.after(hint);hint.insertAdjacentHTML("afterend",'<div class="featuredZ"><button data-show="4">评论洞察 · 看产品迭代 ↗</button><button data-show="5">CB-BiliAgent · 看审校流程 ↗</button></div><p class="sideTool">浏览器扩展　<a href="https://github.com/808bz/inspobox" target="_blank" rel="noopener">InspoBox · 抖音边刷边存 ↗</a></p>');hand.parentElement.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>openTool(+b.dataset.show))
 const resetHint=()=>hint.textContent='选择一张牌，查看实际应用'
 resetHint()
 hand.innerHTML=toolsAI.map(([icon,kind,name,impact],i)=>'<button class="tool" aria-label="'+name+'" style="--tilt:'+((i-2.5)*18)+'deg"><div class="stock"><small>0'+(i+1)+'<br>'+suits[i]+'</small><b>'+labels[i]+'</b><i>'+icon+'</i><em>'+suits[i]+'</em></div></button>').join('')
 const cards=Array.from(hand.children)
 const index=document.createElement('div')
 index.className='handIndex'
 index.innerHTML=labels.map((label,i)=>'<button><b>0'+(i+1)+'</b>'+label+'</button>').join('')
 hand.after(index)
 cards.forEach((el,i)=>{
 el.onclick=()=>openTool(i)
 const shortcut=index.children[i]
 shortcut.onclick=()=>openTool(i)
 for(const item of [el,shortcut]){
  item.onpointerenter=item.onfocus=()=>{
   hint.textContent=toolsAI[i][2]+'  ·  '+toolsAI[i][3]
   shortcut.classList.add('marked');el.classList.add('marked')
  }
  item.onpointerleave=item.onblur=()=>{
   shortcut.classList.remove('marked');el.classList.remove('marked');resetHint()
  }
 }
 })
 function fan(replay=false){
 resetHint()
 if(motion.matches)return
 hand.classList.add('dealing')
 const stack=-39
 const animations=cards.map((el,i)=>{
 el.getAnimations().forEach(a=>a.cancel())
 const end=(i-2.5)*18
 const pose=(a,y=0)=>({transform:'rotate('+a+'deg) translateY('+y+'%)'})
 const start=pose(stack+i*.65,i*.24)
 const frames=[{...start,offset:0,easing:'cubic-bezier(.2,.75,.28,1)'},{...pose(end+(end-stack)*.025),offset:.82},{...pose(end),offset:1}]
 if(replay)frames.unshift({...pose(end),offset:0,easing:'ease-in-out'})
 if(replay)frames[1].offset=.32
 return el.animate(frames,{duration:(replay?500:350)+i*20,delay:replay?0:70,fill:'backwards'})
 })
 Promise.all(animations.map(a=>a.finished)).then(()=>hand.classList.remove('dealing')).catch(()=>{})
 }
 $('again').textContent='↻ 重新展开'
 $('again').onclick=()=>fan(true);if(pendingTool===null)fan();else{const i=pendingTool;pendingTool=null;requestAnimationFrame(()=>{if(dlg.isConnected&&location.hash==="#two")openTool(i)})}
}
