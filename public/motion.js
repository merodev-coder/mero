const hero=document.querySelector('.hero')
const face=document.querySelector('.portrait')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const flow=document.querySelector('.flow')
const canvas=face.querySelector('canvas')
const ctx=canvas.getContext('2d')
const mask=new Image()
mask.src='mask.webp'
const fitted=document.createElement('canvas')
fitted.width=fitted.height=960
// Precompose once. The jaw feather ends well above the model's open collar.
Promise.all([mask.decode(),face.querySelector('img').decode()]).then(()=>{
 const g=fitted.getContext('2d')
 g.drawImage(mask,115,58,902,902)
 g.globalCompositeOperation='destination-in'
 g.drawImage(face.querySelector('img'),0,0,960,960)
 const fade=g.createLinearGradient(0,0,0,960)
 for(const [stop,alpha] of [[0,0],[.14,0],[.23,1],[.52,1],[.625,0],[1,0]])
   fade.addColorStop(stop,'rgba(0,0,0,'+alpha+')')
 g.fillStyle=fade
 g.fillRect(0,0,960,960)
 const side=g.createLinearGradient(0,0,960,0)
 side.addColorStop(.37,'transparent')
 side.addColorStop(.49,'black')
 g.fillStyle=side
 g.fillRect(0,0,960,960)
})
let px=0,py=0,dx=0,dy=0,hover=false,pinned=false
let x=560,y=350,strength=0
const trail=Array.from({length:12},()=>({x,y}))
hero.onpointermove=e=>{
 const r=hero.getBoundingClientRect()
 px=e.clientX/r.width-.5
 py=(e.clientY-r.top)/r.height-.5
}
hero.onpointerleave=()=>{px=py=0}
document.addEventListener('pointermove',e=>{
 const el=e.target.closest('.btn,.glass')
 if(el)el.style.setProperty('--shine',e.clientX-el.getBoundingClientRect().left+'px')
})
face.onpointermove=e=>{
 if(e.pointerType==='touch')return
 const r=face.getBoundingClientRect()
 x=960*(e.clientX-r.left)/r.width
 y=960*(e.clientY-r.top)/r.height
 if(!hover&&!strength)trail.forEach(p=>Object.assign(p,{x,y}))
 hover=true
}
face.onpointerleave=()=>hover=false
face.onclick=()=>{pinned=!pinned;face.setAttribute('aria-pressed',pinned)}
function reveal(now,dt){
 const ease=1-Math.exp(-dt/160)
 dx+=((reduced.matches?0:px)-dx)*ease
 dy+=((reduced.matches?0:py)-dy)*ease
 face.style.transform='translate3d('+dx*24+'px,'+(Math.abs(dy)*5)+'px,0) scale(1.005)'
 flow.style.transform='translate3d('+dx*105+'px,'+dy*90+'px,0)'
 const target=pinned||hover?1:0
 if(!strength&&!target)return
 strength=reduced.matches?target:strength+(target-strength)*(1-Math.exp(-dt/(target?75:130)))
 ctx.globalCompositeOperation='source-over'
 ctx.clearRect(0,0,960,960)
 if(strength<.003&&!target){strength=0;return}
 if(pinned||reduced.matches){ctx.drawImage(fitted,0,0);return}
 // A chain of damped points stretches the reveal on fast sweeps.
 let lead={x,y}
 const k=1-Math.exp(-dt/33)
 ctx.globalCompositeOperation='source-over'
 trail.forEach((p,i)=>{
   p.x+=(lead.x-p.x)*k
   p.y+=(lead.y-p.y)*k
   lead=p
   const radius=(189-i*11+9*Math.sin(now*.003+i))*strength
   ctx.beginPath()
   ctx.ellipse(p.x,p.y,radius,radius*.82,Math.sin(now*.002+i*.3)*.45,0,Math.PI*2)
   ctx.fill()
 })
 ctx.globalCompositeOperation='source-in'
 ctx.drawImage(fitted,0,0)
}
const cards=[...document.querySelectorAll('.glass')]
const stage=face.parentElement
const samples=[
 ['POST /jobs → 202 → ✓','Track background jobs through queues, retries and completion.'],
 ['/suggest → Post → 👍','Connect a Discord command to a channel and add voting reactions.'],
 ['▂▃▆█▅▂  “Open project”','Control a Windows workspace by voice or text with local dictation.']
]

let phase=-2.66,last=0,active
function draw(now){
 reveal(now,Math.min(50,now-last))
 const w=stage.clientWidth,h=stage.clientHeight
 if(active || (last && reduced.matches)){last=now;requestAnimationFrame(draw);return}
 if(!active&&!reduced.matches)phase+=Math.min(50,now-last)*.000145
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
 requestAnimationFrame(draw)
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
window.onresize=()=>{last=0}
requestAnimationFrame(draw)

