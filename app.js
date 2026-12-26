const $=s=>document.querySelector(s)
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed',false)
 b.setAttribute('aria-pressed',true)
 document.querySelectorAll('[data-cat]').forEach(a=>a.hidden=+b.dataset.filter!==0&&a.dataset.cat!==b.dataset.filter)
})
let current=0
const slides=[['hero','Đèn năng lượng','mặt trời','Giải pháp chiếu sáng bền vững, tiết kiệm điện cho<br class="desk"> gia đình, doanh nghiệp và công trình công cộng.','/san-pham'],['studio3','Đèn pha','FL-10','Chiếu sáng sân nhà và bãi đỗ xe với đèn pha FL-10. · Ảnh minh họa AI','/fl-10'],['studio1','Đèn đường','SL-302','Tấm pin Mono 35 W và thời gian chiếu sáng 10–12 giờ. · Ảnh minh họa AI','/sl-302']]
document.querySelectorAll('.slider button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3
 const [src,title,accent,copy,url]=slides[current],img=$('article img')
 img.src='/images/'+src+'.webp'
 img.alt=title+' '+accent
 img.style.cssText=current?'object-fit:contain;object-position:right center;background:#15483b':''
 $('article h1').innerHTML=title+'<br><em>'+accent+'</em>'
 $('article p').innerHTML=copy
 $('.yellow').href=url
 $('.slider b').textContent='0'+(current+1)
 $('progress').value=current+1
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)img.animate([{opacity:.45},{opacity:1}],350)
})
