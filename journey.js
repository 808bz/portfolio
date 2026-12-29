const names=['玩家与世界','创作者与版本','投放与回收']
const studies=[
 ['minecraft-ecosystem','玩家为什么愿意一直玩下去？','在《我的世界》里，有人花几个月建一座城，有人反复挑战速通纪录。我想弄清楚，版本更新和玩家自己做的内容，分别给了他们哪些回来的理由。'],
 ['starrail-koc','新角色上线，先找谁来讲？','以《崩坏：星穹铁道》为例，假设要为一个新角色安排三轮内容。我会根据玩家从期待角色到实际配队的过程，调整创作者和预算。'],
 ['day-three','三天能判断一个推广位的去留吗？','我按投放天数追踪同一批推广位的佣金变化，检查早期回收能否预测后续表现，也看看样本里漏掉了谁。']
]
function mountNotes(){
 const book=$('cards')
 book.innerHTML=`<div class="indexLeaf"><strong>Field Notes</strong>
 <svg viewBox="0 0 330 97" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round">
 <defs><pattern id="hatch" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L4 0" stroke-width=".7"/></pattern></defs>
 <circle cx="230" cy="38" r="27" stroke="#a63821"/><path d="M5 80l35-13 27-26 8 2 30-34 15 13 9-1 39 38 34-20 34 26 44-14 40 29M9 82l82-17 56 8 53-9 120 19M86 88q142-7 98-14t50-4"/>
 <path fill="url(#hatch)" d="M105 9L79 58l38-25-5 16 17-28-9 1zM202 39l-18 25 32-13zM67 41L40 67l16-3z"/>
 <path id="fir" d="M31 83V29m0 0-9 24 6-3-12 19 8-3-14 13 21-4 17 3-12-14 9 3-11-18 6 3z" fill="#473421"/>
 <use href="#fir" transform="translate(26 25) scale(.7)"/><use href="#fir" transform="translate(265 -12) scale(1.2)"/><use href="#fir" transform="translate(252 16) scale(.8)"/>
 </svg>`+names.map((n,i)=>'<button data-note="'+i+'">0'+(i+1)+'<span>'+n+'</span></button>').join('')+'</div><div class="noteLeaf" aria-live="polite"></div>'
 const leaf=book.lastElementChild
 let current=0
 function read(i){
  const [slug,q,a]=studies[i]
  book.querySelector('.flap')?.remove()
  leaf.querySelector('.previousLeaf')?.remove()
  const turn=i!==current&&!motion.matches
  const forward=i>current
  const flap=turn&&leaf.cloneNode(true)
  current=i
  book.querySelectorAll('[data-note]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  leaf.innerHTML=`<small>✦　研究手记　 /　0${i+1}　·　${['个人假设','模拟选人','历史样本'][i]}</small><h3>${q}</h3><p>${a}</p><a href="#lab" data-read="${slug}">${['看社区截图与分析','看模拟选人与排期','翻阅研究记录'][i]} ↗</a><div><button data-step="-1" ${i===0?'disabled':''}>← 上一页</button>　${i+1} / 3　<button data-step="1" ${i===2?'disabled':''}>下一页 →</button></div>`
  if(turn){
   if(!forward){
    const old=flap.innerHTML
    flap.innerHTML=leaf.innerHTML
    // A returning page covers the old text as it settles.
    const under=document.createElement('div')
    under.className='previousLeaf'
    under.innerHTML=old
    under.inert=true
    leaf.append(under)
    setTimeout(()=>under.remove(),290)
   }
   flap.removeAttribute('aria-live');flap.inert=true;flap.classList.add('flap')
   leaf.after(flap)
   const anim=flap.animate([
    {transform:'rotateY(0deg)',filter:'brightness(1)',boxShadow:'0 0 0 #25120000'},
    {transform:'rotateY(-86deg)',filter:'brightness(.72)',boxShadow:'-24px 10px 34px #25120055',offset:.5},
    {transform:'rotateY(-179deg)',filter:'brightness(.95)',boxShadow:'0 0 0 #25120000'}
   ],{duration:560,easing:'cubic-bezier(.38,.06,.2,1)',direction:forward?'normal':'reverse'})
   anim.onfinish=()=>flap.remove()
   if(forward)leaf.querySelectorAll('p,h3,small,a').forEach((node,j)=>node.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{delay:155+j*32,duration:245,fill:'backwards'}))
  }
 }
 book.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  read(b.dataset.note!==undefined?Number(b.dataset.note):current+Number(b.dataset.step))
  if(b.dataset.step&&e.detail===0)leaf.querySelector('button:not(:disabled)').focus()
 }
 read(0)
}
$('cv').onclick=()=>window.print()
mountNotes()
const anchors={career:'timeline',lab:'spread',about:'bio',works:'menu'}
function navigate(){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 const page=$('page'),key=location.hash.slice(1),anchor=anchors[key],wasHome=page.hidden
 page.hidden=true
 void page.offsetWidth
 $('journey').hidden=!anchor&&!!pages[key]
 if(!anchor)route()
 else{
 $('hero').hidden=false
 idleHero()
 $(anchor).scrollIntoView({behavior:motion.matches||!wasHome?'instant':'smooth'})
 }
 if(page.hidden)idleHero();else document.body.classList.remove('idle')
}
document.querySelectorAll('header a,#journey a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(!a.hasAttribute("data-read")&&a.hash===location.hash){e.preventDefault();navigate()}
}))
window.onhashchange=navigate;navigate()
const revealNodes=[...document.querySelectorAll('.band h2,.job,#bio p,#cards')]
const clamp=x=>Math.max(0,Math.min(1,x))
let pending=false
function paintScroll(){
 pending=false
 if(motion.matches||$('hero').hidden)return
 const vh=innerHeight,hero=$('hero'),rect=hero.getBoundingClientRect()
 const out=clamp(scrollY/rect.height)

 const positions=revealNodes.map(el=>{let y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y-scrollY})
 const bottom=scrollY+vh>=document.documentElement.scrollHeight-2
 const prop=(node,k,v)=>node.style.setProperty('--'+k,v)
 prop(hero,'drift',out*32+'px');prop(hero,'travel',out*60+'px');prop(hero,'paperFade',out*.72);prop(hero,'float',-out*42+'px')
 prop(hero,'turn',out*4+'deg');prop(hero,'spin',out*130+'deg')
 revealNodes.forEach((el,i)=>{
  const cards=el.id==='cards'
  const t=bottom?1:clamp((vh-positions[i])/(vh*(cards ? .54 : el.classList.contains('job') ? .36 : .27)))
  const job=el.classList.contains('job')
  const left=job?(1-t)**2*(1+2*t):(1-t)**3
  if(job)prop(el,'lag',left*14+'px')
  prop(el,'rise',left*(cards?54:34)+'px')
  prop(el,'vis',1-left*.87);prop(el,'line',1-left)
  if(cards){prop(el,'fan',left*90+'%');prop(el,'angle',left*16+'deg')}
 })
}
function queuePaint(){if(!pending){pending=true;requestAnimationFrame(paintScroll)}}
for(const event of ['scroll','resize','hashchange','pageshow','load'])window.addEventListener(event,queuePaint,{passive:true})
motion.addEventListener('change',queuePaint)
queuePaint()

document.querySelectorAll('.job').forEach((job,i)=>{
 const art=document.createElement('div')
 art.className='ticketArt'
 art.setAttribute('aria-hidden','true')
 art.innerHTML='<div class="print print'+i+'"></div><small>NO. 0'+(3-i)+' / '+['ADS','LIVE','NEWS'][i]+'</small>'
 const stamp=document.createElement('i')
 stamp.className='stamp'
 stamp.textContent=['投放','赛事','新闻'][i]
 stamp.setAttribute('aria-hidden','true')
 const info=job.lastElementChild
 info.prepend(job.querySelector('b'))
 job.prepend(art)
 job.append(stamp)
})
queuePaint()

const dust=document.createElement('div')
dust.id='dust'
dust.setAttribute('aria-hidden','true')
dust.innerHTML=Array.from({length:42},(_,i)=>{
 const size=1+i%3
 return '<i style="left:'+((i*37)%58)+'%;top:'+((i*29)%115)+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(5+i%7)+'s;animation-delay:-'+(i*.83)+'s"></i>'
}).join('')
$('hero').prepend(dust)
// Local wind fields in the original 1536 x 1024 poster coordinates.
function mountBreeze(){
 const frame=document.createElement('div'),canvas=document.createElement('canvas')
 frame.id='breeze';frame.setAttribute('aria-hidden','true')
 dust.before(frame)
 canvas.width=1536;canvas.height=1024
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const img=new Image()
 img.onload=()=>{
 const resize=()=>frame.style.setProperty('--sky',frame.offsetHeight+'px')
 new ResizeObserver(resize).observe(frame);resize()
 // The base canvas is drawn only once. Only translucent foreground cutouts
 // are rendered on the moving canvas, never the red sky or the sun.
 const base=document.createElement('canvas')
 base.width=canvas.width;base.height=canvas.height
 const still=base.getContext('2d')
 still.drawImage(img,0,0)
 base.className='landscape';canvas.className='fabric'
 const {sin,cos}=Math
 function layer(x,y,w,h,shape,wave,fill){
  const piece=document.createElement('canvas')
  piece.width=w;piece.height=h
  const p=piece.getContext('2d')
  p.translate(-x,-y)
  const path=new Path2D(shape)
  p.clip(path)
  p.drawImage(img,0,0)
  if(fill){
   still.save()
   still.clip(path)
   fill(still)
   still.restore()
  }
  return (t,g)=>{
   for(let n=0;n<w;n++){
    const dy=wave(n/w,t,g)
    ctx.drawImage(piece,n,0,1,h,x+n,y+dy,1,h)
   }
  }
 }
 const leftBrim='M940 321 Q940 286 974 283 Q992 278 1020 293 Q1057 306 1098 305 L1094 403 Q1044 405 1000 385 Q942 360 940 321Z'
 const rightBrim='M1325 308 Q1378 311 1419 293 Q1474 270 1476 310 Q1474 346 1415 376 Q1370 395 1328 400Z'
 // Restore the few pixels of sky revealed as each brim lifts.
 function repairBrim(c){
  c.drawImage(img,937,264,162,10,937,278,162,52)
  c.drawImage(img,939,405,98,10,939,321,98,84)
  c.drawImage(img,1024,407,17,7,1037,375,58,30)
  c.drawImage(img,1324,265,154,11,1324,280,154,50)
  c.drawImage(img,1350,405,128,10,1324,326,154,76)
 }
 const fringe='M562 742 Q631 711 678 717 L715 722 734 716 757 722 777 716 830 692 853 684 836 709 798 743 768 753 730 811 752 771 678 830 706 789 681 805 693 778 626 836 660 791 641 799 668 768 610 805 554 821 617 797 655 771 627 773 697 742 666 737 635 741 665 730 630 724Z'
 const fields=[
  layer(938,276,160,132,leftBrim,(u,t,g)=>(1-u)**2*g*(3.6*sin(2.5*t+u)+sin(4.4*t)),repairBrim),
  layer(1324,277,155,127,rightBrim,(u,t,g)=>u*u*g*(3.9*sin(2.5*t-u+.7)+sin(4.4*t)),repairBrim),
  layer(550,681,304,159,fringe,(u,t,g)=>(1-u)**1.4*g*(12*sin(2.55*t+7*u)+4*sin(4.2*t+11*u)),c=>{
   c.drawImage(img,552,672,211,38,550,685,220,154)
   c.drawImage(img,741,744,63,40,770,691,84,142)
  })
 ]
 // Fabric folds inside the shoulder, with zero displacement at every boundary.
 const fold=document.createElement('canvas')
 fold.width=475;fold.height=265
 const pen=fold.getContext('2d')
 pen.drawImage(img,780,730,475,265,0,0,475,265)
 const fade=pen.createLinearGradient(0,0,0,265)
 for(const [v,a] of [[0,0],[.35,1],[.75,1],[1,0]])fade.addColorStop(v,'rgba(0,0,0,'+a+')')
 pen.globalCompositeOperation='destination-in';pen.fillStyle=fade;pen.fillRect(0,0,475,265)
 fields.push((t,g)=>{
  for(let n=0;n<475;n++){
   const u=n/475
   ctx.drawImage(fold,n,0,1,265,780+n,730+sin(Math.PI*u)**2*g*3.2*sin(2.55*t+6*u+2),1,265)
  }
 })
 frame.append(base,canvas)
 let id=0,last=-100,visible=true
 function draw(ms){
 id=requestAnimationFrame(draw)
 if(ms-last<32)return
 last=ms
 const t=ms/1000,g=.81+.27*sin(t*1.13)+.14*cos(t*2.08)
 ctx.clearRect(0,0,canvas.width,canvas.height)
 for(const paint of fields)paint(t,g)
 // Fine loose hair with independent tips following the wind.
 ctx.strokeStyle='#170f0d';ctx.lineCap='round'
 for(let j=0;j<13;j++){
 const x=1112+(j%5)*6,y=386+(j%4)*8
 const sway=g*(8*sin(4.1*t+j*.31)+4*sin(6*t+j))
 ctx.lineWidth=1+j%3*.55
 ctx.beginPath();ctx.moveTo(x,y)
 ctx.bezierCurveTo(x-18,y+16,x-10+sway,y+34,x-40-j*1.4+sway,y+41+sin(j)*14+sway*.54)
 ctx.stroke()
 }
 }
 function sync(){
 cancelAnimationFrame(id)
 if(visible&&!document.hidden&&!motion.matches&&document.body.classList.contains('idle'))id=requestAnimationFrame(draw)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(frame)
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);sync()
 }
 img.src='dusk-z.png'
}
mountBreeze()





// Epilogue: keep the sky, rider and ground in the same camera space.
function mountHorizon(){
 const scene=$('horizon'),vista=document.createElement('div'),sky=document.createElement('canvas')
 vista.className='vista';vista.setAttribute('aria-hidden','true')
 vista.append(sky);scene.prepend(vista)
 const ctx=sky.getContext('2d')
 if(!ctx)return
 let w=0,h=0,visible=false,id=0,elapsed=0,last=0
 const flock=[[0,0,1],[-.026,-.041,.82],[-.032,.035,.83],[-.063,-.053,.68],[-.081,.025,.61]]
 function resize(){
  w=scene.clientWidth;h=scene.clientHeight
  const d=Math.min(devicePixelRatio,2)
  sky.width=w*d;sky.height=h*d;ctx.setTransform(d,0,0,d,0,0)
  camera()
 }
 function camera(){
  if(!visible||!h||motion.matches)return
  const p=clamp((innerHeight-scene.getBoundingClientRect().top)/h)
  vista.style.transform='scale('+(1+.12*(1-p)**2)+')'
 }
 function paint(ms){
  id=requestAnimationFrame(paint)
  if(ms-last<33)return
  elapsed+=Math.min(ms-last,90)/1000;last=ms
  const t=elapsed,small=w<=850
  ctx.clearRect(0,0,w,h)
  const flight=(t/24+.31)%1
  ctx.fillStyle='#170f09'
  flock.forEach(([dx,dy,size],i)=>{
   const x=flight*.76+.39+dx*(small?2:1)
   const y=.36-.2*flight+dy+.016*Math.sin(6*flight+i*.6)
   const phase=t*(5.6+i*.28)+i*2
   const reach=Math.max(7,Math.min(w*.009,16))*size
   const flap=Math.sin(phase)*.45-.19
   ctx.save()
   ctx.globalAlpha=.93*clamp((x-.46)*9)
   ctx.translate(x*w,y*h);ctx.scale(reach,reach);ctx.rotate(.14*Math.sin(i+t*.74))
   ctx.beginPath();ctx.moveTo(-1,flap)
   ctx.quadraticCurveTo(-.38,flap*.65-.25,0,-.04)
   ctx.quadraticCurveTo(.4,flap*.65-.25,1,flap)
   ctx.quadraticCurveTo(.42,flap*.8-.09,0,.17)
   ctx.quadraticCurveTo(-.42,flap*.8-.09,-1,flap)
   ctx.fill();ctx.restore()
  })
  ctx.fillStyle='#ffbf79'
  for(let i=0;i<64;i++){
   const p=(t/(4+i%6)+i*.618)%1
   const x=(.69+(i*17%41)*.009-p*.18)*w
   const y=(.98-(i*13%37)*.006-p*.09+.016*Math.sin(8*p+i))*h
   ctx.globalAlpha=.55*Math.sin(Math.PI*p)**2
   ctx.beginPath();ctx.ellipse(x,y,1+i%4*.46,.52+i%3*.2,-.28,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=1
 }
 function sync(){
  cancelAnimationFrame(id)
  if(!visible||document.hidden||motion.matches)return
  camera();last=performance.now();id=requestAnimationFrame(paint)
 }
 new ResizeObserver(resize).observe(scene)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(scene)
 addEventListener('scroll',camera,{passive:true})
 document.addEventListener('visibilitychange',sync)
 motion.addEventListener('change',sync)
}
mountHorizon()

// Reveal each line through a moving ink mask while keeping the paper still.
function writeLines(node,delay,duration){
 const lines=[...node.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE)
 lines.forEach((text,i)=>{
  const ink=document.createElement('span')
  ink.className='inkLine'
  text.replaceWith(ink);ink.append(text)
  ink.animate([{maskPosition:'100% 0'},{maskPosition:'0% 0'}],
   {duration,delay:delay+i*duration*.84,fill:'backwards',easing:'cubic-bezier(.32,.06,.34,1)'})
 })
}
if(!motion.matches){
 const title=document.querySelector('#name h1')
 const name=title.textContent
 title.setAttribute('aria-label',name);title.textContent=''
 Array.from(name).forEach((letter,i)=>{
  const glyph=document.createElement('span')
  glyph.className='nameGlyph';glyph.textContent=letter;title.append(glyph)
  glyph.animate([{opacity:0,translate:'0 .26em',rotate:'-6deg'},{opacity:1,translate:'0 -.022em',rotate:'1deg',offset:.72},{translate:'0 0',rotate:'0deg'}],{delay:60+i*85,duration:480,easing:'cubic-bezier(.22,.68,.24,1)',fill:'backwards'})
 })
 writeLines(document.querySelector('#name .motto'),350,480)
 const end=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  end.disconnect()
  if(!motion.matches)writeLines(entry.target,90,780)
 })
 end.observe(document.querySelector('#horizon h2'))
}
