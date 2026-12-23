/* Field Notes interactions for project pages */
(()=>{
const root=document.documentElement,calm=document.querySelector('.fn-calm');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const still=()=>reduced.matches||root.classList.contains('calm');
const set=on=>{root.classList.toggle('calm',on);calm.textContent=on?'Play motion':'Pause motion';calm.setAttribute('aria-pressed',on);try{localStorage.setItem('calm',on?'1':'')}catch{}};
calm.onclick=()=>set(!root.classList.contains('calm'));
try{if(localStorage.getItem('calm'))set(true)}catch{}
const bar=document.createElement('div');bar.className='fn-progress';
const cur=document.createElement('div');cur.className='fn-cursor';cur.setAttribute('aria-hidden','true');cur.innerHTML='<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" pathLength="100"/></svg><i>A</i>';
document.body.append(bar,cur);
if(matchMedia('(pointer: fine)').matches){
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;root.classList.add('fn-a');cur.style.visibility='';cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cur.classList.toggle('active',!!e.target.closest('a,button,summary'))});
 /* over embedded prototypes the normal pointer takes over */
 root.addEventListener('mouseleave',()=>cur.style.visibility='hidden');
 document.querySelectorAll('iframe').forEach(f=>f.addEventListener('mouseenter',()=>cur.style.visibility='hidden'));
}
const scroll=()=>{const p=scrollY/Math.max(1,root.scrollHeight-innerHeight)*100;bar.style.width=p+'%';cur.style.setProperty('--scroll',p)};
addEventListener('scroll',scroll,{passive:true});scroll();
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 document.querySelectorAll('.cs-cover,.cs-preview-frame,.cs-scope,.cs-note,.cs-next .container').forEach(el=>{el.classList.add('fn-fx');io.observe(el)})}
})();
