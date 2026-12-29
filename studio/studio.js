const desk=document.querySelector('.desk')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const props=[...desk.querySelectorAll('.prop')]
const recording=desk.querySelector('.screen')
function idleHero(){
 recording.pause()
 links.forEach(a=>a.classList.remove('current'))
 props.forEach(a=>a.classList.remove('lift'))
}
for(const list of [links,props])list.forEach((a,i)=>{
 function select(){
  if($('hero').hidden)return
  idleHero()
  links[i].classList.add('current')
  props[i].classList.add('lift')
  if(i===1&&!motion.matches)recording.play().catch(()=>{})
 }
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select()})
 a.addEventListener('focus',select)
 a.addEventListener('pointerleave',idleHero)
 a.addEventListener('blur',idleHero)
})
// Keep preview and download on the exact same PDF, even in offline previews.
const localPDFs=/* localPDFs */{}
for(const row of document.querySelectorAll('#deskCV .cvRow')){
 const file=row.querySelector('a').getAttribute('href')
 const bytes=Uint8Array.from(atob(localPDFs[file]),c=>c.charCodeAt(0))
 const pdf=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}))
 row.querySelectorAll('a').forEach(a=>a.href=pdf)
}
const mailTrigger=document.querySelector('header .contact')
const address=mailTrigger.getAttribute('href').slice(7)
$('composeMail').href=mailTrigger.href
$('mailAddress').textContent=address
const mailStatus=$('deskMail').querySelector('[role="status"]')
const mailHint=mailStatus.textContent
for(const [id,buttons] of [
 ['deskCV',[$('resumeDesk'),$('cv')]],
 ['deskMail',[mailTrigger,document.querySelector('.reach a[href^="mailto:"]')]]
]){
 const dialog=$(id)
 for(const button of buttons){
  button.setAttribute('aria-haspopup','dialog')
  button.addEventListener('click',event=>{
   event.preventDefault()
   mailStatus.textContent=mailHint
   dialog.showModal()
  })
 }
 dialog.onclick=event=>{
  if(event.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()
 }
}
$('copyMail').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(address)
  mailStatus.textContent='邮箱地址已复制。'
 }catch{
  const range=document.createRange()
  range.selectNodeContents($('mailAddress'))
  const selection=getSelection()
  selection.removeAllRanges();selection.addRange(range)
  mailStatus.textContent='邮箱地址已选中，请手动复制。'
 }
}
