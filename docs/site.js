const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const captions={
 months:'点击年份或月份，直达 2016 至 2036 年间的某个月。选单内也能用方向键和回车选择。',
 search:$('.caption').textContent,
 jump:'按「上一个」或「下一个」，从这篇的渡口，跳到另一篇里同一个词出现的位置。',
 end:'读到录音带的最后一段，右侧正文已经滚到底。左边的月历和上方的搜索框还在原位。',
 format:$('#type .caption').textContent,
 menu:'在正文右键选「插入图片」，也能直接拖入或粘贴。支持 PNG、JPEG、GIF 和 WebP，单张最多 25 MiB。',
 focus:'点击右下角箭头，或从中文「窗口」菜单切换专注居中。目标尺寸为 960 × 760，小屏幕会相应调整。',
 night:'随系统外观切换明暗。夜里打开，插画和那句丹红的批语还在原处。'
}
const swap=(img,name,alt)=>{
 img.classList.toggle('focused',name==='focus'); img.src='media/'+name+'.webp'; img.alt=alt;img.setAttribute('aria-label','放大实机截图 · '+alt)
 img.classList.remove('swap');void img.offsetWidth;img.classList.add('swap')
}
all('[data-frame]').forEach(btn=>btn.onclick=()=>{
 const group=btn.closest('section'), key=btn.dataset.frame
 group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
 swap(group.querySelector('img'),key,captions[key])
 group.querySelector('.caption').textContent=captions[key]
})
const frames=[['july','2021 年 7 月 8 日'],['boat','2021 年 7 月 18 日'],['cross','2024 年 11 月 2 日'],['winter','2026 年 12 月 1 日']]
let pos=1,manual=false
const flip=$('.flip'),[prev,next]=flip.querySelectorAll('button')
function turn(n,byHand=true){
 manual=byHand
 pos=Math.max(0,Math.min(frames.length-1,n))
 const [key,date]=frames[pos]
 swap(flip.querySelector('img'),key,date+' 的档案与目的日期提示演示')
 $('output').textContent=date
 prev.disabled=!pos;next.disabled=pos===frames.length-1
}
prev.onclick=()=>turn(pos-1);next.onclick=()=>turn(pos+1)
flip.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();flip.focus({preventScroll:true});turn(pos+(e.key==='ArrowLeft'?-1:1))}}
const modal=$('dialog')
all('.shot').forEach(img=>{
 img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','放大实机截图 · '+img.alt)
 img.onclick=()=>{
 if(!modal.showModal){window.open(img.src,'_blank','noopener');return}
 const large=modal.querySelector('img');large.src=img.src;large.alt=img.alt
 modal.showModal();modal.scrollLeft=(modal.scrollWidth-modal.clientWidth)/2
 }
 img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
})
modal.onclick=()=>modal.close()
function anchor(){
 const el=document.getElementById(location.hash.slice(1))
 if(el?.tagName==='DETAILS'){el.open=true;el.scrollIntoView()}
}
window.addEventListener('hashchange',anchor);anchor()
$('a[href="#history"]').addEventListener('click',()=>$('#history').open=true)
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}
 }),{rootMargin:'0px 0px 5% 0px'})
 all('section').forEach(s=>{s.classList.add('reveal','waiting');observer.observe(s)})
 const demo=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 demo.disconnect()
 setTimeout(()=>{if(!manual&&flip.getBoundingClientRect().bottom>0&&!document.hidden)turn(2,false)},1700)
 }),{threshold:.45})
 demo.observe(flip)
}
