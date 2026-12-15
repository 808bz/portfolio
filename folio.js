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
 'minecraft-ecosystem':['玩家与世界 · 独立研究','为什么一款游戏能玩很多年？',[
 ['同一个世界，不同的留下理由','我用创造、探索、生存和社交拆解《我的世界》。建造者需要表达空间，探索者需要未知，生存玩家需要挑战，社交玩家需要一起做事的理由。'],
 ['玩家也在生产内容','一张地图可以成为服务器玩法、实况素材和建造教程。作品被他人使用和改造，又给原作者带来继续创作的动力。'],
 ['我会怎么评估一次更新','除了新增内容的使用量，我还会观察玩家是否持续围绕它做地图、发教程、带朋友加入。这是分析框架，没有后台留存数据来验证因果。']]],
 'starrail-koc':['创作者与版本 · 模拟方案','新版本上线，应该找谁来讲？',[
 ['选人 · 先看受众与内容','以《崩坏：星穹铁道》为例，我会先筛选长期更新同类内容的创作者，再看受众匹配、互动质量和稳定产出能力。'],
 ['排期 · 按问题分工','预热期用剧情讨论引发兴趣，更新当天让攻略作者解释机制，随后用普通玩家的实测回应评论区里反复出现的问题。'],
 ['复盘 · 区分曝光和行动','用播放看触达，用收藏和评论看内容价值，再看可归因的点击和转化。这里只展示策划思路，没有实际投放结果。']]],
 'day-three':['投放与回收 · 历史样本研究','只看前三天，会错过什么？',[
 ['先把观察窗口对齐','停投后仍会有尾单，退订也会改变佣金。我把同一批持续投放至少 14 天的高佣金推广位，按各自上线后的天数分段比较。'],
 ['三个阶段，回收有变化','样本的预估履约佣金回收率在第 1–3 天为 35.6%，第 4–7 天为 59.6%，第 8–14 天为 82.3%。回收率按预估履约佣金除以消耗计算。'],
 ['限制 · 提前停掉的推广位不在样本里','这批历史样本和个人账户周报的范围不同。不能据此推断所有低回收位都能好转。我把前三天当作复查信号，停投后仍跟踪首周尾单和退订，再评估是否重开。']]]
}
const framesZ={
 'cb-biliagent':[['cb-newtask','创建任务'],['cb-review','逐句审校'],['cb-export','导出发布']],
 'bili-sentiment':[['bili-tool-ui','桌面应用'],['bili-tool','分析报告']]
}
const embeddedFrames=/* embeddedFrameData */{}
const frameURLs=new Map()
function frameURL(name){
 if(!embeddedFrames[name])return './content/'+name+'.png'
 if(!frameURLs.has(name)){
  const bytes=Uint8Array.from(atob(embeddedFrames[name]),c=>c.charCodeAt(0))
  frameURLs.set(name,URL.createObjectURL(new Blob([bytes],{type:'image/png'})))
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
readerZ.onclick=e=>{if(e.target===readerZ)readerZ.close()}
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
 const key=link.dataset.read,[label,title,steps]=recordsZ[key]
 readerZ.innerHTML='<article><form method="dialog"><button aria-label="关闭案例">返回 ×</button></form><small>✦　'+label+'</small><h2 id="recordTitle">'+title+'</h2>'+steps.map(([head,body],i)=>'<section><b>0'+(i+1)+'　'+head+'</b><p>'+body+'</p></section>').join('')+galleryZ(key)+'</article>'
 readerZ.showModal();readerZ.scrollTop=0
})
