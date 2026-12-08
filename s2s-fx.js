(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// scroll progress + canvas
const pg=document.createElement('div');pg.id='s2s-prog';document.body.appendChild(pg);
const cv=document.createElement('canvas');cv.id='s2s-bg';document.body.prepend(cv);
const cx=cv.getContext('2d');let W,H,D=Math.min(devicePixelRatio||1,2),N=[],P=[],M={x:-999,y:-999},boot=0,sp=0,last=performance.now(),lp=0;
const A=[163,160,152],B=[212,175,55],mix=(t)=>A.map((a,i)=>Math.round(a+(B[i]-a)*t)).join(',');
function size(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);
 N=Array.from({length:Math.min(95,Math.floor(W*H/15000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1+Math.random()*1.6}));}
size();addEventListener('resize',size);
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;sp=m>0?scrollY/m:0;pg.style.width=sp*100+'%';},{passive:true});
addEventListener('pointermove',e=>{M.x=e.clientX;M.y=e.clientY;
 const c=e.target.closest&&e.target.closest('.tool-card,.for-card,.panel,.section,.stat,.journey>div');
 if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');}});
function draw(now){
 const dt=Math.min(50,now-last);last=now;boot=Math.min(1,boot+dt/3500);
 const t=RM?.6:Math.min(1,boot*.45+sp*.9),ld=60+90*t,col=mix(t);
 cx.clearRect(0,0,W,H);
 for(const n of N){
  if(!RM){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
   const dx=M.x-n.x,dy=M.y-n.y,d=Math.hypot(dx,dy);if(d<150&&d>1){n.x+=dx/d*.35;n.y+=dy/d*.35;}}
  cx.beginPath();cx.arc(n.x,n.y,n.r,0,7);cx.fillStyle=`rgba(${col},${.25+.35*t})`;cx.fill();}
 cx.lineWidth=1;
 for(let i=0;i<N.length;i++){for(let j=i+1;j<N.length;j++){
  const d=Math.hypot(N[i].x-N[j].x,N[i].y-N[j].y);
  if(d<ld){cx.strokeStyle=`rgba(${col},${(.04+.24*t)*(1-d/ld)})`;cx.beginPath();cx.moveTo(N[i].x,N[i].y);cx.lineTo(N[j].x,N[j].y);cx.stroke();}}
  const dm=Math.hypot(N[i].x-M.x,N[i].y-M.y);
  if(dm<150){cx.strokeStyle=`rgba(212,175,55,${.4*(1-dm/150)})`;cx.beginPath();cx.moveTo(N[i].x,N[i].y);cx.lineTo(M.x,M.y);cx.stroke();}}
 // synaptic pulses
 if(!RM&&t>.4&&now-lp>450){lp=now;const a=N[Math.random()*N.length|0];
  const b=N.find(n=>n!==a&&Math.hypot(n.x-a.x,n.y-a.y)<ld);if(b)P.push({a,b,p:0});}
 P=P.filter(q=>(q.p+=.025)<1);
 for(const q of P){const x=q.a.x+(q.b.x-q.a.x)*q.p,y=q.a.y+(q.b.y-q.a.y)*q.p;
  cx.beginPath();cx.arc(x,y,2.6,0,7);cx.fillStyle='rgba(255,244,214,.95)';cx.shadowColor='#d4af37';cx.shadowBlur=12;cx.fill();cx.shadowBlur=0;}
 if(!RM)requestAnimationFrame(draw);
}
RM?draw(last):requestAnimationFrame(draw);
// scroll reveal + stat counters
if(!RM&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
  setTimeout(()=>e.target.classList.remove('reveal','in'),1100);
  if(e.target.classList.contains('stat')){const v=$('.stat-val',e.target),m=v&&/^(\d+)(\+?)$/.exec(v.textContent.trim());
   if(m){const end=+m[1];let s=null;const f=ts=>{s=s||ts;const k=Math.min(1,(ts-s)/1200);v.textContent=Math.round(end*k)+m[2];if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);}}}}),{threshold:.12});
 $$('.tool-card,.for-card,.step,.stat,.panel,.section,.journey>div,.how-section h2,.for-section h2').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el);});
}
// MOU completeness pill
const mf=$('#mou-form');
if(mf){const pill=document.createElement('div');pill.id='mou-prog';pill.innerHTML='<span>Agreement</span><div class="bar"><b></b></div><span class="pct">0%</span>';document.body.appendChild(pill);
 const ids=['m-name','m-email','m-institution','m-title','m-activities','m-collab-resp','m-signature'];
 const upd=()=>{let n=ids.filter(i=>$('#'+i).value.trim()).length+($('.checklist input:checked')?1:0)+($('#m-agree').checked?1:0);
  const pct=Math.round(n/(ids.length+2)*100);$('b',pill).style.width=pct+'%';$('.pct',pill).textContent=pct+'%';};
 mf.addEventListener('input',upd);mf.addEventListener('change',upd);upd();}
})();
