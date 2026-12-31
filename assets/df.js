/* 이 파일은 도구로 만듭니다. 여기서 고치면 다음에 만들 때 없어집니다. 확인값 f7c30f7dd8 */
(()=>{'use strict';
const D=document,R=D.documentElement,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd=no=>'20'+no.slice(0,2)+'.'+no.slice(2,4)+'.'+no.slice(4,6);
const calm=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:981px)');
/* 사이트 첫 폴더. 새 화면에는 <html data-root>에 적혀 있고, 관리 시스템이 만드는 DI 동향 화면에는 없어 이 파일의 주소에서 구한다 */
const SELF=(D.currentScript&&D.currentScript.src)||'',ROOT=R.dataset.root!==undefined?R.dataset.root:SELF.replace(/assets\/df\.js.*$/,'');
R.classList.add('js');

/* DI 동향 화면은 구글 Apps Script가 예전 틀로 만든다. 머리글과 바닥글을 새 것으로 바꾼다 */
(function(){
 const bar=$('.dif-bar'),F=window.DF_FRAME;if(!bar||!F)return;
 /* 브라우저에 예전 스타일이 남아 있으면 새 것을 받아 온다 */
 if(getComputedStyle(R).getPropertyValue('--df').trim()!=='2'){const l=D.createElement('link');l.rel='stylesheet';l.href=ROOT+'assets/site.css?v='+F.v;D.head.append(l)}
 const put=(el,h)=>{const t=D.createElement('template');t.innerHTML=h.split('{R}').join(ROOT);el.replaceWith(t.content)};
 put(bar,F.hd);const ft=$('footer.site'),m=$('main'),hp=$('header.phero');if(ft)put(ft,F.ft);
 /* 큰 제목이 든 화면 머리(header.phero)까지 본문 자리(main)에 넣는다. 「본문으로 건너뛰기」를 누르면 제목부터 읽힌다 */
 if(m&&hp&&hp.nextElementSibling===m){const a=D.createElement('main'),p=D.createElement('div'),w=D.createElement('div');
  a.id='main';a.tabIndex=-1;p.className=hp.className;p.append(...hp.childNodes);w.className='wrap pbody';w.append(...m.childNodes);hp.replaceWith(a);m.remove();a.append(p,w);
  /* 동향 글의 소제목은 h3로만 적혀 있다. 큰 제목 바로 아래 단계로 읽히게 한다 */
  if(!$('h2',w))$$('h3',w).forEach(h=>h.setAttribute('aria-level','2'));
  /* 글 옆에 세울 것(근거 문서, 이웃 글)을 한 칸으로 묶는다. 넓은 화면에서는 본문 오른쪽, 좁은 화면에서는 본문 아래에 온다 */
  const ps=$('.ud-post',w);if(ps){const g=D.createElement('div'),s=D.createElement('aside'),src=$('.ud-src',ps);g.className='ud-g';s.className='ud-side';s.setAttribute('aria-label','근거 문서와 이웃 글');
   const rest=[];for(let e=ps.nextElementSibling;e;e=e.nextElementSibling)rest.push(e);ps.before(g);g.append(ps,s);if(src)s.append(src);s.append(...rest)}}
 else if(m){m.id=m.id||'main';m.tabIndex=-1}
 const ph=$('.phero .kick');if(ph){const p=D.createElement('p');p.className='crumb';p.innerHTML=`<a href="${esc(ROOT||'./')}">DI Forum</a> / `+(/^No\./.test(ph.textContent.split('·').pop().trim())?`<a href="${esc(ROOT)}update/">DI 동향</a> / ${esc(ph.textContent.split('·').pop().trim())}`:'DI 동향');ph.before(p)}
})();

/* 새 창으로 열리는 링크를 낭독기에도 알린다 */
function extMark(root){$$('a.ext:not([data-e]),a[target=_blank]:not([data-e])',root).forEach(a=>{a.dataset.e='1';if(/→\s*$/.test(a.textContent))a.classList.add('noar');a.insertAdjacentHTML('beforeend','<span class="sr">(새 창)</span>')})}

/* 메뉴(좁은 화면) */
const gnav=$('#gnav'),mbtn=$('#mbtn');
if(gnav&&mbtn){
 const menu=(o,back)=>{gnav.classList.toggle('open',o);mbtn.setAttribute('aria-expanded',String(o));if(back)mbtn.focus()};
 mbtn.onclick=()=>menu(!gnav.classList.contains('open'));
 gnav.addEventListener('click',()=>menu(false));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&gnav.classList.contains('open')){e.preventDefault();menu(false,true)}});
 addEventListener('click',e=>{if(gnav.classList.contains('open')&&!e.target.closest('#gnav,#mbtn'))menu(false)})}

/* 맨 위로 */
(function(){const b=D.createElement('button');b.className='top';b.type='button';b.textContent='맨 위로';D.body.append(b);
 const f=()=>b.classList.toggle('on',scrollY>900);addEventListener('scroll',f,{passive:true});f();
 b.onclick=()=>{const h=$('#main h1')||$('h1')||$('#main');scrollTo(0,0);if(h){if(!h.hasAttribute('tabindex'))h.tabIndex=-1;h.focus({preventScroll:true})}}})();

/* 차례는 넓은 화면에서 늘 펴 두고, 좁은 화면에서는 접어 둔다. 넓은 화면으로 갔다가 돌아오면 펴 두었던 것은 편 채로 둔다 */
function tocFit(){$$('.toc details').forEach(d=>{d.open=wide.matches;$('summary',d).tabIndex=wide.matches?-1:0})}
wide.addEventListener('change',()=>{const l=$$('.toc details');if(wide.matches)l.forEach(d=>d.dataset.n=d.open?'1':'');tocFit();if(!wide.matches)l.forEach(d=>{d.open=d.dataset.n==='1'})});
D.addEventListener('click',e=>{const a=e.target.closest('.toc a');if(a&&!wide.matches)a.closest('details').open=false;
 if(wide.matches&&e.target.closest('.toc summary'))e.preventDefault()});

/* 글 옆 상자는 머리글 아래에 다 들어올 때만 화면에 붙어 다닌다(.st). 화면보다 길면 글 첫머리에 그대로 두어, 위쪽 링크가 머리글 뒤로 숨지 않게 한다(df.css의 .side, old.css의 .ud-side) */
(s=>{if(!s)return;const f=()=>{const h=$('.hd');s.classList.toggle('st',(s.offsetHeight+48)*(s.currentCSSZoom||1)+(h?h.offsetHeight:0)<=innerHeight)};
 f();addEventListener('resize',f);if(window.ResizeObserver)new ResizeObserver(f).observe(s)})($('.side,.ud-side'));

/* 표가 칸보다 넓을 때만 「옆으로 밀어」 안내를 보인다 */
function swFit(){$$('.tw').forEach(w=>{if(!w.clientWidth)return;const o=w.scrollWidth>w.clientWidth+1,p=w.previousElementSibling;if(p&&p.classList.contains('swipe'))p.hidden=!o;if(o)w.tabIndex=0;else w.removeAttribute('tabindex')})}
addEventListener('resize',swFit);D.addEventListener('toggle',swFit,true);

/* 옆으로 미는 줄(글 고르기, 차례)이 화면보다 길면 지금 자리의 이름이 보이게 민다. 화면은 위아래로 움직이지 않는다 */
const inRow=a=>{const u=a&&a.closest('ul');if(!u||u.scrollWidth<=u.clientWidth+1)return;const r=a.getBoundingClientRect(),q=u.getBoundingClientRect();if(r.left<q.left+20||r.right>q.right-20)u.scrollLeft+=r.left-q.left-(u.clientWidth-r.width)/2};
inRow($('.ktabs [aria-current]'));

/* 지금 읽는 곳: 화면 위에서 3분의 1 지점을 지난 마지막 제목. 링크로 옮겨 온 자리는 다시 스크롤할 때까지 그 링크를 가리킨다 */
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
/* 접어 둔 것(영상 묶음, 접은 표) 안의 자리로 바로 오면 먼저 편다 */
const OPEN=[];
function toHash(jump){const t=hashEl(location.hash);if(!t)return;let did=false;for(let d=t.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))if(!d.open){d.open=true;did=true}
 OPEN.forEach(f=>{if(f(t))did=true});if(did||jump)t.scrollIntoView();spHold=[t,null];spSet();spyAt()}
addEventListener('hashchange',()=>toHash(false));
/* 목록에서 고른 것을 그 방문 기록에 적어 두었다가, 글을 읽고 뒤로 돌아오면 그대로 보인다(뒤로 가기 때 화면을 새로 여는 브라우저용) */
const kept=k=>{try{return((history.state||{}).df||{})[k]}catch(e){}},keep=(k,v)=>{try{const s=history.state||{};history.replaceState({...s,df:{...s.df,[k]:v}},'')}catch(e){}};
const press=(sel,attr,val)=>$$(sel).forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(attr)===val)));

/* 낱말 맞추기: 식약처 표기와 흔히 쓰는 다른 말을 한 묶음으로 본다. 통합 검색과 DI 동향 목록이 함께 쓴다 */
const nz=t=>String(t).toLowerCase().replace(/[\s\u2060\u200b\ufeff·,.「」()\-—:?!'"…/]/g,'');
const GR=[['완전성','무결성'],['점검기록','감사추적','audittrail'],['기초자료','원자료','rawdata'],['데이터완전성','데이터무결성','dataintegrity'],['시험기기','분석장비'],['인공지능','ai'],['정책서','백서','whitepaper']];
const NOTE={'무결성':'「무결성」은 식약처 표기로 「완전성」입니다(데이터 완전성). 두 말로 함께 찾았습니다.','감사추적':'「감사추적」은 식약처 표기로 「점검기록(Audit Trail)」입니다. 두 말로 함께 찾았습니다.','원자료':'「원자료」는 식약처 표기로 「기초 자료(raw data)」입니다. 두 말로 함께 찾았습니다.','분석장비':'「분석장비」는 식약처 표기로 「시험기기」입니다. 두 말로 함께 찾았습니다.'};
/* 두 낱말로 된 말은 띄어 쓴 글도 함께 찾는다. 묶음 전체에 걸어, 묶음 안의 어느 말로 찾아도 결과가 같다 */
const SPL={audittrail:['audit','trail'],rawdata:['raw','data'],dataintegrity:['data','integrity'],whitepaper:['white','paper'],'기초자료':['기초','자료'],'데이터완전성':['데이터','완전성'],'데이터무결성':['데이터','무결성']};
const shortT=t=>/^[a-z]{1,2}$/.test(t);
/* 영문 한두 글자(ai, di, qa)는 낱말의 첫머리에서만 찾는다. 「training」이나 「trail」 속의 ai를 찾지 않게.
   그 두 글자로 된 낱말이 자료에 있으면 그 낱말만 찾는다. 「DI」로 찾을 때 「Digital」이 나오지 않게 */
let W2=null;const VOC=[],vocab=l=>{VOC.push(l);W2=null};
const word2=t=>{if(!W2){W2=new Set();VOC.forEach(l=>l.forEach(x=>(x.match(/[a-z]+/g)||[]).forEach(w=>w.length<3&&W2.add(w))))}return W2.has(t)};
/* 세 자리까지의 숫자. Annex 11, Vol.3처럼 앞말과 붙는 것은 한 구절로 찾고(3과 03은 같다), 나머지는 따로 선 숫자만 찾는다. 날짜와 재생 시간의 숫자에 걸리지 않게 */
const PRE=/^(annex|part|chapter|vol|special|gamp|pi|trs|cfr|ich|q)$/,numT=t=>/^\d{1,3}$/.test(t),preT=t=>{const m=t.match(/^([a-z]+)(\d{1,3})$/);return m&&PRE.test(m[1])?m:null};
const hasT=(low,nzd,t)=>numT(t)?new RegExp('(^|[^\\d.:])0*'+Number(t)+'(?![\\d:]|\\.\\d)').test(low):preT(t)?new RegExp('(^|[^a-z])'+preT(t)[1]+'[\\s.\\-]*0*'+Number(preT(t)[2])+'(?!\\d)').test(low):shortT(t)?new RegExp('(^|[^a-z])'+t+(word2(t)?'(?![a-z])':'')).test(low):nzd.includes(t);
function mkQ(raw){const toks=String(raw).split(/\s+/).filter(Boolean).map(nz).filter(Boolean),units=[];let note='';
 for(let i=0;i<toks.length;i++){let t=toks[i];
  /* 띄어 쓴 말(점검 기록)과 앞말에 붙는 숫자(Annex 11)는 한 낱말로 본다 */
  if(i<toks.length-1&&(GR.some(g=>g.includes(t+toks[i+1]))||(PRE.test(t)&&numT(toks[i+1])))){t+=toks[i+1];i++}
  else if(t==='통산'&&i<toks.length-1&&numT(toks[i+1]))t+='제'+Number(toks[++i])+'호';
  const alts=[t];GR.forEach(g=>g.forEach(m=>{if(shortT(m)?t===m:t.includes(m))g.forEach(o=>{if(o!==m)alts.push(t===m?o:t.replace(m,o))})}));
  Object.keys(NOTE).forEach(k=>{if(t.includes(k))note=NOTE[k]});
  const al=[...new Set(alts)],sp=al.filter(a=>SPL[a]).map(a=>SPL[a]);
  units.push({alts:al,sp})}
 return {units,note}}
const unitHit=(u,low,nzd)=>u.alts.some(t=>hasT(low,nzd,t))||u.sp.some(ws=>ws.every(t=>hasT(low,nzd,t)));

/* DI 동향 목록(update/index.html)을 읽는다. 이 화면이 그 목록이면 화면에서, 아니면 받아 온 문서에서 읽는다.
   줄은 a.ud-row, 맨 위의 오늘 글은 a.ud-feat 하나다. 번호(No.)의 앞 여섯 자리가 날짜다 */
function readUp(doc){const tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'',seen=new Set();
 return [...doc.querySelectorAll('a.ud-feat,a.ud-row')].map(a=>{const no=(a.getAttribute('href')||'').replace(/^.*\//,'').replace(/\.html.*$/,''),f=a.classList.contains('ud-feat');
  const m=tx(f?a.querySelector('.ud-by'):a.querySelector('.m')).replace(/\s*읽기\s*→\s*$/,'').replace(/^No\.[\w-]+\s*·?\s*/,'').replace(/^AI 초안 [\w.-]+ ·/,'AI 초안 ·');   /* 오늘의 글에만 붙는 작성 AI의 이름은 목록에서 뺀다 */
  return {no,cat:a.dataset.cat||tx(a.querySelector('.ud-cat')),t:tx(a.querySelector('.t')),s:tx(f?a.querySelector('.t~p'):a.querySelector('.s')),m,feat:f}}).filter(u=>/^\d{6}(-\d+)?$/.test(u.no)&&u.t&&!seen.has(u.no)&&seen.add(u.no))}
const upRow=(u,b)=>`<li><a href="${esc(b+u.no)}.html"><span class="dt">${ymd(u.no)}</span><span class="ct">${esc(u.cat)}</span><span><span class="ti">${esc(u.t)}</span><span class="sm">${esc(u.s)}</span>${u.m?`<span class="by">${esc(u.m)}</span>`:''}</span></a></li>`;

/* 움직임: 기기에서 「움직임 줄이기」를 켰으면 멈춘 채로 시작하고, 보는 도중에 설정을 바꾸면 그 설정을 따른다 */
const MO={on:!calm.matches,fig:[]};let raf=0,last=0;
const tick=ts=>{raf=0;if(!MO.on)return;const dt=last?Math.min(ts-last,50)/1000:0;last=ts;let any=false;MO.fig.forEach(f=>{if(f.vis){any=true;f.draw(dt)}});if(any)raf=requestAnimationFrame(tick);else last=0};
const kick=()=>{if(!raf&&MO.on&&MO.fig.some(f=>f.vis)){last=0;raf=requestAnimationFrame(tick)}};
const setMo=on=>{MO.on=on;R.classList.toggle('still',!on);R.classList.toggle('mv',on);$$('.mo').forEach(b=>b.textContent=on?'움직임 멈추기':'움직임 켜기');kick()};
calm.addEventListener('change',e=>setMo(!e.matches));

/* 첫 화면 */
const hero=$('.hero');
if(hero){
 /* 오른쪽의 이동 점: 어두운 구역 위에 있는 점은 흰색으로 바꾼다. 색을 정한 뒤에 보이고(rdy), 목록을 펼쳐 구역의 높이가 바뀌어도 다시 정한다. 지금 자리는 위쪽 차례와 함께 10_core.js의 spy가 적는다 */
 const dn=$('.dots'),dl=$$('.dots a'),da=$$('main>section,.ft');let dt=0;
 const dotTint=()=>{dt=0;if(!dl.length||!dl[0].getClientRects().length)return;const q=da.map(e=>[e.getBoundingClientRect(),e.classList.contains('ink')]);
  dl.map(a=>{const r=a.getBoundingClientRect();return r.top+r.height/2}).forEach((y,i)=>{const u=q.find(([r])=>r.top<=y&&r.bottom>y);dl[i].classList.toggle('l',!!u&&u[1])})};
 const dotQ=()=>{if(!dt)dt=requestAnimationFrame(dotTint)};
 if(dn){dn.classList.add('rdy');dn.onmousedown=e=>e.preventDefault();new ResizeObserver(()=>{dotQ();spyAt()}).observe($('main'))}
 spy('.dots a');addEventListener('scroll',dotQ,{passive:true});addEventListener('resize',dotQ);D.addEventListener('toggle',dotQ,true);dotTint();
 /* 점과 선: 글 뒤가 아니라 넓은 화면에서는 제목 위의 빈자리에(창이 낮아 자리가 없으면 머리말 오른쪽에), 좁은 화면에서는 아래쪽에 모은다. 색은 왼쪽에서 오른쪽으로 세 색이 이어지게 한다. 선을 따라 도는 점이 데이터다 */
 const net=$('#net'),cx=net.getContext('2d'),rn=Math.random,C3=[[185,172,239],[138,182,243],[87,210,199]];let NW=0,NH=0,NL=0,ND=[],NP=[];
 const hue=x=>{const t=Math.min(1,Math.max(0,x/NW))*2,i=t<1?0:1;return C3[i].map((v,k)=>Math.round(v+(C3[i+1][k]-v)*(t-i))).join(',')};
 const netSize=()=>{NW=net.clientWidth;NH=net.clientHeight;NP=[];if(!NW||!NH)return;const d=Math.min((devicePixelRatio||1)*(net.currentCSSZoom||1),2);net.width=NW*d;net.height=NH*d;cx.setTransform(d,0,0,d,0,0);NL=Math.min(140,Math.max(90,NW/10));
  const R=e=>e.getBoundingClientRect(),n=R(net),k=R($('.kick',hero)),q=NH/n.height,up=(k.top-n.top)*q-12,tight=up<60,T=tight?40:up,X=tight?(k.right-n.left)*q+24:-20;
  /* 점이 다니는 자리. check.py가 이 자리를 흰색으로 칠해 글자가 가려지지 않는지 잰다 */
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
 /* 크기나 보이는지를 알려 주지 못하는 오래된 브라우저에서는 그림을 한 번만 그려 둔다. 아래 목록은 그대로 움직인다 */
 /* 글꼴이 늦게 오거나 글이 길어져 머리말의 자리만 달라져도 점의 자리를 다시 잡는다 */
 const hk=$('.kick',hero);let seat='';
 const netFit=()=>{const a=net.getBoundingClientRect(),b=hk.getBoundingClientRect(),v=[net.clientWidth,net.clientHeight,Math.round(b.top-a.top),Math.round(b.right-a.left)].join();if(v!==seat){seat=v;netSize();netDraw(0)}};
 if(window.ResizeObserver){const o=new ResizeObserver(netFit);[net,hk,$('h1',hero),$('.hx',hero),$('.latest',hero)].forEach(e=>e&&o.observe(e))}else{netFit();addEventListener('resize',netFit)}
 /* 화면 밖에 있으면 배경과 점을 함께 멈춘다 */
 if(window.IntersectionObserver)new IntersectionObserver(es=>{nf.vis=es[es.length-1].isIntersecting;hero.classList.toggle('off',!nf.vis);kick()}).observe(hero);
 $$('.mo').forEach(b=>b.onclick=()=>{setMo(!MO.on);$('#mosay').textContent=MO.on?'움직임을 켰습니다.':'움직임을 멈췄습니다.'});

 /* 뉴스레터 목록: 모든 호가 화면에 적혀 있고, 여기서는 여섯 줄만 남기고 접는다 */
 const il=$('.il'),li=$$('li',il),isReg=x=>!!$('.issue.reg',x);let ilF='all',ilN=6;
 const drawIssues=at=>{const l=li.filter(x=>ilF==='all'||(ilF==='reg')===isReg(x));li.forEach(x=>{const i=l.indexOf(x);x.hidden=i<0||i>=ilN});delete il.dataset.fold;
  const rest=l.length-ilN,b=$('#ilmore');b.hidden=rest<=0;b.textContent=`지난 호 ${rest}개 더 보기`;
  $('#ilcnt').textContent=`${l.length}개 호 가운데 ${Math.min(ilN,l.length)}개를 보이고 있습니다.`;
  if(at!=null&&l[at])$('a',l[at]).focus()};
 $('#ilchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;ilF=b.dataset.f;ilN=6;press('#ilchips button','data-f',ilF);drawIssues();keep('il',[ilF,ilN])};
 $('#ilmore').onclick=()=>{const at=ilN;ilN=999;drawIssues(at);keep('il',[ilF,ilN])};
 if(kept('il')){[ilF,ilN]=kept('il');press('#ilchips button','data-f',ilF)}
 drawIssues();

 /* 표시 줄(AI 초안, 검토자)은 적어 둔 줄에 있으면 그대로 쓴다. 새 목록에는 AI가 쓴 초안인지만 들어 있다 */
 const byOld={};$$('#hup a').forEach(x=>{byOld[x.getAttribute('href').replace(/^.*\/|\.html$/g,'')]=($('.by',x)||{}).textContent||''});
 const upBy=u=>u.no in byOld?byOld[u.no]:u.ai?'AI 초안':'';
 /* DI 동향은 하루에도 여러 번 올라온다. 적어 둔 다섯 줄을 최신 목록으로 바꾼다. 받지 못하면 적어 둔 것을 그대로 둔다 */
 fetch('update/feed.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(j=>{const l=(Array.isArray(j)?j:j.items||[]).filter(u=>u&&/^\d{6}(-\d+)?$/.test(u.no)&&u.title).slice(0,5);
  if(l.length)$('#hup').innerHTML=l.map(u=>upRow({no:u.no,cat:u.category||'',t:u.title,s:u.summary||'',m:upBy(u)},'update/')).join('')}).catch(()=>{});
}

/* 영상: 묶음마다 처음 여섯 편을 보이고 나머지는 눌러서 편다 */
function openVs(vs,on){vs.classList.toggle('open',on);const b=$('[data-more]',vs);if(b){b.setAttribute('aria-expanded',String(on));b.textContent=on?'처음 6편만 보기':`나머지 ${b.dataset.more}편 보기`}}
if($('#vsec')){
 $('#vsec').addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;const vs=b.closest('.vs'),on=!vs.classList.contains('open');openVs(vs,on);if(on){const a=$$('.vr a',vs)[6];a&&a.focus()}});
 /* 묶음이나 대상별 자리로 바로 오면 그 묶음을 다 편다 */
 OPEN.push(t=>{const vs=t.closest('.vs');if(!vs||vs.classList.contains('open'))return false;openVs(vs,true);return true})}

/* DI 동향 목록: 관리 시스템이 만든 목록을 읽어 분류, 기간, 낱말로 찾게 한다. 목록의 모양이 달라졌거나 관리 시스템에 찾기 칸이 생기면 손대지 않는다 */
(function(){
 const rec=$('#udRecent');if(!rec||$('form.ud-find'))return;
 const L=readUp(D);if(L.length<10)return;
 const sec=rec.closest('section'),CATS=[...new Set(L.map(u=>u.cat))].sort((a,b)=>{const o=['규제 동향','현장 Q&A','용어 한 줄','사례 노트','포럼 소식'],i=o.indexOf(a),j=o.indexOf(b);return (i<0?9:i)-(j<0?9:j)}),F={cat:'전체',mon:'',q:'',n:20};
 const mons=[...new Set(L.map(u=>u.no.slice(0,4)))],n=(a,b)=>`${a} <span class="n">${b}</span>`;
 const box=D.createElement('section');box.className='blk';box.setAttribute('aria-labelledby','uh');
 box.innerHTML=`<div class="shd"><h2 class="h2" id="uh">모든 글에서 찾기</h2><div><div class="chips" id="uchips" role="group" aria-label="분류로 고르기">${['전체',...CATS].map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="${c==='전체'}">${n(esc(c),c==='전체'?L.length:L.filter(u=>u.cat===c).length)}</button>`).join('')}</div>
 <div class="ctl"><div><label class="fl" for="umon">기간</label><select id="umon"><option value="">전체 기간</option>${mons.map(m=>`<option value="${m}">20${m.slice(0,2)}년 ${Number(m.slice(2))}월 (${L.filter(u=>u.no.indexOf(m)===0).length}편)</option>`).join('')}</select></div><div><label class="fl" for="uq">이 목록에서 찾기</label><input id="uq" type="search" autocomplete="off" placeholder="예: Annex 11, 점검기록 검토"></div></div></div></div>
 <p class="cnt" id="ucnt" role="status"></p><ul class="upl" id="ulist"></ul><p class="cnt" id="unone" hidden>조건에 맞는 글이 없습니다. 분류를 「전체」로 바꾸거나 다른 낱말로 찾아 보십시오.</p><button class="more" id="umore" type="button" hidden></button>`;
 const LOWU=L.map(u=>(u.t+' '+u.s+' '+u.no).toLowerCase()),NZU=LOWU.map(nz);vocab(LOWU);
 const list=()=>{const q=mkQ(F.q).units;return L.filter((u,i)=>(F.cat==='전체'||u.cat===F.cat)&&(!F.mon||u.no.indexOf(F.mon)===0)&&q.every(x=>unitHit(x,LOWU[i],NZU[i])))};
 const draw=at=>{const l=list(),b=$('#umore');$('#ulist').innerHTML=l.slice(0,F.n).map(u=>upRow(u,'')).join('');$('#ulist').hidden=!l.length;$('#unone').hidden=l.length>0;
  $('#ucnt').textContent=l.length?`${l.length}편 가운데 ${Math.min(F.n,l.length)}편을 보이고 있습니다.`:'조건에 맞는 글 0편';
  const rest=l.length-F.n;b.hidden=rest<=0;b.textContent=`${Math.min(20,rest)}편 더 보기`;if(at!=null){const a=$$('#ulist a')[at];a&&a.focus()}};
 sec.before(box);sec.hidden=true;
 $('#uchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;F.cat=b.dataset.c;F.n=20;press('#uchips button','data-c',F.cat);draw();keep('up',F)};
 $('#umon').onchange=e=>{F.mon=e.target.value;F.n=20;draw();keep('up',F)};
 $('#uq').oninput=e=>{F.q=e.target.value;F.n=20;draw();keep('up',F)};
 $('#umore').onclick=()=>{const at=F.n;F.n+=20;draw(at);keep('up',F)};
 const was=kept('up');if(was&&(was.cat==='전체'||CATS.includes(was.cat))){Object.assign(F,was);press('#uchips button','data-c',F.cat);$('#umon').value=F.mon;$('#uq').value=F.q}
 draw()})();

/* 통합 검색. 자료(assets/search.json)와 DI 동향 목록은 검색 창을 처음 열 때 한 번 받는다 */
(function(){
 const so=$('#sopen');if(!so||typeof HTMLDialogElement!=='function'){if(so)so.hidden=true;return}
 const KINDS=['뉴스레터','지식','DI 동향','영상','자료·포럼','홈페이지'],sd=D.createElement('dialog');
 sd.className='sd';sd.setAttribute('aria-label','통합 검색');
 sd.innerHTML=`<form method="dialog" role="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="sq" type="search" role="combobox" aria-expanded="false" aria-controls="slist" aria-autocomplete="list" aria-label="DI Forum과 홈페이지에서 찾기" placeholder="낱말로 찾기. 예: 점검기록, Annex 11, 인벤토리" autocomplete="off"><button class="x" type="button" id="sclose">닫기</button></form>
 <div class="snote" id="snote" hidden></div><div class="skinds" id="skinds" role="group" aria-label="찾을 곳" hidden></div>
 <div class="sres" id="sres"><div id="ssug"><h3>자주 찾는 말</h3><div class="sq">${['ALCOA','점검기록','Annex 11','Annex 22','인벤토리','정책서'].map(w=>`<button type="button">${w}</button>`).join('')}</div></div><div id="slist" role="listbox" aria-label="검색 결과"></div><p class="none" id="snone" hidden></p>
 <div class="smore" id="smorew" hidden><p id="smoret" hidden>종류마다 다섯 건씩 보입니다. 위의 종류 버튼을 누르면 그 종류의 결과를 모두 볼 수 있습니다.</p><button type="button" class="btn ln" id="smore" hidden></button></div></div>
 <div class="sr" role="status" id="scount"></div><div class="shint"><span>↑↓ 고르기</span><span>Enter 열기</span><span>Esc 닫기</span><span id="shint2"></span></div>`;
 D.body.append(sd);
 const sq=$('#sq'),sres=$('#sres'),slist=$('#slist'),skinds=$('#skinds'),IX=[];let LOW=[],HAY=[],cur=-1,opener=null,sk='전체',sn=20,st='',J=null,UP=null,busy=false;
 /* 같은 사이트의 주소는 이 화면의 자리에서 본 주소로 바꾼다 */
 const url=h=>/^https?:/.test(h)?h:ROOT+h;
 const LISTS='<a href="'+esc(ROOT)+'./#issues">뉴스레터</a>, <a href="'+esc(ROOT)+'know/">지식</a>, <a href="'+esc(ROOT)+'update/">DI 동향</a>, <a href="'+esc(ROOT)+'video/">영상</a>';
 const get=(u,t)=>fetch(ROOT+u,{cache:'no-cache'}).then(r=>r.ok?r[t]():Promise.reject(r.status));
 /* 받지 못한 것만 검색 창을 다시 열 때 또 받는다. DI 동향 목록이 없어도 나머지는 찾을 수 있다 */
 function load(){if(busy||(J&&UP))return;busy=true;if(!J)st='wait';
  const here=UP?Promise.resolve(UP):$('#udRecent')?Promise.resolve(readUp(D)):get('update/index.html','text').then(h=>readUp(new DOMParser().parseFromString(h,'text/html')));
  Promise.all([J||get('assets/search.json','json'),here.catch(()=>null)]).then(([j,u0])=>{const c={},up=u0&&u0.length?u0:null;J=j;UP=up;IX.length=0;busy=false;
   j.items.filter(x=>x[0]==='뉴스레터'||x[0]==='지식').forEach(x=>IX.push(x));
   (up||[]).forEach(u=>IX.push(['DI 동향',u.t,`${ymd(u.no)} · ${u.cat}`,'update/'+u.no+'.html','',u.s+' '+u.no]));
   j.items.filter(x=>x[0]!=='뉴스레터'&&x[0]!=='지식').forEach(x=>IX.push(x));
   IX.forEach(x=>{c[x[0]]=(c[x[0]]||0)+1});
   LOW=IX.map(x=>[x[1].toLowerCase(),(x[1]+' '+x[2]+' '+x[5]).toLowerCase()]);HAY=IX.map(x=>[nz(x[1]),nz(x[1]+x[2]+x[5])]);vocab(LOW.map(x=>x[1]));
   $('#shint2').textContent=`뉴스레터 ${c['뉴스레터']}호, 지식 ${c['지식']}편, ${up?`DI 동향 ${c['DI 동향']}편, `:''}영상 ${j.videos}편, 자료와 포럼을 함께 찾습니다`+(up?'':'. DI 동향은 지금 불러오지 못했습니다');
   st='ok';if(sq.value.trim())search(true)}).catch(()=>{busy=false;st='bad';if(sd.open)search()})}
 function setList(h){slist.innerHTML=h;sq.setAttribute('aria-expanded',String(!!h));cur=-1;sq.removeAttribute('aria-activedescendant')}
 function search(keep){
  const raw=sq.value.trim(),Q=mkQ(raw),note=$('#snote'),sug=$('#ssug'),none=$('#snone'),mw=$('#smorew');note.hidden=true;
  if(st==='bad'||(Q.units.length&&st!=='ok')){skinds.hidden=true;sug.hidden=true;mw.hidden=true;setList('');none.hidden=false;
   none.innerHTML=st==='bad'?`검색을 불러오지 못했습니다. 잠시 뒤에 다시 열거나 목록에서 찾아 주십시오. ${LISTS}`:'검색 자료를 불러오는 중입니다.';$('#scount').textContent=st==='bad'?'검색을 불러오지 못했습니다.':'';return}
  if(!Q.units.length){skinds.hidden=true;sk='전체';sug.hidden=false;none.hidden=true;mw.hidden=true;setList('');$('#scount').textContent='';return}
  sug.hidden=true;
  if(Q.note){note.textContent=Q.note;note.hidden=false}
  const hit=IX.map((x,i)=>{let sc=0;for(const u of Q.units){if(!unitHit(u,LOW[i][1],HAY[i][1]))return null;sc+=unitHit(u,LOW[i][0],HAY[i][0])?2:1}return [sc,i]}).filter(Boolean).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  if(!hit.length){skinds.hidden=true;mw.hidden=true;setList('');none.textContent=`「${raw}」에 맞는 결과가 없습니다. 다른 낱말로 찾아 보십시오.`;none.hidden=false;$('#scount').textContent='결과 없음';return}
  none.hidden=true;
  const by={};KINDS.forEach(k=>by[k]=hit.filter(x=>IX[x[1]][0]===k));
  if(sk!=='전체'&&!by[sk].length)sk='전체';
  skinds.hidden=false;
  skinds.innerHTML=[['전체',hit.length],...KINDS.filter(k=>by[k].length).map(k=>[k,by[k].length])].map(k=>`<button type="button" data-k="${esc(k[0])}" aria-pressed="${k[0]===sk}">${esc(k[0])} <span class="n">${k[1]}</span></button>`).join('');
  let h='',n=0,rest=0,cut=false;
  KINDS.forEach(kd=>{if(sk!=='전체'&&sk!==kd)return;const all=by[kd],g=all.slice(0,sk==='전체'?5:sn);if(!g.length)return;
   if(sk==='전체'){if(all.length>g.length)cut=true}else rest=all.length-g.length;
   h+=`<div class="sgrp" role="group" aria-label="${esc(kd)} ${all.length}건"><div class="sgh" aria-hidden="true">${esc(kd)}<span class="n">${all.length}건${all.length>g.length?` 가운데 ${g.length}건`:''}</span></div>`;
   g.forEach(x=>{const it=IX[x[1]],ext=it[4];h+=`<a role="option" id="so${n++}" aria-selected="false" href="${esc(url(it[3]))}"${ext?' target="_blank" rel="noopener"':''}><span class="rt">${esc(it[1])}</span><span class="rd">${esc(it[2]+(it[6]?' · '+it[6]:''))}</span><span class="rs">${ext?esc(ext)+' ↗<span class="sr">(새 창)</span>':'DI Forum'}</span></a>`});
   h+='</div>'});
  setList(h);if(!keep)sres.scrollTop=0;
  const mb=$('#smore');mw.hidden=!(cut||rest>0);$('#smoret').hidden=!cut;mb.hidden=rest<=0;if(rest>0)mb.textContent=`${Math.min(20,rest)}건 더 보기`;
  $('#scount').textContent=`결과 ${hit.length}건, 보이는 것 ${n}건`}
 $$('#ssug button').forEach(b=>b.onclick=()=>{sq.value=b.textContent;sn=20;search();sq.focus()});
 skinds.onclick=e=>{const b=e.target.closest('button');if(!b)return;sk=b.dataset.k;sn=20;search();sq.focus()};
 $('#smore').onclick=()=>{const at=sn;sn+=20;search(true);sq.focus();cur=at-1;move(1)};
 function move(dv){const os=$$('#slist [role=option]');if(!os.length)return;cur=cur<0?(dv<0?os.length-1:0):(cur+dv+os.length)%os.length;os.forEach((o,i)=>o.setAttribute('aria-selected',String(i===cur)));os[cur].scrollIntoView({block:'nearest'});sq.setAttribute('aria-activedescendant',os[cur].id)}
 function openS(){if(sd.open)return;load();opener=D.activeElement;sq.value='';sk='전체';sn=20;search();sd.showModal();sq.focus()}
 so.onclick=openS;$$('[data-search]').forEach(b=>b.onclick=openS);$('#sclose').onclick=()=>sd.close();
 $('form',sd).addEventListener('submit',e=>e.preventDefault());
 sd.addEventListener('close',()=>{opener&&opener.focus&&opener.focus()});
 sd.addEventListener('click',e=>{if(e.target===sd)sd.close()});
 sq.addEventListener('input',()=>{sn=20;search()});
 sq.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229)return;   /* 한글을 조합하는 동안의 Enter는 글자를 정하는 데 쓴다 */
  if(e.key==='ArrowDown'){e.preventDefault();move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}else if(e.key==='Enter'){e.preventDefault();const os=$$('#slist [role=option]');(os[cur]||os[0])&&(os[cur]||os[0]).click()}else if(e.key==='Escape'){e.preventDefault();sd.close()}});
 sres.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!a.target){opener=null;sd.close()}});
 addEventListener('keydown',e=>{const tg=e.target,typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable;
  if((e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openS()}});
})();

/* 포럼 회차의 사진: 누르면 크게 보인다. 대화창이라 열려 있는 동안 초점이 밖으로 나가지 않고, 닫으면 누른 사진으로 돌아간다.
   스크립트나 대화창을 쓰지 못하는 브라우저에서는 링크대로 사진 파일이 열린다 */
(function(){
 const G=$$('.gal');if(!G.length||typeof HTMLDialogElement!=='function')return;
 const d=D.createElement('dialog');d.className='lbd';d.setAttribute('aria-label','사진 크게 보기');
 d.innerHTML='<button class="x" type="button" aria-label="닫기">×</button><button class="nv pv" type="button" aria-label="이전">‹</button><img alt=""><button class="nv nx" type="button" aria-label="다음">›</button><p class="n" role="status"></p>';
 D.body.append(d);let L=[],k=0,from=null;const im=$('img',d);
 const show=i=>{k=(i+L.length)%L.length;const t=$('img',L[k]).alt;im.src=L[k].getAttribute('href');im.alt=t;$('.n',d).innerHTML=`${k+1} / ${L.length}<span class="sr"> ${esc(t)}</span>`};
 G.forEach(g=>{const l=$$('a',g);l.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();L=l;from=a;show(i);d.showModal();$('.x',d).focus()}))});
 $('.x',d).onclick=()=>d.close();$('.pv',d).onclick=()=>show(k-1);$('.nx',d).onclick=()=>show(k+1);
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
 d.addEventListener('close',()=>{im.removeAttribute('src');if(from)from.focus()})})();

/* 주소(#자리)로 처음 찾아오면 미끄러지지 않고 곧바로 그 자리로 간다(화면 머리의 한 줄이 그렇게 정해 둔다. build.py). 화면을 만지면 그때부터 다시 부드럽게 움직인다.
   글꼴은 화면이 뜬 뒤에 와서 글의 높이를 바꾸므로, 만지기 전이면 자리를 한 번 다시 맞춘다. 새로 고침과 뒤로 가기는 보던 자리로 돌아가므로 맞추지 않는다 */
if(location.hash){let own=!!(performance.navigation&&performance.navigation.type);
 ['wheel','touchstart','pointerdown','keydown','click'].forEach(k=>addEventListener(k,()=>{own=true;R.style.scrollBehavior=''},{once:true,passive:true,capture:true}));
 if(D.fonts&&D.fonts.addEventListener)D.fonts.addEventListener('loadingdone',()=>{if(!own){R.style.scrollBehavior='auto';toHash(true)}},{once:true})}

setMo(MO.on);extMark();tocFit();$$('.toc').forEach(t=>t.classList.add('rdy'));swFit();
['.inpage a','.toc a'].forEach(spy);
/* 예전에는 포럼과 자료실에도 구독 양식이 있었다. 그 자리(#subscribe)로 온 사람은 첫 화면의 구독으로 보낸다 */
if(location.hash==='#subscribe'&&!hashEl('#subscribe'))location.replace((ROOT||'./')+'#subscribe');
else if(location.hash)toHash(false);
})();
