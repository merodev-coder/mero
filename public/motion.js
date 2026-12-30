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
 // Fit horizontal bands to the crown, eye line, nose, and chin.
 // Rows use a 300-unit reference grid: destination y, source y, left, width.
 const bands=[[0,35,-162,705],[40,49,-119,585],[66,61,-80,510],[94,75,-43,406],
              [127,119,-17,365],[163,165,-26,378],[208,211,-40,410]]
 for(let i=1;i<bands.length;i++){
   const [y0,v0,l0,w0]=bands[i-1], [y1,v1,l1,w1]=bands[i]
   for(let row=Math.round(y0*3.2);row<Math.round(y1*3.2);row++){
     const t=(row/3.2-y0)/(y1-y0)
     const v=(v0+(v1-v0)*t)*mask.height/300
     const left=l0+(l1-l0)*t, width=w0+(w1-w0)*t
     const fit=Math.max(0,1-Math.abs(row/3.2-94)/53)
     const edges=[0,95,190,300]
     const offsets=[0,43*fit,-8*fit,0]
     for(let j=0;j<3;j++){
       const a=edges[j],b=edges[j+1]
       const start=left+width*a/300+offsets[j]
       const end=left+width*b/300+offsets[j+1]
       g.drawImage(mask,a*mask.width/300,v,(b-a)*mask.width/300,1,start*3.2,row,(end-start)*3.2+.6,1)
     }
   }
 }
 g.globalCompositeOperation='destination-in'
 g.drawImage(face.querySelector('img'),0,0,960,960)
 const fade=g.createLinearGradient(0,0,0,960)
 for(const [stop,alpha] of [[0,1],[.55,1],[.67,0],[1,0]])
   fade.addColorStop(stop,'rgba(0,0,0,'+alpha+')')
 g.fillStyle=fade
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
 const el=e.target.closest('.btn')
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
   const radius=(355-i*24+9*Math.sin(now*.003+i))*strength
   ctx.beginPath()
   ctx.ellipse(p.x,p.y,radius,radius*.94,Math.sin(now*.002+i*.3)*.45,0,Math.PI*2)
   ctx.fill()
 })
 ctx.globalCompositeOperation='source-in'
 ctx.drawImage(fitted,0,0)
}
// A neutral displacement at the edge lets the glass blend into the page.
const field=document.createElement('canvas')
field.width=field.height=220
const map=field.getContext('2d')
const pixels=map.createImageData(220,220)
for(let i=0;i<220*220;i++){
 const u=(i%220-109.5)/110,v=(Math.floor(i/220)-109.5)/110
 const weight=320*Math.max(0,1-u*u-v*v)**2
 pixels.data.set([128-u*weight,128-v*weight,0,255],4*i)
}
map.putImageData(pixels,0,0)
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="bend" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feImage href="${field.toDataURL()}" width="220" height="220" result="field"/>
<feDisplacementMap in="SourceGraphic" in2="field" scale="32" xChannelSelector="R" yChannelSelector="G"/>
</filter></svg><div class="lens" hidden></div>`)
const lens=document.querySelector('.lens')
document.addEventListener('pointermove',e=>{
 lens.hidden=reduced.matches||e.pointerType!=='mouse'
 lens.style.transform='translate3d('+(e.clientX-110)+'px,'+(e.clientY-110)+'px,0)'
})
document.documentElement.onpointerleave=()=>lens.hidden=true
let last=0
function draw(now){
 reveal(now,Math.min(50,now-last))
 last=now
 requestAnimationFrame(draw)
}
requestAnimationFrame(draw)



