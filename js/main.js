(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,coarse=matchMedia('(pointer:coarse)').matches;
document.querySelectorAll('.slot[data-img]').forEach(f=>{const ex=['webp','jpg','png'];let i=0;const im=new Image();im.alt='';im.decoding='async';
 im.onload=()=>{f.classList.add('ok');f.prepend(im)};im.onerror=()=>{if(++i<ex.length)im.src=`assets/img/${f.dataset.img}.${ex[i]}`};im.src=`assets/img/${f.dataset.img}.${ex[0]}`});
const test=/(?<![\p{L}\d])(six seven|six|seven|67|6|7)(?![\p{L}\d])/iu,re=new RegExp(test.source,'giu');
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest('script,style,noscript,[data-no67],.n67')&&test.test(n.nodeValue)?1:2});
const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
const sp=(c,t)=>{const s=document.createElement('span');s.className=c;s.textContent=t;return s};
nodes.forEach(n=>{const t=n.nodeValue,fr=document.createDocumentFragment();let last=0;
 for(const m of t.matchAll(re)){fr.append(t.slice(last,m.index));last=m.index+m[0].length;const k=m[0].toLowerCase(),u=document.createElement('span');u.className='n67';
  if(k==='six seven'){const[a,b]=m[0].split(' ');u.append(sp('d6',a),' ',sp('d7',b))}
  else if(k==='67')u.append(sp('d6','6'),sp('d7','7'));
  else if(k==='six'||k==='6')u.append(sp('d6',m[0]));else u.append(sp('d7',m[0]));
  fr.append(u)}
 fr.append(t.slice(last));n.replaceWith(fr)});
if(!RM){const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting&&!el._b){el._b=1;el.classList.add('go');setTimeout(()=>{el.classList.remove('go');el._b=0},1050)}}),{rootMargin:'-42% 0px -42% 0px'});
 document.querySelectorAll('.n67').forEach(el=>io.observe(el))}
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>rv.observe(el));
if(!RM){const vis=new Set(),po=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target._it):vis.delete(e.target._it)),{rootMargin:'25% 0px'});
 document.querySelectorAll('[data-depth]').forEach(it=>{const p=it.parentElement;p._it=it;it._p=p;po.observe(p)});
 const fixed=[...document.querySelectorAll('[data-fix]')];let tk=0;
 const frame=()=>{tk=0;const vh=innerHeight,k0=coarse?.5:1;
  vis.forEach(it=>{const r=it._p.getBoundingClientRect(),d=r.top+r.height/2-vh/2;let t=`translate3d(0,${(-d*it.dataset.depth*k0).toFixed(1)}px,0)`;
   if(it.dataset.pop)t+=` scale(${(1+Math.min(1,scrollY/vh)*it.dataset.pop).toFixed(3)})`;it.style.transform=t});
  fixed.forEach(f=>f.style.transform=`translate3d(0,${(-scrollY*f.dataset.fix).toFixed(1)}px,0)`)};
 addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(frame)}},{passive:true});frame()}
if(!RM&&!coarse)document.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(12px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
const cv=document.getElementById('stars'),g=cv.getContext('2d');
const draw=()=>{cv.width=innerWidth;cv.height=innerHeight;g.fillStyle='#07021a';g.fillRect(0,0,cv.width,cv.height);
 for(let i=0;i<Math.min(260,innerWidth/4);i++){const s=Math.random();g.fillStyle=['#fff','#ffd24a','#22d3ee','#f0abfc'][i%4];g.globalAlpha=.3+s*.7;g.beginPath();g.arc(Math.random()*cv.width,Math.random()*cv.height,s*1.6+.2,0,7);g.fill()}};
draw();addEventListener('resize',draw);
const b=document.querySelector('.burger'),nv=document.querySelector('.top nav');b.onclick=()=>b.setAttribute('aria-expanded',nv.classList.toggle('open'));
})();
