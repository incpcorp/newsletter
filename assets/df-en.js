/* 이 파일은 도구로 만듭니다. 여기서 고치면 다음에 만들 때 없어집니다. 확인값 57d62345e0 */
(()=>{'use strict';
const D=document,R=D.documentElement,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd=no=>'20'+no.slice(0,2)+'.'+no.slice(2,4)+'.'+no.slice(4,6);
const calm=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:981px)');
const SELF=(D.currentScript&&D.currentScript.src)||'',ROOT=R.dataset.root!==undefined?R.dataset.root:SELF.replace(/assets\/df\.js.*$/,'');
R.classList.add('js');

(function(){
 const bar=$('.dif-bar'),F=window.DF_FRAME;if(!bar||!F)return;
 if(getComputedStyle(R).getPropertyValue('--df').trim()!=='2'){const l=D.createElement('link');l.rel='stylesheet';l.href=ROOT+'assets/site.css?v='+F.v;D.head.append(l)}
 const put=(el,h)=>{const t=D.createElement('template');t.innerHTML=h.split('{R}').join(ROOT);el.replaceWith(t.content)};
 put(bar,F.hd);const ft=$('footer.site'),m=$('main'),hp=$('header.phero');if(ft)put(ft,F.ft);
 if(m&&hp&&hp.nextElementSibling===m){const a=D.createElement('main'),p=D.createElement('div'),w=D.createElement('div');
  a.id='main';a.tabIndex=-1;p.className=hp.className;p.append(...hp.childNodes);w.className='wrap pbody';w.append(...m.childNodes);hp.replaceWith(a);m.remove();a.append(p,w);
  if(!$('h2',w))$$('h3',w).forEach(h=>h.setAttribute('aria-level','2'));
  const ps=$('.ud-post',w);if(ps){const g=D.createElement('div'),s=D.createElement('aside'),src=$('.ud-src',ps);g.className='ud-g';s.className='ud-side';s.setAttribute('aria-label','Source documents and neighbouring posts');
   const rest=[];for(let e=ps.nextElementSibling;e;e=e.nextElementSibling)rest.push(e);ps.before(g);g.append(ps,s);if(src)s.append(src);s.append(...rest)}}
 else if(m){m.id=m.id||'main';m.tabIndex=-1}
 const ph=$('.phero .kick');if(ph){const p=D.createElement('p');p.className='crumb';p.innerHTML=`<a href="${esc(ROOT||'./')}">DI Forum</a> / `+(/^No\./.test(ph.textContent.split('·').pop().trim())?`<a href="${esc(ROOT)}update/">DI updates</a> / ${esc(ph.textContent.split('·').pop().trim())}`:'DI updates');ph.before(p)}
})();

function extMark(root){$$('a.ext:not([data-e]),a[target=_blank]:not([data-e])',root).forEach(a=>{a.dataset.e='1';if(/→\s*$/.test(a.textContent))a.classList.add('noar');a.insertAdjacentHTML('beforeend','<span class="sr"> (opens in a new tab)</span>')})}

const gnav=$('#gnav'),mbtn=$('#mbtn');
if(gnav&&mbtn){
 const menu=(o,back)=>{gnav.classList.toggle('open',o);mbtn.setAttribute('aria-expanded',String(o));if(back)mbtn.focus()};
 mbtn.onclick=()=>menu(!gnav.classList.contains('open'));
 gnav.addEventListener('click',()=>menu(false));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&gnav.classList.contains('open')){e.preventDefault();menu(false,true)}});
 addEventListener('click',e=>{if(gnav.classList.contains('open')&&!e.target.closest('#gnav,#mbtn'))menu(false)})}

(function(){const b=D.createElement('button');b.className='top';b.type='button';b.textContent='Top';b.setAttribute('aria-label','Back to top');D.body.append(b);
 const f=()=>b.classList.toggle('on',scrollY>900);addEventListener('scroll',f,{passive:true});f();
 b.onclick=()=>{const h=$('#main h1')||$('h1')||$('#main');scrollTo(0,0);if(h){if(!h.hasAttribute('tabindex'))h.tabIndex=-1;h.focus({preventScroll:true})}}})();

function tocFit(){$$('.toc details').forEach(d=>{d.open=wide.matches;$('summary',d).tabIndex=wide.matches?-1:0})}
wide.addEventListener('change',()=>{const l=$$('.toc details');if(wide.matches)l.forEach(d=>d.dataset.n=d.open?'1':'');tocFit();if(!wide.matches)l.forEach(d=>{d.open=d.dataset.n==='1'})});
D.addEventListener('click',e=>{const a=e.target.closest('.toc a');if(a&&!wide.matches)a.closest('details').open=false;
 if(wide.matches&&e.target.closest('.toc summary'))e.preventDefault()});

(s=>{if(!s)return;const f=()=>{const h=$('.hd');s.classList.toggle('st',(s.offsetHeight+48)*(s.currentCSSZoom||1)+(h?h.offsetHeight:0)<=innerHeight)};
 f();addEventListener('resize',f);if(window.ResizeObserver)new ResizeObserver(f).observe(s)})($('.side,.ud-side'));

function swFit(){$$('.tw').forEach(w=>{if(!w.clientWidth)return;const o=w.scrollWidth>w.clientWidth+1,p=w.previousElementSibling;if(p&&p.classList.contains('swipe'))p.hidden=!o;if(o)w.tabIndex=0;else w.removeAttribute('tabindex')})}
addEventListener('resize',swFit);D.addEventListener('toggle',swFit,true);

const inRow=a=>{const u=a&&a.closest('ul');if(!u||u.scrollWidth<=u.clientWidth+1)return;const r=a.getBoundingClientRect(),q=u.getBoundingClientRect();if(r.left<q.left+20||r.right>q.right-20)u.scrollLeft+=r.left-q.left-(u.clientWidth-r.width)/2};
inRow($('.ktabs [aria-current]'));

const SP=[];let spHold=null,spTick=0,spT=0,spW=innerWidth;
const spSet=()=>{clearTimeout(spT);spT=setTimeout(()=>{if(spHold)spHold[1]=scrollY},180)};
const hashEl=h=>{let i=(h||'').slice(1);try{i=decodeURIComponent(i)}catch(e){}return i?D.getElementById(i):null};
function spyAt(){const y=scrollY;if(spHold&&spHold[1]!==null&&Math.abs(spHold[1]-y)>4)spHold=null;const end=y>0&&y+innerHeight>=R.scrollHeight-2;
 SP.forEach(l=>{const v=l.map(([a,t],i)=>[i,t.getClientRects().length&&getComputedStyle(a.parentNode).display!=='none'?t.getBoundingClientRect().top:null]).filter(x=>x[1]!==null);if(!v.length)return;
  const up=v.filter(x=>x[1]<=innerHeight*(end?1:.35)),h=spHold?(v.find(x=>l[x[0]][1]===spHold[0])||[-1])[0]:-1,k=h>=0?h:up.length?up[up.length-1][0]:-1;
  l.forEach(([a],i)=>{if(i!==k)a.removeAttribute('aria-current');else if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');inRow(a)}})})}
function spy(sel){const l=$$(sel).map(a=>[a,hashEl(a.hash)]).filter(x=>x[1]);if(l.length){SP.push(l);spyAt()}}
addEventListener('scroll',()=>{if(spHold&&spHold[1]===null)spSet();if(!spTick)spTick=requestAnimationFrame(()=>{spTick=0;spyAt()})},{passive:true});
addEventListener('resize',()=>{if(innerWidth!==spW){spW=innerWidth;spHold=null}spyAt()});
const OPEN=[];
function toHash(jump){const t=hashEl(location.hash);if(!t)return;let did=false;for(let d=t.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))if(!d.open){d.open=true;did=true}
 OPEN.forEach(f=>{if(f(t))did=true});if(did||jump)t.scrollIntoView();spHold=[t,null];spSet();spyAt()}
addEventListener('hashchange',()=>toHash(false));
const kept=k=>{try{return((history.state||{}).df||{})[k]}catch(e){}},keep=(k,v)=>{try{const s=history.state||{};history.replaceState({...s,df:{...s.df,[k]:v}},'')}catch(e){}};
const press=(sel,attr,val)=>$$(sel).forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(attr)===val)));

const nz=t=>String(t).toLowerCase().replace(/[\s\u2060\u200b\ufeff·,.「」()\-—:?!'"…/]/g,'');
const GR=[['audittrail'],['rawdata'],['dataintegrity'],['csv','systemvalidation'],['csa','softwareassurance'],['ai','artificialintelligence'],['oos','outofspecification'],['di','dataintegrity'],['computeris','computeriz'],['organis','organiz'],['authoris','authoriz'],['randomis','randomiz'],['sterilis','steriliz'],['specialis','specializ'],['harmonis','harmoniz'],['digitis','digitiz'],['centre','center'],['labell','label'],['programme','program'],['whitepaper','policy']];
const NOTE={};
const SPL={audittrail:['audit','trail'],rawdata:['raw','data'],dataintegrity:['data','integrity'],whitepaper:['white','paper'],systemvalidation:['system','validation'],softwareassurance:['software','assurance'],artificialintelligence:['artificial','intelligence']};
const shortT=t=>/^[a-z]{1,2}$/.test(t);
let W2=null;const VOC=[],vocab=l=>{VOC.push(l);W2=null};
const word2=t=>{if(!W2){W2=new Set();VOC.forEach(l=>l.forEach(x=>(x.match(/[a-z]+/g)||[]).forEach(w=>w.length<3&&W2.add(w))))}return W2.has(t)};
const PRE=/^(annex|part|chapter|vol|special|gamp|pi|trs|cfr|ich|q)$/,numT=t=>/^\d{1,3}$/.test(t),preT=t=>{const m=t.match(/^([a-z]+)(\d{1,3})$/);return m&&PRE.test(m[1])?m:null};
const hasT=(low,nzd,t)=>numT(t)?new RegExp('(^|[^\\d.:])0*'+Number(t)+'(?![\\d:]|\\.\\d)').test(low):preT(t)?new RegExp('(^|[^a-z])'+preT(t)[1]+'[\\s.\\-]*0*'+Number(preT(t)[2])+'(?!\\d)').test(low):shortT(t)?new RegExp('(^|[^a-z])'+t+(word2(t)?'(?![a-z])':'')).test(low):nzd.includes(t);
function mkQ(raw){const toks=String(raw).split(/\s+/).filter(Boolean).map(nz).filter(Boolean),units=[];let note='';
 for(let i=0;i<toks.length;i++){let t=toks[i];
  if(i<toks.length-1&&(GR.some(g=>g.includes(t+toks[i+1]))||(PRE.test(t)&&numT(toks[i+1])))){t+=toks[i+1];i++}
  
  const alts=[t];GR.forEach(g=>g.forEach(m=>{if(shortT(m)?t===m:t.includes(m))g.forEach(o=>{if(o!==m)alts.push(t===m?o:t.replace(m,o))})}));
  Object.keys(NOTE).forEach(k=>{if(t.includes(k))note=NOTE[k]});
  const al=[...new Set(alts)],sp=al.filter(a=>SPL[a]).map(a=>SPL[a]);
  units.push({alts:al,sp})}
 return {units,note}}
const unitHit=(u,low,nzd)=>u.alts.some(t=>hasT(low,nzd,t))||u.sp.some(ws=>ws.every(t=>hasT(low,nzd,t)));

function readUp(doc){const tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'',seen=new Set();
 return [...doc.querySelectorAll('a.ud-feat,a.ud-row')].map(a=>{const no=(a.getAttribute('href')||'').replace(/^.*\//,'').replace(/\.html.*$/,''),f=a.classList.contains('ud-feat');
  const m=tx(f?a.querySelector('.ud-by'):a.querySelector('.m')).replace(/\s*Read\s*→\s*$/,'').replace(/^No\.[\w-]+\s*·?\s*/,'').replace(/^AI draft [\w.-]+ ·/,'AI draft ·');
  return {no,cat:a.dataset.cat||tx(a.querySelector('.ud-cat')),t:tx(a.querySelector('.t')),s:tx(f?a.querySelector('.t~p'):a.querySelector('.s')),m,feat:f}}).filter(u=>/^\d{6}(-\d+)?$/.test(u.no)&&u.t&&!seen.has(u.no)&&seen.add(u.no))}
const upRow=(u,b)=>`<li><a href="${esc(b+u.no)}.html"><span class="dt">${ymd(u.no)}</span><span class="ct">${esc(u.cat)}</span><span><span class="ti">${esc(u.t)}</span><span class="sm">${esc(u.s)}</span>${u.m?`<span class="by">${esc(u.m)}</span>`:''}</span></a></li>`;

const MO={on:!calm.matches,fig:[]};let raf=0,last=0;
const tick=ts=>{raf=0;if(!MO.on)return;const dt=last?Math.min(ts-last,50)/1000:0;last=ts;let any=false;MO.fig.forEach(f=>{if(f.vis){any=true;f.draw(dt)}});if(any)raf=requestAnimationFrame(tick);else last=0};
const kick=()=>{if(!raf&&MO.on&&MO.fig.some(f=>f.vis)){last=0;raf=requestAnimationFrame(tick)}};
const setMo=on=>{MO.on=on;R.classList.toggle('still',!on);R.classList.toggle('mv',on);$$('.mo').forEach(b=>b.textContent=on?'Pause motion':'Play motion');kick()};
calm.addEventListener('change',e=>setMo(!e.matches));

const hero=$('.hero');
if(hero){
 const dn=$('.dots'),dl=$$('.dots a'),da=$$('main>section,.ft');let dt=0;
 const dotTint=()=>{dt=0;if(!dl.length||!dl[0].getClientRects().length)return;const q=da.map(e=>[e.getBoundingClientRect(),e.classList.contains('ink')]);
  dl.map(a=>{const r=a.getBoundingClientRect();return r.top+r.height/2}).forEach((y,i)=>{const u=q.find(([r])=>r.top<=y&&r.bottom>y);dl[i].classList.toggle('l',!!u&&u[1])})};
 const dotQ=()=>{if(!dt)dt=requestAnimationFrame(dotTint)};
 if(dn){dn.classList.add('rdy');dn.onmousedown=e=>e.preventDefault();new ResizeObserver(()=>{dotQ();spyAt()}).observe($('main'))}
 spy('.dots a');addEventListener('scroll',dotQ,{passive:true});addEventListener('resize',dotQ);D.addEventListener('toggle',dotQ,true);dotTint();
 const net=$('#net'),cx=net.getContext('2d'),rn=Math.random,C3=[[185,172,239],[138,182,243],[87,210,199]];let NW=0,NH=0,NL=0,ND=[],NP=[];
 const hue=x=>{const t=Math.min(1,Math.max(0,x/NW))*2,i=t<1?0:1;return C3[i].map((v,k)=>Math.round(v+(C3[i+1][k]-v)*(t-i))).join(',')};
 const netSize=()=>{NW=net.clientWidth;NH=net.clientHeight;NP=[];if(!NW||!NH)return;const d=Math.min((devicePixelRatio||1)*(net.currentCSSZoom||1),2);net.width=NW*d;net.height=NH*d;cx.setTransform(d,0,0,d,0,0);NL=Math.min(140,Math.max(90,NW/10));
  const R=e=>e.getBoundingClientRect(),n=R(net),k=R($('.kick',hero)),q=NH/n.height,up=(k.top-n.top)*q-12,tight=up<60,T=tight?40:up,X=tight?(k.right-n.left)*q+24:-20;
  const at=wide.matches?[X,12,NW+20,T].map(Math.round):null;net.dataset.at=at||'';
  ND=Array.from({length:Math.round(Math.min(72,wide.matches?Math.max(tight?18:30,Math.sqrt(NW*T)/11):Math.max(28,NW/26)))},(_,i)=>{const low=wide.matches||i%4<3,b=at?[at[0],at[2],at[1],at[3]]:low?[-20,NW+20,NH-126,NH-8]:[-20,NW+20,NH-400,NH-8];
   return {b,x:b[0]+rn()*(b[1]-b[0]),y:b[2]+rn()*(b[3]-b[2]),vx:(rn()-.5)*28,vy:(rn()-.5)*(low?12:24),r:rn()*1.8+1.2,h:rn()<.16}})};
 const netDraw=dt=>{if(!NW)return;cx.clearRect(0,0,NW,NH);const E=[];
  for(const p of ND){const b=p.b;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<b[0])p.x=b[1];if(p.x>b[1])p.x=b[0];if((p.y<b[2]&&p.vy<0)||(p.y>b[3]&&p.vy>0))p.vy=-p.vy;p.y=Math.min(b[3],Math.max(b[2],p.y));p.c=hue(p.x)}
  for(let i=0;i<ND.length;i++)for(let j=i+1;j<ND.length;j++){const a=ND[i],b=ND[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<NL){if(d<NL*.75)E.push([a,b]);cx.strokeStyle='rgba('+a.c+','+(.42*(1-d/NL)).toFixed(3)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  for(const p of ND){if(p.h){cx.beginPath();for(let k=0;k<6;k++){const g=Math.PI/3*k+Math.PI/6;cx.lineTo(p.x+7*Math.cos(g),p.y+7*Math.sin(g))}cx.closePath();cx.strokeStyle='rgba('+p.c+',.6)';cx.lineWidth=1.2;cx.stroke()}
   cx.fillStyle='rgba('+p.c+',.9)';cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
  if(dt&&E.length&&NP.length<14&&rn()<dt*7){const e=E[Math.floor(rn()*E.length)],f=e[0].x<e[1].x;NP.push({a:e[f?0:1],b:e[f?1:0],t:0})}
  NP=NP.filter(q=>(q.t+=dt*.8)<=1&&Math.hypot(q.a.x-q.b.x,q.a.y-q.b.y)<NL);
  for(const q of NP){const x=q.a.x+(q.b.x-q.a.x)*q.t,y=q.a.y+(q.b.y-q.a.y)*q.t,c=hue(x),g=cx.createRadialGradient(x,y,0,x,y,9);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba('+c+',.7)');g.addColorStop(1,'rgba('+c+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,9,0,7);cx.fill()}};
 const nf={vis:false,draw:netDraw};MO.fig.push(nf);
 const hk=$('.kick',hero);let seat='';
 const netFit=()=>{const a=net.getBoundingClientRect(),b=hk.getBoundingClientRect(),v=[net.clientWidth,net.clientHeight,Math.round(b.top-a.top),Math.round(b.right-a.left)].join();if(v!==seat){seat=v;netSize();netDraw(0)}};
 if(window.ResizeObserver){const o=new ResizeObserver(netFit);[net,hk,$('h1',hero),$('.hx',hero),$('.latest',hero)].forEach(e=>e&&o.observe(e))}else{netFit();addEventListener('resize',netFit)}
 if(window.IntersectionObserver)new IntersectionObserver(es=>{nf.vis=es[es.length-1].isIntersecting;hero.classList.toggle('off',!nf.vis);kick()}).observe(hero);
 $$('.mo').forEach(b=>b.onclick=()=>{setMo(!MO.on);$('#mosay').textContent=MO.on?'Motion is on.':'Motion is paused.'});

 const il=$('.il'),li=$$('li',il),isReg=x=>!!$('.issue.reg',x);let ilF='all',ilN=6;
 const drawIssues=at=>{const l=li.filter(x=>ilF==='all'||(ilF==='reg')===isReg(x));li.forEach(x=>{const i=l.indexOf(x);x.hidden=i<0||i>=ilN});delete il.dataset.fold;
  const rest=l.length-ilN,b=$('#ilmore');b.hidden=rest<=0;b.textContent=`Show ${rest} earlier issue${rest===1?'':'s'}`;
  $('#ilcnt').textContent=`Showing ${Math.min(ilN,l.length)} of ${l.length} issue${l.length===1?'':'s'}.`;
  if(at!=null&&l[at])$('a',l[at]).focus()};
 $('#ilchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;ilF=b.dataset.f;ilN=6;press('#ilchips button','data-f',ilF);drawIssues();keep('il',[ilF,ilN])};
 $('#ilmore').onclick=()=>{const at=ilN;ilN=999;drawIssues(at);keep('il',[ilF,ilN])};
 if(kept('il')){[ilF,ilN]=kept('il');press('#ilchips button','data-f',ilF)}
 drawIssues();

 const byOld={};$$('#hup a').forEach(x=>{byOld[x.getAttribute('href').replace(/^.*\/|\.html$/g,'')]=($('.by',x)||{}).textContent||''});
 const upBy=u=>u.no in byOld?byOld[u.no]:u.ai?'AI draft':'';
 Promise.reject().then(j=>{const l=(Array.isArray(j)?j:j.items||[]).filter(u=>u&&/^\d{6}(-\d+)?$/.test(u.no)&&u.title).slice(0,5);
  if(l.length)$('#hup').innerHTML=l.map(u=>upRow({no:u.no,cat:u.category||'',t:u.title,s:u.summary||'',m:upBy(u)},'update/')).join('')}).catch(()=>{});
}

(function(){
 const so=$('#sopen');if(!so||typeof HTMLDialogElement!=='function'){if(so)so.hidden=true;return}
 const KINDS=['Newsletter','Knowledge','DI updates','Videos','Forum and library','Homepage'],sd=D.createElement('dialog');
 sd.className='sd';sd.setAttribute('aria-label','Site search');
 sd.innerHTML=`<form method="dialog" role="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="sq" type="search" role="combobox" aria-expanded="false" aria-controls="slist" aria-autocomplete="list" aria-label="Search DI Forum in English" placeholder="e.g. audit trail, Annex 11, inventory" autocomplete="off"><button class="x" type="button" id="sclose">Close</button></form>
 <div class="snote" id="snote" hidden></div><div class="skinds" id="skinds" role="group" aria-label="Where to search" hidden></div>
 <div class="sres" id="sres"><div id="ssug"><h3>Popular searches</h3><div class="sq">${['MFDS','audit trail','Annex 11','Annex 22','inventory','warning letter'].map(w=>`<button type="button">${w}</button>`).join('')}</div></div><div id="slist" role="listbox" aria-label="Search results"></div><p class="none" id="snone" hidden></p>
 <div class="smore" id="smorew" hidden><p id="smoret" hidden>Up to five results are shown in each category. Use the buttons above to see all the results in one category.</p><button type="button" class="btn ln" id="smore" hidden></button></div></div>
 <div class="sr" role="status" id="scount"></div><div class="shint"><span>↑↓ Select</span><span>Enter Open</span><span>Esc Close</span><span id="shint2"></span></div>`;
 D.body.append(sd);
 const sq=$('#sq'),sres=$('#sres'),slist=$('#slist'),skinds=$('#skinds'),IX=[];let LOW=[],HAY=[],cur=-1,opener=null,sk='All',sn=20,st='',J=null,UP=null,busy=false;
 const url=h=>/^https?:/.test(h)?h:ROOT+h;
 const LISTS='<a href="#issues">Newsletter</a>, <a href="#knowledge">Knowledge</a>, <a href="#mfds">Korean regulation</a>, <a href="#video">Videos</a>';
 const get=(u,t)=>fetch(ROOT+u,{cache:'no-cache'}).then(r=>r.ok?r[t]():Promise.reject(r.status));
 function load(){if(busy||J)return;busy=true;if(!J)st='wait';
  const here=Promise.resolve(null);
  Promise.all([J||get('assets/search-en.json','json'),here.catch(()=>null)]).then(([j,u0])=>{const c={},up=u0&&u0.length?u0:null;J=j;UP=up;IX.length=0;busy=false;
   j.items.filter(x=>x[0]==='Newsletter'||x[0]==='Knowledge').forEach(x=>IX.push(x));
   (up||[]).forEach(u=>IX.push(['DI updates',u.t,`${ymd(u.no)} · ${u.cat}`,'update/'+u.no+'.html','',u.s+' '+u.no]));
   j.items.filter(x=>x[0]!=='Newsletter'&&x[0]!=='Knowledge').forEach(x=>IX.push(x));
   IX.forEach(x=>{c[x[0]]=(c[x[0]]||0)+1});
   LOW=IX.map(x=>[x[1].toLowerCase(),(x[1]+' '+x[2]+' '+x[5]).toLowerCase()]);HAY=IX.map(x=>[nz(x[1]),nz(x[1]+x[2]+x[5])]);vocab(LOW.map(x=>x[1]));
   $('#shint2').textContent=`Searches ${c['Newsletter']} English summaries, ${j.videos} lecture${j.videos===1?'':'s'} in English, key terms and forum records`;
   st='ok';if(sq.value.trim())search(true)}).catch(()=>{busy=false;st='bad';if(sd.open)search()})}
 function setList(h){slist.innerHTML=h;sq.setAttribute('aria-expanded',String(!!h));cur=-1;sq.removeAttribute('aria-activedescendant')}
 function search(keep){
  const raw=sq.value.trim(),Q=mkQ(raw),note=$('#snote'),sug=$('#ssug'),none=$('#snone'),mw=$('#smorew');note.hidden=true;
  if(st==='bad'||(Q.units.length&&st!=='ok')){skinds.hidden=true;sug.hidden=true;mw.hidden=true;setList('');none.hidden=false;
   none.innerHTML=st==='bad'?`The search list could not be loaded. Please open this window again in a moment, or look in the lists: ${LISTS}`:'Loading the search list.';$('#scount').textContent=st==='bad'?'The search list could not be loaded.':'';return}
  if(!Q.units.length){skinds.hidden=true;sk='All';sug.hidden=false;none.hidden=true;mw.hidden=true;setList('');$('#scount').textContent='';return}
  sug.hidden=true;
  if(Q.note){note.textContent=Q.note;note.hidden=false}
  const hit=IX.map((x,i)=>{let sc=0;for(const u of Q.units){if(!unitHit(u,LOW[i][1],HAY[i][1]))return null;sc+=unitHit(u,LOW[i][0],HAY[i][0])?2:1}return [sc,i]}).filter(Boolean).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  if(!hit.length){skinds.hidden=true;mw.hidden=true;setList('');none.textContent=`No results for “${raw}”. Please try another word.`;none.hidden=false;$('#scount').textContent='No results';return}
  none.hidden=true;
  const by={};KINDS.forEach(k=>by[k]=hit.filter(x=>IX[x[1]][0]===k));
  if(sk!=='All'&&!by[sk].length)sk='All';
  skinds.hidden=false;
  skinds.innerHTML=[['All',hit.length],...KINDS.filter(k=>by[k].length).map(k=>[k,by[k].length])].map(k=>`<button type="button" data-k="${esc(k[0])}" aria-pressed="${k[0]===sk}">${esc(k[0])} <span class="n">${k[1]}</span></button>`).join('');
  let h='',n=0,rest=0,cut=false;
  KINDS.forEach(kd=>{if(sk!=='All'&&sk!==kd)return;const all=by[kd],g=all.slice(0,sk==='All'?5:sn);if(!g.length)return;
   if(sk==='All'){if(all.length>g.length)cut=true}else rest=all.length-g.length;
   h+=`<div class="sgrp" role="group" aria-label="${esc(kd)}, ${all.length}"><div class="sgh" aria-hidden="true">${esc(kd)}<span class="n">${all.length>g.length?g.length+' of ':''}${all.length}</span></div>`;
   g.forEach(x=>{const it=IX[x[1]],ext=it[4];h+=`<a role="option" id="so${n++}" aria-selected="false" href="${esc(url(it[3]))}"${ext?' target="_blank" rel="noopener"':''}><span class="rt">${esc(it[1])}</span><span class="rd">${esc(it[2]+(it[6]?' · '+it[6]:''))}</span><span class="rs">${ext?esc(ext)+' ↗<span class="sr"> (opens in a new tab)</span>':'DI Forum'}</span></a>`});
   h+='</div>'});
  setList(h);if(!keep)sres.scrollTop=0;
  const mb=$('#smore');mw.hidden=!(cut||rest>0);$('#smoret').hidden=!cut;mb.hidden=rest<=0;if(rest>0)mb.textContent=`Show ${Math.min(20,rest)} more`;
  $('#scount').textContent=`${hit.length} result${hit.length===1?'':'s'}, ${n} shown`}
 $$('#ssug button').forEach(b=>b.onclick=()=>{sq.value=b.textContent;sn=20;search();sq.focus()});
 skinds.onclick=e=>{const b=e.target.closest('button');if(!b)return;sk=b.dataset.k;sn=20;search();sq.focus()};
 $('#smore').onclick=()=>{const at=sn;sn+=20;search(true);sq.focus();cur=at-1;move(1)};
 function move(dv){const os=$$('#slist [role=option]');if(!os.length)return;cur=cur<0?(dv<0?os.length-1:0):(cur+dv+os.length)%os.length;os.forEach((o,i)=>o.setAttribute('aria-selected',String(i===cur)));os[cur].scrollIntoView({block:'nearest'});sq.setAttribute('aria-activedescendant',os[cur].id)}
 function openS(){if(sd.open)return;load();opener=D.activeElement;sq.value='';sk='All';sn=20;search();sd.showModal();sq.focus()}
 so.onclick=openS;$$('[data-search]').forEach(b=>b.onclick=openS);$('#sclose').onclick=()=>sd.close();
 $('form',sd).addEventListener('submit',e=>e.preventDefault());
 sd.addEventListener('close',()=>{opener&&opener.focus&&opener.focus()});
 sd.addEventListener('click',e=>{if(e.target===sd)sd.close()});
 sq.addEventListener('input',()=>{sn=20;search()});
 sq.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229)return;
  if(e.key==='ArrowDown'){e.preventDefault();move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}else if(e.key==='Enter'){e.preventDefault();const os=$$('#slist [role=option]');(os[cur]||os[0])&&(os[cur]||os[0]).click()}else if(e.key==='Escape'){e.preventDefault();sd.close()}});
 sres.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!a.target){opener=null;sd.close()}});
 addEventListener('keydown',e=>{const tg=e.target,typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable;
  if((e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openS()}});
})();

if(location.hash){let own=!!(performance.navigation&&performance.navigation.type);
 ['wheel','touchstart','pointerdown','keydown','click'].forEach(k=>addEventListener(k,()=>{own=true;R.style.scrollBehavior=''},{once:true,passive:true,capture:true}));
 if(D.fonts&&D.fonts.addEventListener)D.fonts.addEventListener('loadingdone',()=>{if(!own){R.style.scrollBehavior='auto';toHash(true)}},{once:true})}

setMo(MO.on);extMark();tocFit();$$('.toc').forEach(t=>t.classList.add('rdy'));swFit();
['.inpage a','.toc a'].forEach(spy);
if(location.hash==='#subscribe'&&!hashEl('#subscribe'))location.replace((ROOT||'./')+'#subscribe');
else if(location.hash)toHash(false);
})();
