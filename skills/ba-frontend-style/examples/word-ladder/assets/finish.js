const doc=document,nav=doc.querySelector('.bottom-nav'),mark=nav.querySelector('.dock-track')
function position(){
 const item=nav.querySelector('.active')
 if(!item)return
 mark.style.left=item.offsetLeft+item.offsetWidth/2+'px'
}
new MutationObserver(position).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']})
new ResizeObserver(position).observe(nav)
position()
function fx(){window.baEffects?.setEnabled(doc.documentElement.dataset.motion!=='off')}
window.addEventListener('ladder-motion',fx)
window.addEventListener('load',fx)
fx()
