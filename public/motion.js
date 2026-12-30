const hero=document.querySelector('.hero')
const face=document.querySelector('.portrait')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
hero.onpointermove=e=>{
 const r=hero.getBoundingClientRect()
 hero.style.setProperty('--mx',e.clientX-r.left+'px')
 hero.style.setProperty('--my',e.clientY-r.top+'px')
 const dx=reduced.matches?0:e.clientX/r.width-.5
 face.style.setProperty('--dx',dx*20+'px')
 face.style.setProperty('--tilt',dx*4+'deg')
 const el=e.target.closest('.glass,.btn')
 if(el)el.style.setProperty('--shine',e.clientX-el.getBoundingClientRect().left+'px')
}
face.onpointermove=e=>{
 if(e.pointerType==='touch')return
 const r=face.lastElementChild.getBoundingClientRect()
 face.style.setProperty('--x',e.clientX-r.left+'px')
 face.style.setProperty('--y',e.clientY-r.top+'px')
 face.classList.add('active')
}
face.onpointerleave=()=>face.classList.remove('active')
face.onclick=()=>face.setAttribute('aria-pressed',face.getAttribute('aria-pressed')!=='true')
const cards=[...document.querySelectorAll('.glass')]
const stage=face.parentElement
const samples=[
 ['POST /jobs → 202 → ✓','Track background jobs through queues, retries and completion.'],
 ['/suggest → Post → 👍','Connect a Discord command to a channel and add voting reactions.'],
 ['▂▃▆█▅▂  “Open project”','Control a Windows workspace by voice or text with local dictation.']
]
let phase=-2.66,last=0,active
function draw(now){
 const w=stage.clientWidth,h=stage.clientHeight
 if(active && !reduced.matches){last=now;requestAnimationFrame(draw);return}
 if(!active&&!reduced.matches)phase+=Math.min(50,now-last)*.00021
 last=now
 const radius=Math.min(w*.94,innerWidth/2-Math.max(...cards.map(a=>a.offsetWidth))/2-14)
 cards.forEach((c,i)=>{
 const t=phase+i*2*Math.PI/3
 const x=Math.cos(t)*radius
 const y=Math.sin(t)*h*(innerWidth<681?.424:.34)-x*.09
 c.style.setProperty('--ox',x+'px')
 c.style.setProperty('--oy',y+'px')
 c.style.setProperty('--angle',Math.cos(t)*7+'deg')
 })
 if(!reduced.matches)requestAnimationFrame(draw)
}
function hide(){active?.classList.remove('show');active=null}
function show(c){
 hide();active=c;c.classList.add('show')
 const r=c.getBoundingClientRect(),x=r.left+r.width/2
 c.classList.toggle('above',r.bottom+160>hero.getBoundingClientRect().bottom)
 c.style.setProperty('--shift',Math.max(128-x,Math.min(0,innerWidth-128-x))+'px')
}
cards.forEach((c,i)=>{
 const preview=document.createElement('span')
 preview.className='preview'
 const demo=document.createElement('strong')
 demo.textContent=samples[i][0]
 preview.append(demo,samples[i][1])
 c.append(preview)
 c.onpointerenter=e=>{if(e.pointerType==='mouse')show(c)}
 c.onpointerleave=e=>{if(e.pointerType==='mouse'&&active===c)hide()}
 c.onfocus=()=>show(c)
 c.onblur=()=>{if(active===c)hide()}
 let first=false
 c.onpointerdown=e=>{first=e.pointerType==='touch'&&active!==c}
 c.onclick=e=>{if(first){e.preventDefault();show(c);first=false}else hide()}
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.glass'))hide()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
window.onresize=()=>{if(reduced.matches)draw(0)}
reduced.onchange=()=>{if(!reduced.matches)requestAnimationFrame(draw)}
requestAnimationFrame(draw)

