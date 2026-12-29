const recordsZ={
 'bili-sentiment':['产品迭代 · 个人项目','一条视频链接，怎么变成可读的反馈？',[
 ['先验证分析流程','从 BV 号或链接采集评论和子回复，清洗、聚类，再提取高频观点。先用命令行验证流程，代价是每次都要开终端。'],
 ['网页降低使用门槛','把输入链接、查看任务和阅读报告放在图形界面里。日常使用时，登录和本地存储依然需要更连贯的体验。'],
 ['最后选了桌面端','打包成约 25 MB 的单文件程序，无需配置 Python 环境。现阶段验证了从链接到报告的流程，还没有验证它能否改善真实业务的选题效果。']]],
 'cb-biliagent':['产品迭代 · 个人项目','歌词对了，为什么还得逐句校对？',[
 ['第一版，自动转写','我把下载、转写、翻译与字幕导出串起来。歌曲里的人声会被伴奏盖住，错误的原文又会带偏译文。'],
 ['把文字和时间分开处理','录音室版优先使用带时间轴的歌词。现场版会改变节奏，我用转写时间戳和歌词文本做模糊匹配，重新对齐。'],
 ['把最后一步留给创作者','现场改词和即兴段落不能靠匹配完全解决。审校台让人逐句修改双语文本和时间轴，检查预览后再压制、生成发布文案。']]],
 'game-live-ops':['活动复盘 · 杭州猛犸互动','一场未达预期的比赛，如何变成每周小游戏日？',[
 ['假设 · 对抗能带来更多观众','我负责主播对接，参与团体积分与奖励机制设计。我们希望双方比分接近，让观众愿意看到最后。'],
 ['复盘 · 留住老玩家，没带来足够多的新观众','对照当场与近期的平均在线人数和场观，首场表现仍在常规范围。复杂规则、互动不足和有限的预热，都可能阻碍新观众加入。'],
 ['转向 · 降低参与门槛','我们尝试在官方麦序房轮流玩小游戏，减少观众理解规则所需的时间。团队最终固定在周末举办，并整理出 4 套玩法手册。官方房间也提供了流量支持，难以把变化单独归给赛制。']]],
 'personal-accounts':['个人实践 · 双平台复盘','播放、产能和增长，分别能说明什么？',[
 ['抖音 · 先看分布','14 条作品累计播放 4 万多，单条最高 1.5 万，单条最高分享 118 次。《无畏契约》9 条最高 2,477 次，《哈利波特：魔法觉醒》5 条中有两条破万。'],
 ['下一轮 · 验证能否重复','两条高播放作品会明显抬高均值。下一轮我会在相同题材下分别测试图文和视频，比较中位播放和分享率，再判断是否值得长期做。'],
 ['B 站 · 产出和发布分开算','两周制作了 16 条作品，账号发布数据按 15 条统计，累计播放 8,000 多次。产量能说明流程可用，增长还需要持续观察回访和关注转化。']]],
 'minecraft-ecosystem':['玩家与世界 · 个人分析，未验证留存效果','玩家为什么愿意一直玩下去？',[
 ['社区观察 · 玩家也在创造玩法','我在 MC 百科的截图中看到了模组编辑、教程和服务器收录入口，CurseForge 则有专门的模组目录。玩家可以把自己的玩法分享出来，供其他人尝试。以下三张截图来自原作品集第 19 页。'],
 ['个人假设 · 不同玩家，留下的理由也不同','建城市、做红石机械，可以满足创造欲。寻找神殿、收集物品，给探索提供目标。有人想刷新速通纪录，也有人只是想和朋友一起开服。这些动机也可能出现在同一位玩家身上。'],
 ['版本更新 · 谁会对新内容感兴趣？','我会先看更新给哪类玩家提供了新目标。比如，下界更新可能让探索型玩家想再去探险，试炼密室则可能吸引喜欢战斗挑战的人。至于他们会不会因此回流，还需要数据验证。'],
 ['社区创作 · 一种玩法怎么传给更多人？','拿红石机械来说，作者可以把搭建过程剪成视频，观众跟着教程复现，再分享自己的改法。我会关注教程下面有没有人提问、晒成果，或发布改进版，看看有多少人从观看走向了创作。'],
 ['待补 · 如何验证','社区截图缺少原始网址和采集日期。要验证上面的推测，还需补充具体作品链接、玩家反馈和版本更新前后的回访记录。仅凭模组数量和视频热度，无法判断玩家是否长期留下。']]],
 'starrail-koc':['创作者与版本 · KOC 模拟方案，无实际合作或投放','新角色上线，谁最适合在这时发声？',[
 ['初筛 · 先看受众，再看互动','假设为《崩坏：星穹铁道》新角色招募创作者。试拟门槛为近 30 天相关内容占比超过 70%、粉丝 5 千至 5 万、点赞数与播放量之比超过 5%。再抽查完播率和评论，判断观众是否在讨论回合制玩法。这些是筛选设想，未经实测。'],
 ['模拟候选甲 · 剧情考据','上线前，玩家可能先想知道角色和主线有什么关系。我会请甲从预告片里找线索，引导观众讨论。若要回答阵容怎么配，我会换人。'],
 ['模拟候选乙 · 娱乐二创','想触达还没玩过游戏的人，我会选乙做角色仿妆或趣味短片。它容易让人记住角色，但仅凭播放量，很难判断有多少人愿意进入游戏。'],
 ['模拟候选丙 · 硬核攻略','若上线当天只能选一位解决养成问题，我会选丙。先做一张养成速查图，再用低成本阵容演示高难关卡，代价是选题对圈外观众吸引力有限。'],
 ['模拟预算 · 跟着玩家的问题走','上线前一周用 40% 做剧情与二创预热，上线第 1–3 天用 40% 做抽卡体验和养成指南，一周后留 20% 给实战攻略。若评论集中追问替代配队，我会把攻略提前。'],
 ['复盘设计 · 待补真实素材','同类内容比较单次互动成本，攻略再看收藏和问题反馈。只有拿到可归因的点击或兑换记录，才评估转化。实际选人还需作品链接、受众画像、报价与档期。']]],
 'day-three':['投放与回收 · 历史样本研究','只看前三天，会错过什么？',[
 ['先把观察窗口对齐','停投后仍会有尾单，退订也会改变佣金。我把同一批持续投放至少 14 天的高佣金推广位，按各自上线后的天数分段比较。'],
 ['三个阶段，回收有变化','样本的预估履约佣金回收率在第 1–3 天为 35.6%，第 4–7 天为 59.6%，第 8–14 天为 82.3%。回收率按预估履约佣金除以消耗计算。'],
 ['限制 · 提前停掉的推广位不在样本里','这批历史样本和个人账户周报的范围不同。不能据此推断所有低回收位都能好转。我把前三天当作复查信号，停投后仍跟踪首周尾单和退订，再评估是否重开。']]]
}
const framesZ={
 'minecraft-ecosystem':[['mc-mcmod','MC 百科 · 模组'],['mc-servers','MC 百科 · 服务器'],['mc-curseforge','CurseForge · 模组']],
 'cb-biliagent':[['cb-newtask','创建任务'],['cb-review','逐句审校'],['cb-export','导出发布']],
 'bili-sentiment':[['bili-tool-ui','桌面应用'],['bili-tool','分析报告']]
}
const embeddedFrames=/* embeddedFrameData */{}
const frameURLs=new Map()
function frameURL(name){
 if(!embeddedFrames[name])return './content/'+name+'.png'
 if(!frameURLs.has(name)){
  const bytes=Uint8Array.from(atob(embeddedFrames[name]),c=>c.charCodeAt(0))
  frameURLs.set(name,URL.createObjectURL(new Blob([bytes],{type:name.startsWith('mc-')?'image/jpeg':'image/png'})))
 }
 return frameURLs.get(name)
}
function galleryZ(key){
 const frames=framesZ[key]
 if(!frames)return ''
 return '<div class="proofZ"><div>'+frames.map(([file,title],i)=>'<button data-frame="'+file+'" aria-pressed="'+(!i)+'">'+title+'</button>').join('')+'</div><a target="_blank" rel="noopener" href="'+frameURL(frames[0][0])+'"><img src="'+frameURL(frames[0][0])+'" alt="'+frames[0][1]+'"><small>打开原图 ↗</small></a></div>'
}

function repoLink(i){
 const repo={0:'ad-video-workflow',4:'bilibili-comment-analyzer',5:'cb-bili-agent'}[i]
 if(!repo)return ''
 const film=i===5?'cb':i===4?'ba':''
 const source='<a class="repoZ" target="_blank" rel="noopener" href="https://github.com/808bz/'+repo+'">GitHub 源码 ↗</a>'
 return source+(film?'<video class="demoClip" controls playsinline preload="metadata" aria-label="'+(i===5?'双语字幕审校与导出':'示例评论离线分析')+'" src="./demo-z/'+film+'.mp4#t=0.1"></video>':'')
}
function toolEvidence(i,key){
 if(i===0)return '<video class="adFilm" preload="none" controls playsinline aria-label="酒店广告成片示例" src="./demo-z/sample.mp4"></video>'
 if(i===1)return '<a class="jump" href="./demo-z/images.html" target="_blank" rel="noopener">试用本地图片工具 ↗</a>'
 if(i===2)return '<a class="jump" href="#one" onclick="this.closest(\'dialog\').close()">体验模拟看板 ↗</a>'
 if(i===3)return '<button class="jump" data-cb>看音乐创作助手 ↗</button>'
 return '<button class="jump" data-read="'+key+'">阅读产品迭代记录 ↗</button>'+galleryZ(key)
}
const readerZ=document.createElement('dialog')
readerZ.id='readerZ'
readerZ.setAttribute('aria-labelledby','recordTitle')
document.body.append(readerZ)
let readerEntry, readerRoute=location.hash
function dismissReader(){
 if(history.state?.recordZ)history.back()
 else readerZ.close()
}
readerZ.onclick=e=>{if(e.target===readerZ)dismissReader()}
readerZ.onsubmit=e=>{e.preventDefault();dismissReader()}
readerZ.oncancel=e=>{e.preventDefault();dismissReader()}
readerZ.onkeydown=e=>{
 if(e.key!=='Tab')return
 const stops=[...readerZ.querySelectorAll('button:enabled,a[href],[tabindex="0"]')].filter(el=>el.getClientRects().length)
 const i=stops.indexOf(document.activeElement)
 e.preventDefault()
 const next=i<0?0:(i+(e.shiftKey?-1:1)+stops.length)%stops.length
 stops[next]?.focus()
}
window.addEventListener('popstate',()=>{
 const record=history.state?.recordZ
 if(readerZ.open){
  readerZ.close()
  if(readerEntry?.isConnected&&readerRoute===location.hash)readerEntry.focus({preventScroll:true})
 }
 if(record&&readerRoute===location.hash)restoreReader()
})
function restoreReader(){
 const record=history.state?.recordZ
 if(!record||readerZ.open)return
 const entry=[...document.querySelectorAll('[data-read]')].find(el=>el.dataset.read===record&&!el.closest('[inert]')&&el.getClientRects().length)
 if(entry)openReader(entry)
}
window.addEventListener('hashchange',()=>{readerRoute=location.hash;restoreReader()})
restoreReader()
document.addEventListener('click',e=>{
 const frame=e.target.closest('[data-frame]')
 if(frame){
  const proof=frame.closest('.proofZ'),img=proof.querySelector('img')
  proof.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===frame))
  img.src=proof.querySelector('a').href=frameURL(frame.dataset.frame)
  img.alt=frame.textContent
 }
 const link=e.target.closest('[data-read]')
 if(!link)return
 e.preventDefault()
 history.pushState({...history.state,recordZ:link.dataset.read},'')
 openReader(link)
})
function openReader(link){
 readerEntry=link
 link.focus({preventScroll:true})
 const key=link.dataset.read,[label,title,steps]=recordsZ[key]
 readerZ.innerHTML='<article><form method="dialog"><button aria-label="关闭案例">返回 ×</button></form><small>✦　'+label+'</small><h2 id="recordTitle">'+title+'</h2>'+steps.map(([head,body],i)=>'<section><b>0'+(i+1)+'　'+head+'</b><p>'+body+'</p>'+(i===0&&key==='minecraft-ecosystem'?galleryZ(key):'')+'</section>').join('')+(key==='minecraft-ecosystem'?'':galleryZ(key))+'</article>'
 readerZ.showModal();readerZ.scrollTop=0
}
