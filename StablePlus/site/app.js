const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const slides=[
 ['Stable Plus Healthcare','Complete care,<br>close to home','Pharmacy, ultrasound, laboratory and kidney care under one roof in Madina, Accra.','Book an ultrasound',0],
 ['Pharmacy services','Here for your<br>everyday care','Speak to our pharmacy team about prescriptions, refills and your everyday health needs.','Talk to our team',1],
 ['Our pharmacy','Check before<br>you visit','Looking for a particular product? Ask our team about availability before you make the trip.','Ask the pharmacy',1]
]
let current=0
slides.forEach((s,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label','Show slide '+(i+1))
 b.onclick=()=>show(i)
 $('#dots').append(b)
})
function show(i){
 current=(i+slides.length)%slides.length
 const [tag,title,intro,cta,id]=slides[current]
 $('#tag').textContent=tag
 $('h1').innerHTML=title
 $('#intro').textContent=intro
 $('#primary').innerHTML=cta+' &nbsp; →'
 $('#primary').onclick=()=>openService(id)
 for(const group of ['#photos img','#dots button']) all(group).forEach((x,j)=>{
 x.classList.toggle('on',current===j)
 if(x.tagName==='BUTTON') x.setAttribute('aria-pressed',current===j)
 else x.setAttribute('aria-hidden',current!==j)
 })
}
show(0)
$('#next').onclick=()=>show(current+1)
$('#prev').onclick=()=>show(current-1)
let start
$('.hero').ontouchstart=e=>start=e.touches[0].clientX
$('.hero').ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>65)show(current+Math.sign(dx))}
const services=[
 ['Ultrasound scan','scan','Choose a date to request a scan. Ask the team about fees and preparation before visiting.'],
 ['Pharmacy','staff','Contact our pharmacy about product availability or request a call from a pharmacist.'],
 ['Laboratory','lab','Ask about available tests, fees and when to come in for sample collection.'],
 ['Kidney care','kidney','Contact the kidney centre for dialysis scheduling, availability and fees.'],
 ['Medical consultation','check','Request a consultation with our healthcare team in Madina.']
]
const dialog=$('dialog'), service=$('#service'), date=$('#date')
services.forEach(([name],i)=>service.add(new Option(name,i)))
function refresh(photo){
 const [name,img,desc]=services[service.value]
 $('#title').textContent=name
 $('#desc').textContent=desc
 $('#detail').src='assets/'+(photo||img)+'.webp'
 date.disabled=$('#dateLabel').hidden=service.value==='1'
 date.required=!date.disabled
 date.min=new Date().toISOString().slice(0,10)
 date.setCustomValidity('')
}
function openService(id,photo){
 service.value=id
 date.value=''
 refresh(photo)
 dialog.showModal()
 dialog.scrollTop=0
}
service.onchange=()=>refresh()
date.oninput=()=>date.setCustomValidity('')
$('form').onsubmit=e=>{
 if(!date.disabled && date.valueAsDate.getUTCDay()===0){
 e.preventDefault()
 date.setCustomValidity('Please choose Monday through Saturday.')
 date.reportValidity()
 return
 }
 $('#message').value='Hello Stable Plus, '+(date.disabled?'I have a pharmacy enquiry. Could I speak with your team?':'I would like to request an appointment for '+services[service.value][0]+' on '+date.value+'. Please confirm availability and fees.')
}
$('#close').onclick=()=>dialog.close()
all('[data-book],[data-service]').forEach(b=>b.onclick=()=>openService(b.dataset.book||b.dataset.service))
const gallery=$('#gallery')
const rooms=[['Pharmacy','shelf',1],['Kidney centre','kidney',3],['Laboratory','lab',2],['Dialysis unit','ward',3],['Patient care','check',4],['Pharmacy counter','team',1]]
rooms.forEach(([label,img,id])=>{
 const b=document.createElement('button')
 b.innerHTML='<img src="assets/'+img+'.webp" alt=""><span>'+label+'<b>↗</b></span>'
 b.onclick=()=>openService(id,img)
 gallery.append(b)
})
function move(d){
 let x=gallery.scrollLeft+d*(gallery.children[1].offsetLeft-gallery.children[0].offsetLeft)
 const max=gallery.scrollWidth-gallery.clientWidth
 if(d>0 && gallery.scrollLeft>=max-1)x=0
 if(d<0 && gallery.scrollLeft<1)x=max
 gallery.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
$('#forward').onclick=()=>move(1)
$('#back').onclick=()=>move(-1)
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){
 const links=all('nav a')
 const a=scrollY+innerHeight>=document.body.scrollHeight-3?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<145).at(-1)
 links.forEach(l=>l.classList.toggle('active',a===l))
}
window.addEventListener('scroll',active)
active()
