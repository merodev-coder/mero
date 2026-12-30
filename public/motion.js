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
