window.SWH = location.hash;
window.SWC = v => /^[a-z][a-z0-9_-]{0,31}$/.test(v) && v.replace(/[^0-9]/g, '').length < 5;
{ const q = new URLSearchParams(); new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_(source|medium|campaign|content)$/.test(k) && window.SWC(v)) q.append(k, v); }); const h = /^#[a-z0-9-]{1,24}$/.test(location.hash) ? location.hash : ''; if (location.search || location.hash) history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + h); }
document.documentElement.classList.add('js');

(() => {
  'use strict';
  const E = {"race_guess":{"p":["lang","page"],"o":[],"t":[],"u":"guess"},"streak_run":{"p":["lang","page"],"o":[],"t":[],"u":"streak"},"duel_run":{"p":["lang","page"],"o":[],"t":[],"u":"duel"},"birth_month_card":{"p":["lang","page"],"o":[],"t":[],"u":"birth_month"},"race_play":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_replay":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_scrub":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_complete":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"pdf_open":{"p":["where","lang","page"],"o":[],"t":[],"u":"report"},"reader_page":{"p":["depth","lang","page"],"o":[],"t":[],"u":"report"},"pdf_download":{"p":["file","lang","page"],"o":[],"t":[],"u":"report"},"share_card":{"p":["part","lang","page"],"o":[],"t":[],"u":""},"share_click":{"p":["channel","part","lang","page"],"o":[],"t":["share_click_{channel}"],"u":""},"follow_click":{"p":["platform","after","lang","page"],"o":[],"t":["follow_click_{platform}","follow_after_{after}"],"u":""}};
  const P = {"lang":["ar","en"],"page":["hub","group","report","data"],"part":["race","guess","duel","birth_month","streak","report","data"],"after":["race","guess","duel","birth_month","streak","report","data","none"],"platform":["youtube","instagram","tiktok","x"],"channel":["whatsapp","x","copy","download","native"],"where":["link","reader"],"depth":[25,50,75,100],"file":["full","light"],"format":["csv","json"],"why":["error","timeout"]};
  const KEY = 'zq3s.analytics', doc = document, meta = doc.querySelector('meta[name="zq3s-ga"]'), id = meta ? meta.content : '';
  const all = (v) => ({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: v });
  const keep = (v) => { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (_) { return null; } };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  let on = false, loaded = false, last = 'none';
  const lang = doc.documentElement.lang === 'ar' ? 'ar' : 'en';
  const path = location.pathname;
  const page = /\/report\//.test(path) ? 'report' : /\/data\//.test(path) ? 'data' : 'hub';
  const address = () => {
    const q = new URLSearchParams();
    new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_(source|medium|campaign|content)$/.test(k) && window.SWC(v)) q.append(k, v); });
    return location.origin + path + (q.toString() ? '?' + q : '');
  };
  function start() {
    on = true;
    if (loaded) { gtag('consent', 'update', all('granted')); window['ga-disable-' + id] = false; return; }
    if (!id) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', all('denied'));
    gtag('consent', 'update', all('granted'));
    gtag('js', new Date());
    gtag('config', id, { page_location: address(), page_referrer: doc.referrer.split(/[?#]/)[0], allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = doc.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    doc.head.appendChild(s);
  }
  function stop() {
    on = false; last = 'none';
    if (!loaded) return;
    gtag('consent', 'update', all('denied')); window['ga-disable-' + id] = true;
    doc.cookie.split(';').forEach((c) => { const n = c.split('=')[0].trim(); if (/^_ga(_|$)/.test(n)) ['', '; domain=' + location.hostname].forEach((d) => { doc.cookie = n + '=; Max-Age=0; path=/' + d; }); });
  }
  const sync = () => { if (on && keep() === 'denied') { stop(); show(false); } };
  function send(name, given) {
    sync();
    if (!on || !loaded || !has(E, name)) return false;
    const e = E[name], p = Object.assign({ lang, page, after: last }, given), out = {};
    for (const k of e.p) { if (!P[k].includes(p[k])) return false; out[k] = p[k]; }
    for (const k of e.o) if (P[k].includes(p[k])) out[k] = p[k];
    try { [name].concat(e.t.map((t) => t.replace(/\{(\w+)\}/, (_, k) => out[k]))).forEach((n) => gtag('event', n, out)); } catch (_) { return false; }
    if (e.u) last = e.u;
    return true;
  }
  window.ZQ3S_ANALYTICS = { send, get on() { return on; } };
  let want = false, away = false; const paint = () => { if (box) box.hidden = !want || away; };
  const box = doc.getElementById('consent'), show = (v) => { want = v; paint(); };
  window.ZQ3S_ANALYTICS.aside = (v) => { away = v; paint(); };
  const choose = (v) => { keep(v); show(false); v === 'granted' ? start() : stop(); };
  doc.querySelectorAll('[data-consent="accept"]').forEach((b) => b.addEventListener('click', () => choose('granted')));
  doc.querySelectorAll('[data-consent="decline"]').forEach((b) => b.addEventListener('click', () => choose('denied')));
  doc.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', () => { away = false; show(true); }));
  ['storage', 'visibilitychange', 'pageshow'].forEach((t) => addEventListener(t, sync, true));
  const saved = keep();
  if (saved === 'granted') { show(false); start(); } else show(saved !== 'denied');
})();

(function(){
'use strict';
var D=document,W=window,H=D.documentElement;
if(W.ZQBook&&W.ZQBook.version)return;
var VERSION='1.0.0';
var RM=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=W.matchMedia('(hover:hover) and (pointer:fine)').matches;
var AD='٠١٢٣٤٥٦٧٨٩';
var WORDS={
  en:{prev:'Previous page',next:'Next page',goto:'Go to page',full:'Full screen',full_exit:'Exit full screen',page_alt:'Page {n} of {t}',pages:"The report's pages"},
  ar:{prev:'الصفحة اللي قبل',next:'الصفحة اللي بعد',goto:'روح لصفحة',full:'ملء الشاشة',full_exit:'اطلع من ملء الشاشة',page_alt:'صفحة {n} من {t}',pages:'صفحات التقرير'}};
function ic(p,c){return '<svg class="'+(c||'ic')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" '+
  'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
var I_PREV=ic('<path d="M15 5l-7 7 7 7"/>','ic ic-prev'),I_NEXT=ic('<path d="M9 5l7 7-7 7"/>','ic ic-next'),
  I_FULL=ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>');
function $(s,r){return (r||D).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function num(t){t=String(t||'').replace(/[٠-٩]/g,function(c){return String(AD.indexOf(c))}).replace(/[^0-9]/g,'');return t?parseInt(t,10):NaN}
function now(){return W.performance.now()}
function store(k,v){try{if(v===undefined)return W.localStorage.getItem(k);W.localStorage.setItem(k,v)}catch(_){return null}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function typing(el){return el&&(el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.tagName==='SELECT'||el.isContentEditable)}
function tabH(fb){var v=parseFloat(getComputedStyle(H).getPropertyValue('--tabh'));return isNaN(v)?fb:v}
function fsEl(){return D.fullscreenElement||D.webkitFullscreenElement||null}
function px(v){if(v==null||v==='')return 0;if(typeof v==='number')return v;var m=/^\s*([\d.]+)\s*(px|vh|)\s*$/.exec(String(v));
  if(!m)return 0;return m[2]==='vh'?W.innerHeight*parseFloat(m[1])/100:parseFloat(m[1])}
function json(s){if(!s)return null;try{return JSON.parse(s)}catch(_){return null}}

var INST=[];

function make(box,cfg){
var legacy=!cfg.pages&&box.hasAttribute('data-reader');
var list=null,bk=null,bar=null,built=null;
if(legacy){list=box.querySelector('.rp-pages');bk=box.querySelector('[data-book]');bar=box.querySelector('[data-rd-bar]');
  if(!list||!bk||!bar)return null}
else if(!cfg.pages){list=$$('ol,ul',box).filter(function(l){return !l.closest('.bk')&&l.querySelector('img')})[0]||null}

var langEl=box.closest('[lang]'),dirEl=box.closest('[dir]');
var LANG=String(cfg.lang||(langEl&&langEl.getAttribute('lang'))||H.lang||'en').toLowerCase();
var AR=LANG.slice(0,2)==='ar';
var RTL=cfg.rtl!=null?!!cfg.rtl:((dirEl&&dirEl.getAttribute('dir'))||H.getAttribute('dir')||'ltr')==='rtl';
if(legacy){RTL=H.getAttribute('dir')==='rtl';AR=H.lang==='ar'}
var L={},k0,base=WORDS[AR?'ar':'en'];for(k0 in base)L[k0]=base[k0];
if(cfg.labels)for(k0 in cfg.labels)if(cfg.labels[k0]!=null)L[k0]=cfg.labels[k0];
var HASH=legacy?true:!!cfg.hash;
var ZOOM=!legacy&&!!cfg.zoom&&'HTMLDialogElement' in W;      // the large page: needs labels.close
var MAXH=px(cfg.maxHeight);
var RID=legacy?(box.getAttribute('data-id')||''):String(cfg.id||box.id||'');
var WHERE=legacy?'reader':(cfg.where||'book');
function dg(n){n=String(n);return AR?n.replace(/[0-9]/g,function(c){return AD.charAt(+c)}):n}
function fill(t,n,tt){return String(t).replace('{n}',n).replace('{t}',tt)}
function track(n,p){if(cfg.track===false)return;if(W.ZQ3S_TRACK)W.ZQ3S_TRACK(n,p||{})}

var PG=(cfg.pages||(list?$$('img',list).map(function(i){return {src:i.getAttribute('data-src')||i.getAttribute('src'),
  w:+i.getAttribute('width'),h:+i.getAttribute('height'),alt:i.getAttribute('alt')}}):[])).map(function(p,i,a){
  if(typeof p==='string')p={src:p};
  return {src:p.src,w:+p.w||1100,h:+p.h||1557,alt:p.alt!=null&&p.alt!==''?p.alt:(legacy?'':fill(L.page_alt,dg(i+1),dg(a.length)))}});
var N=PG.length;if(!N)return null;
var ASP=PG[0].h/PG[0].w;
var tpl=legacy?(($('[data-rd-count]',bar)||{getAttribute:function(){return ''}}).getAttribute('data-tpl')||'{n} / {t}'):L.page_alt;

var offs=[];
function on(el,t,f,o){el.addEventListener(t,f,o);offs.push(function(){el.removeEventListener(t,f,o)})}

box.classList.add('bk-host');
if(!bk){bk=D.createElement('div');bk.className='bk';bk.setAttribute('data-book','');built=bk;
  if(list&&list.parentNode===box)box.insertBefore(bk,list);else box.appendChild(bk)}
var view=$('.bk-view',bk),ctl=$('.bk-ctl',bk);
if(!view){view=D.createElement('div');view.className='bk-view';view.setAttribute('data-read','');view.tabIndex=0;view.setAttribute('role','group');
  view.setAttribute('aria-label',box.getAttribute('aria-label')||cfg.title||L.pages);bk.insertBefore(view,bk.firstChild);view.__zqbuilt=1}
if(!ctl){ctl=D.createElement('div');ctl.className='bk-ctl';ctl.__zqbuilt=1;
  ctl.innerHTML='<button type="button" class="bk-b" data-go="prev" aria-label="'+esc(L.prev)+'">'+I_PREV+'</button>'+
    '<label class="bk-at"><span class="bk-vh">'+esc(L.goto)+'</span><input type="text" inputmode="numeric" autocomplete="off" size="3" data-at></label>'+
    '<span class="bk-of" aria-hidden="true">/ '+dg(N)+'</span>'+
    '<button type="button" class="bk-b" data-go="next" aria-label="'+esc(L.next)+'">'+I_NEXT+'</button>'+
    '<input type="range" class="bk-scrub" min="1" max="'+N+'" value="1" step="1" aria-label="'+esc(L.goto)+'" data-scrub>'+
    '<button type="button" class="bk-b" data-full aria-pressed="false" aria-label="'+esc(L.full)+'" data-l-on="'+esc(L.full)+'" data-l-off="'+esc(L.full_exit)+'">'+I_FULL+'</button>';
  bk.appendChild(ctl)}
bk.classList.add('is-ltr');bk.classList.toggle('is-rtl',RTL);bk.classList.toggle('is-ltr',!RTL);bk.classList.toggle('is-ar',AR);
if(!legacy){bk.setAttribute('dir',RTL?'rtl':'ltr');bk.setAttribute('lang',AR?'ar':LANG)}
if(list&&!legacy){list.classList.add('bk-src');list.__zqhid=list.hidden;list.hidden=true}

view.innerHTML='<div class="bk-stage"><div class="bk-pg bk-l"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" decoding="async"></div><div class="bk-pg bk-r"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" decoding="async"></div>'+
  '<div class="bk-spine" aria-hidden="true"></div>'+
  '<div class="bk-turn" aria-hidden="true" hidden><div class="bk-ush"><i></i></div><div class="bk-front"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="></div>'+
  '<div class="bk-backw"><div class="bk-back"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="></div></div><div class="bk-bsh"><i></i></div></div></div>';
var stage=$('.bk-stage',view),SL={l:$('.bk-l',stage),r:$('.bk-r',stage)},spine=$('.bk-spine',stage);
var turnEl=$('.bk-turn',stage),front=$('.bk-front',turnEl),back=$('.bk-back',turnEl),backw=$('.bk-backw',turnEl);
var ush=$('.bk-ush',turnEl),ushI=$('i',ush),bsh=$('.bk-bsh',turnEl),bshI=$('i',bsh);
var atIn=$('[data-at]',ctl),scrub=$('[data-scrub]',ctl),fullB=$('[data-full]',ctl);
var countEl=bar?$('[data-rd-count]',bar):null;
if(RTL)stage.classList.add('is-rtl');
if(!legacy){$$('img',SL.l).concat($$('img',SL.r)).forEach(function(i){i.loading='lazy'})}

var got={},near=legacy,dead=0;
function want(i){if(!near||i<0||i>=N||got[i])return;var im=new Image();im.decoding='async';im.src=PG[i].src;got[i]=im}
function setImg(img,i){if(i==null||i<0||i>=N){img.removeAttribute('src');img.alt='';img.parentNode.classList.add('is-empty');return}
  img.parentNode.classList.remove('is-empty');if(img.getAttribute('src')!==PG[i].src)img.src=PG[i].src;img.alt=PG[i].alt;want(i)}

var spread=true,pw=0,ph=0,SW=0,cur=0,anchor=0,lastW=-1,ready=false;   // cur: the view (spread or page) open; anchor: its first page
function views(){return spread?Math.floor(N/2)+1:N}
function pagesOf(v){if(!spread)return {l:null,r:v};var l=2*v-1,r=2*v;return {l:l>=0&&l<N?l:null,r:r<N?r:null}}
function viewOf(p){return spread?Math.floor((p+1)/2):p}
function firstOf(v){var q=pagesOf(v);return q.l!=null?q.l:q.r}
function isFull(){return box.classList.contains('is-full')||fsEl()===box}
function layout(){
  if(dead)return;
  if(!legacy&&!view.clientWidth){lastW=0;return}
  lastW=view.clientWidth;
  var cs=getComputedStyle(view),aw=view.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  var vh=W.innerHeight,ch=ctl.offsetHeight||56;
  var bh=bar?(bar.offsetHeight||0)+(parseFloat(getComputedStyle(bar).marginBottom)||0):0,tab=tabH(legacy?60:0);
  var ah=isFull()?vh-ch-bh-64:vh-tab-bh-ch-36;
  if(legacy){
    var docTop=view.getBoundingClientRect().top+W.scrollY;
    if(!isFull()&&docTop<vh*.45)ah=Math.min(ah,vh-docTop-ch-28);
    ah=Math.max(300,Math.min(ah,1100));
  }else{
    if(MAXH&&!isFull())ah=Math.min(ah,MAXH);
    ah=Math.max(MAXH&&!isFull()?Math.min(300,MAXH):300,Math.min(ah,1100));
  }
  aw=Math.max(legacy?200:120,aw);
  var pwh=ah/ASP;
  if(aw>=2*pwh*0.98){spread=true;ph=ah;pw=ph/ASP}
  else if(aw>=560&&aw/ah>1.05){spread=true;pw=aw/2;ph=pw*ASP}
  else{spread=false;pw=ZOOM&&aw<560?aw:Math.min(aw,ah/ASP);ph=pw*ASP}      // on a phone one page takes the whole width
  pw=Math.floor(pw);ph=Math.floor(pw*ASP);SW=spread?2*pw:pw;
  stage.style.width=SW+'px';stage.style.height=ph+'px';view.style.height=(ph+(spread?24:16))+'px';
  stage.classList.toggle('is-spread',spread);
  [SL.l,SL.r,front,back].forEach(function(e){e.style.width=pw+'px';e.style.height=ph+'px'});
  SL.l.style.left='0px';SL.r.style.left=(spread?pw:0)+'px';SL.l.hidden=!spread;
  spine.hidden=!spread;
  cur=Math.min(viewOf(anchor),views()-1);
  ready=true;
  draw();
}

function shiftFor(v){if(!spread)return 0;var q=pagesOf(v);if(q.l==null)return -pw/2;if(q.r==null)return pw/2;return 0}
function setShift(s){stage.style.transform='translateX('+((RTL?-1:1)*s).toFixed(1)+'px)'+(RTL?' scaleX(-1)':'')}

function draw(){
  var q=pagesOf(cur);
  if(spread)setImg($('img',SL.l),q.l);
  setImg($('img',SL.r),q.r);
  spine.classList.toggle('is-off',!(q.l!=null&&q.r!=null));
  setShift(shiftFor(cur));
  anchor=firstOf(cur);
  prefetch();
  say();
}
function prefetch(){for(var k=-2;k<=4;k++){var p=pagesOf(cur+k);if(cur+k>=0&&cur+k<views()){if(p.l!=null)want(p.l);if(p.r!=null)want(p.r)}}}
function shown(){var q=pagesOf(cur),a=[];if(q.l!=null)a.push(q.l+1);if(q.r!=null)a.push(q.r+1);return a}
var sayT=0,said='';
function say(){
  var a=shown(),n=a.length>1?dg(a[0])+'–'+dg(a[1]):dg(a[0]);
  if(atIn&&D.activeElement!==atIn)atIn.value=dg(a[0]);
  if(scrub){scrub.value=String(a[0]);scrub.setAttribute('aria-valuetext',fill(tpl,n,dg(N)))}
  $$('[data-go="prev"]',ctl).forEach(function(b){b.disabled=cur<=0});
  $$('[data-go="next"]',ctl).forEach(function(b){b.disabled=cur>=views()-1});
  if(mode==='book'&&countEl){clearTimeout(sayT);sayT=setTimeout(function(){countEl.textContent=fill(tpl,n,dg(N))},120)}
  if(mode==='book'&&touched&&HASH&&W.history&&W.history.replaceState){try{W.history.replaceState(null,'',W.location.pathname+W.location.search+'#page-'+a[0])}catch(_){}}
  var key=a.join(',');
  if(key!==said){said=key;
    try{box.dispatchEvent(new CustomEvent('zqbook:page',{detail:{page:a[0],pages:a.slice(),total:N},bubbles:true}))}catch(_){}}
}

var T=null,raf=0,state='idle';
function clipHalf(pg,nx,ny,c,keep){var o=[],i,a,b,da,db,t;
  for(i=0;i<pg.length;i++){a=pg[i];b=pg[(i+1)%pg.length];da=(a[0]*nx+a[1]*ny-c)*keep;db=(b[0]*nx+b[1]*ny-c)*keep;
    if(da>=0)o.push(a);if((da>=0)!==(db>=0)){t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o}
function poly(pts,dx){if(pts.length<3)return 'polygon(0 0,0 0,0 0)';
  return 'polygon('+pts.map(function(p){return (p[0]+(dx||0)).toFixed(1)+'px '+p[1].toFixed(1)+'px'}).join(',')+')'}
function f4(x){return x.toFixed(4)}
function begin(dir,corner){
  if(T||RM)return null;
  var to=cur+dir;if(to<0||to>=views())return null;
  var q0=pagesOf(cur),q1=pagesOf(to),t={dir:dir,to:to,from:cur,cy:corner?ph:0};
  if(spread){
    t.mirror=dir<0;t.ox=pw;
    if(dir>0){t.front=q0.r;t.back=q1.l;setImg($('img',SL.l),q0.l);setImg($('img',SL.r),q1.r)}
    else{t.front=q0.l;t.back=q1.r;setImg($('img',SL.l),q1.l);setImg($('img',SL.r),q0.r)}
    t.s0=shiftFor(cur);t.s1=shiftFor(to);
    spine.classList.toggle('is-off',false);
  }else{
    t.mirror=false;t.ox=0;t.back=null;
    if(dir>0){t.front=cur;setImg($('img',SL.r),to)}else{t.front=to;setImg($('img',SL.r),cur)}
    t.s0=t.s1=0;
  }
  t.C=[pw,t.cy];
  t.rest=(!spread&&dir<0)?[-pw,t.cy]:[pw,t.cy];
  t.done=(!spread&&dir<0)?[pw,t.cy]:[-pw,t.cy];
  setImg($('img',front),t.front);
  var bi=$('img',back);
  if(t.back!=null)setImg(bi,t.back);else{bi.removeAttribute('src');back.classList.add('is-empty')}
  turnEl.classList.toggle('is-back',t.mirror);
  turnEl.classList.toggle('img-flip',t.mirror!==RTL);
  front.style.left=t.ox+'px';ush.style.left=t.ox+'px';ush.style.width=pw+'px';ush.style.height=ph+'px';
  turnEl.style.width=SW+'px';turnEl.style.height=ph+'px';
  turnEl.hidden=false;T=t;t.P=t.rest.slice();render(t.P);
  stage.classList.add('is-turning');
  return t;
}
function limit(P){var t=T,s1=[0,t.cy],s2=[0,ph-t.cy],R=Math.sqrt(pw*pw+ph*ph),dx,dy,l;
  dx=P[0]-s1[0];dy=P[1]-s1[1];l=Math.sqrt(dx*dx+dy*dy);if(l>pw){P=[s1[0]+dx*pw/l,s1[1]+dy*pw/l]}
  dx=P[0]-s2[0];dy=P[1]-s2[1];l=Math.sqrt(dx*dx+dy*dy);if(l>R){P=[s2[0]+dx*R/l,s2[1]+dy*R/l]}
  return P}
function progress(P){var t=T;return Math.max(0,Math.min(1,(t.rest[0]-P[0])/(t.rest[0]-t.done[0])))}
function render(P){
  var t=T;if(!t)return;P=limit(P);t.P=P;
  var C=t.C,dx=P[0]-C[0],dy=P[1]-C[1],len=Math.sqrt(dx*dx+dy*dy),ox=t.ox;
  var pr=1-Math.max(0,Math.min(1,(P[0]+pw)/(2*pw)));    // 0 flat on its own side, 1 landed on the other
  if(t.s0!==t.s1)setShift(t.s0+(t.s1-t.s0)*pr);
  if(len<0.6){front.style.clipPath='none';backw.style.visibility='hidden';ush.style.visibility='hidden';bsh.style.visibility='hidden';return}
  backw.style.visibility=ush.style.visibility=bsh.style.visibility='visible';
  var nx=dx/len,ny=dy/len,mx=(P[0]+C[0])/2,my=(P[1]+C[1])/2,c=mx*nx+my*ny;
  var rect=[[0,0],[pw,0],[pw,ph],[0,ph]],flat=clipHalf(rect,nx,ny,c,1),fold=clipHalf(rect,nx,ny,c,-1);
  front.style.clipPath=poly(flat);
  var a=2*nx*nx-1,b=2*nx*ny,cc=-2*nx*ny,d=1-2*ny*ny,e=pw*(1-2*nx*nx)+2*c*nx+ox,f=-2*nx*ny*pw+2*c*ny;
  back.style.transform='matrix('+f4(a)+','+f4(b)+','+f4(cc)+','+f4(d)+','+e.toFixed(2)+','+f.toFixed(2)+')';
  back.style.clipPath=poly(fold.map(function(p){return [pw-p[0],p[1]]}));
  var L2=2*Math.sqrt(pw*pw+ph*ph),k=Math.min(1,len/(pw*.35))*Math.min(1,(1-pr)*3.2),sw=Math.min(pw*.42,40+len*.4);
  ush.style.clipPath=poly(fold);
  ushI.style.width=sw+'px';ushI.style.height=L2+'px';ushI.style.opacity=k.toFixed(3);
  ushI.style.transform='matrix('+f4(-nx)+','+f4(-ny)+','+f4(-ny)+','+f4(nx)+','+(mx+ny*L2/2).toFixed(2)+','+(my-nx*L2/2).toFixed(2)+')';
  var ref=fold.map(function(p){var s=2*(p[0]*nx+p[1]*ny-c);return [p[0]-s*nx+ox,p[1]-s*ny]});
  bsh.style.clipPath=poly(ref);
  bshI.style.width=Math.min(pw*.6,60+len*.5)+'px';bshI.style.height=L2+'px';
  bshI.style.transform='matrix('+f4(nx)+','+f4(ny)+','+f4(-ny)+','+f4(nx)+','+(mx+ox+ny*L2/2).toFixed(2)+','+(my-nx*L2/2).toFixed(2)+')';
}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function run(to,dur,lift,cb,st){
  cancelAnimationFrame(raf);var t=T;if(!t)return;var from=t.P.slice(),t0=now(),sg=t.cy>0?1:-1;state=st||'anim';
  function step(){if(T!==t)return;var u=Math.min(1,(now()-t0)/dur),e=ease(u);
    render([from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e-sg*lift*Math.sin(Math.PI*e)]);
    if(u<1)raf=requestAnimationFrame(step);else cb()}
  raf=requestAnimationFrame(step);
}
function end(complete){
  var t=T;if(!t)return;cancelAnimationFrame(raf);
  if(complete)cur=t.to;
  T=null;state='idle';turnEl.hidden=true;front.style.clipPath='';stage.classList.remove('is-turning');back.classList.remove('is-empty');
  draw();
  if(complete){flips++;if(flips===1)track('report_flip',{where:WHERE,id:RID})}
  if(queued){var q=queued;queued=0;go(q)}
}
var flips=0,queued=0,touched=0;
function flipTime(){return spread?(pw>420?950:820):640}
function go(dir){
  if(mode!=='book'||!ready)return;touched=1;
  if(RM){fade(cur+dir);return}
  if(state==='anim'){queued=dir;return}
  if(state==='peek'||state==='drag'){if(T&&T.dir===dir){run(T.done,flipTime()*.8,0,function(){end(true)});return}if(T)end(false)}
  if(!begin(dir,true))return;
  var dur=flipTime();run(T.done,dur,ph*.18,function(){end(true)});
}
function fade(to){
  to=Math.max(0,Math.min(views()-1,to));if(to===cur)return;
  stage.classList.add('is-fading');
  setTimeout(function(){cur=to;draw();stage.classList.remove('is-fading')},140);
}
function jump(p){
  touched=1;p=Math.max(1,Math.min(N,p|0));
  if(!ready){anchor=p-1;return}
  var to=viewOf(p-1);if(T)end(false);
  if(to===cur){say();return}
  if(!RM&&Math.abs(to-cur)===1){go(to-cur);return}
  fade(to);
}

function frameXY(e){var r=stage.getBoundingClientRect(),fx=RTL?r.right-e.clientX:e.clientX-r.left;return [fx,e.clientY-r.top]}
function localXY(e){var f=frameXY(e),x=f[0];if(T&&T.mirror)x=SW-x;return [x-(T?T.ox:0),f[1]]}
function sideOf(e){var f=frameXY(e);if(f[1]<-20||f[1]>ph+20)return 0;
  if(spread){var q=pagesOf(cur);if(f[0]>pw&&f[0]<=2*pw+20&&q.r!=null)return 1;if(f[0]<pw&&f[0]>=-20&&q.l!=null)return -1;
    if(q.l==null&&f[0]>0)return 1;if(q.r==null&&f[0]<2*pw)return -1;return 0}
  return f[0]>pw/2?1:-1}
var ptr=null;
on(view,'pointerdown',function(e){
  if(Z&&Z.open)return;
  if(mode!=='book'||e.button>0||state==='anim')return;
  var s=sideOf(e);if(!s)return;
  var to=cur+s;if(to<0||to>=views())return;
  var f=frameXY(e);
  ptr={id:e.pointerId,x:e.clientX,y:e.clientY,t:now(),side:s,moved:false,lx:e.clientX,lt:now(),vx:0,corner:f[1]>ph/2};
  if(state==='peek'&&T&&T.dir!==s)end(false);
});
on(view,'pointermove',function(e){
  if(mode!=='book')return;
  if(ptr&&e.pointerId===ptr.id){
    var dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;
    if(!ptr.moved){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;
      if(Math.abs(dy)>Math.abs(dx)*1.2&&e.pointerType!=='mouse'){ptr=null;return}
      ptr.moved=true;
      if(RM)return;
      if(!(state==='peek'&&T&&T.dir===ptr.side)){if(T)end(false);if(!begin(ptr.side,ptr.corner)){ptr=null;return}}
      try{view.setPointerCapture(e.pointerId)}catch(_){}
      state='drag';ptr.p0=T.P.slice();ptr.t0=now();
    }
    if(RM||!T)return;
    var t1=now();ptr.vx=(e.clientX-ptr.lx)/Math.max(1,t1-ptr.lt);ptr.lx=e.clientX;ptr.lt=t1;
    var Lc=localXY(e),u=Math.min(1,(t1-ptr.t0)/120);   // the corner catches up with the finger in a moment
    render([ptr.p0[0]+(Lc[0]-ptr.p0[0])*u,ptr.p0[1]+(Lc[1]-ptr.p0[1])*u]);
    e.preventDefault();return;
  }
  if(!FINE||e.pointerType!=='mouse'||RM)return;
  peekAt(e);
});
function release(e,cancel){
  if(!ptr||(e&&e.pointerId!==ptr.id))return;var p=ptr;ptr=null;
  if(!p.moved){if(cancel)return;
    if(!ZOOM||e.pointerType==='mouse'){go(p.side);return}
    if(tapT){clearTimeout(tapT);tapT=0;zoomAt(e.clientX,e.clientY,0);return}
    tapT=setTimeout(function(){tapT=0;go(p.side)},270);return}
  if(RM){var dx=e.clientX-p.x;if(Math.abs(dx)>40)go((RTL?-1:1)*(dx<0?1:-1));return}
  if(!T)return;
  var pr=progress(T.P),v=p.vx*(RTL?-1:1)*(T.mirror?-1:1)*(T.done[0]<T.rest[0]?-1:1);
  var ok=!cancel&&(pr>.28||v>.45);
  var dur=Math.max(220,flipTime()*(ok?1-pr:pr)*1.1);
  run(ok?T.done:T.rest,dur,0,function(){end(ok)});
}
var tapT=0,Z=null;
function zoomEl(){
  if(Z)return Z;
  var d=D.createElement('dialog');d.className='bk-zoom'+(AR?' is-ar':'');d.setAttribute('dir',RTL?'rtl':'ltr');d.setAttribute('aria-label',L.pages);
  d.innerHTML='<div class="bz-in" dir="ltr" tabindex="0"><img alt="" draggable="false"></div><div class="bz-ctl"><button type="button" class="bk-b" data-z="-1" aria-label="'+esc(L.prev)+'">'+I_PREV+'</button><span class="bk-of" role="status"></span>'+
    '<button type="button" class="bk-b" data-z="1" aria-label="'+esc(L.next)+'">'+I_NEXT+'</button><button type="button" class="bk-b bz-x" data-z="0" aria-label="'+esc(L.close)+'">'+ic('<path d="M5 5l14 14M19 5L5 19"/>')+'</button></div>';
  d.classList.add(RTL?'is-rtl':'is-ltr');box.appendChild(d);
  Z={d:d,box:$('.bz-in',d),img:$('img',d),of:$('.bk-of',d),i:0,w:0,open:false,pin:null,tap:null};
  function press(b){var k=+b.getAttribute('data-z');if(b.disabled)return;if(k)zoomPage(Z.i+k);else d.close()}
  on(d,'click',function(e){var b=e.target.closest('[data-z]');if(b)press(b)});
  on($('.bz-ctl',d),'touchend',function(e){var b=e.target.closest('[data-z]'),t=e.changedTouches[0];if(!b||!b.contains(D.elementFromPoint(t.clientX,t.clientY)))return;e.preventDefault();press(b)},{passive:false});
  on(d,'close',function(){Z.open=false;Z.pin=null;unlock();layout();(Z.from||view).focus({preventScroll:true})});
  on(d,'keydown',function(e){e.stopPropagation();var k=e.key;if(k==='PageDown'||k==='PageUp'){e.preventDefault();zoomPage(Z.i+(k==='PageDown'?1:-1))}});
  on(Z.box,'touchstart',pinchStart,{passive:false});on(Z.box,'touchmove',pinchMove,{passive:false});on(Z.box,'touchend',pinchEnd);on(Z.box,'touchcancel',pinchEnd);
  on(Z.box,'pointerdown',function(e){Z.down=[e.clientX,e.clientY,now()]});
  on(Z.box,'pointerup',function(e){var a=Z.down,t=Z.tap;if(!a||Z.pin||Math.abs(e.clientX-a[0])+Math.abs(e.clientY-a[1])>14||now()-a[2]>350){Z.tap=null;return}
    if(t&&now()-t[2]<340&&Math.abs(e.clientX-t[0])+Math.abs(e.clientY-t[1])<50){Z.tap=null;size(Z.w>fitW()*1.3?fitW():bigW(),e.clientX,e.clientY)}else Z.tap=[e.clientX,e.clientY,now()]});
  return Z}
function fitW(){return Math.min(Z.box.clientWidth,Math.max(280,PG[0].w))}
function bigW(){return Math.max(1000,Math.min(1600,Z.box.clientWidth*1.5))}      // the smallest line of the report, 16 of 1240, comes to 13 pixels
function size(w,x,y){
  var b=Z.box,r=b.getBoundingClientRect(),m=Z.img.getBoundingClientRect(),u=(x-m.left)/m.width,v=(y-m.top)/m.height;
  Z.w=w=Math.max(fitW(),Math.min(2000,w));Z.img.style.width=w+'px';Z.img.style.height=w*ASP+'px';m=Z.img.getBoundingClientRect();
  b.scrollLeft+=m.left+u*w-x;b.scrollTop+=m.top+v*w*ASP-y}
function zoomPage(i){if(i<0||i>=N)return;Z.i=i;Z.img.src=PG[i].src;Z.img.alt=PG[i].alt;Z.of.textContent=dg(i+1)+' / '+dg(N);
  $('[data-z="-1"]',Z.d).disabled=i===0;$('[data-z="1"]',Z.d).disabled=i===N-1;Z.box.scrollTop=0;Z.box.scrollLeft=RTL?1e5:0;
  touched=1;cur=viewOf(i);anchor=i;draw();anchor=i}
function zoomOpen(i,from){
  if(T)end(false);ptr=null;zoomEl();Z.from=from||null;Z.tap=null;if(!Z.open){Z.open=true;Z.d.showModal();H.classList.add('bk-locked')}
  Z.w=fitW();Z.img.style.width=Z.w+'px';Z.img.style.height=Z.w*ASP+'px';zoomPage(i)}
function zoomAt(x,y,pinch){
  if(!ready)return;var f=frameXY({clientX:x,clientY:y}),q=pagesOf(cur),r=spread&&f[0]>pw,i=spread?(r?q.r:q.l):cur;if(i==null)i=firstOf(cur);
  var u=(f[0]-(r?pw:0))/pw,v=f[1]/ph;if(RTL)u=1-u;u=Math.max(0,Math.min(1,u));v=Math.max(0,Math.min(1,v));
  zoomOpen(i);if(pinch)return;var m=Z.img.getBoundingClientRect();size(bigW(),m.left+u*m.width,Math.min(m.top+v*m.height,Z.box.clientHeight*.9))}
function zoomBig(from){zoomOpen(anchor,from);size(bigW(),0,0);Z.box.scrollTop=0;Z.box.scrollLeft=RTL?1e5:0;Z.box.focus({preventScroll:true})}
function two(e){var a=e.touches[0],b=e.touches[1];return {d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}}
function pinchStart(e){if(e.touches.length!==2)return;e.preventDefault();if(!Z||!Z.open){var c=two(e);clearTimeout(tapT);tapT=0;zoomAt(c.x,c.y,1)}Z.pin={a:two(e),w:Z.w};Z.tap=null}
function pinchMove(e){if(!Z||!Z.pin||e.touches.length!==2)return;e.preventDefault();var c=two(e);Z.box.scrollLeft-=c.x-(Z.pin.x==null?Z.pin.a.x:Z.pin.x);Z.box.scrollTop-=c.y-(Z.pin.y==null?Z.pin.a.y:Z.pin.y);Z.pin.x=c.x;Z.pin.y=c.y;size(Z.pin.w*c.d/Z.pin.a.d,c.x,c.y)}
function pinchEnd(e){if(Z&&Z.pin&&e.touches.length<2){Z.pin=null;Z.down=null}}
if(ZOOM){view.classList.add('has-zoom');on(view,'touchstart',pinchStart,{passive:false});on(view,'touchmove',pinchMove,{passive:false});on(view,'touchend',pinchEnd);on(view,'touchcancel',pinchEnd)}
on(view,'pointerup',function(e){release(e,false)});
on(view,'pointercancel',function(e){release(e,true)});
on(view,'lostpointercapture',function(e){if(ptr&&ptr.moved&&e.pointerId===ptr.id)release(e,false)});
function peekAt(e){
  if(state==='anim'||state==='drag')return;
  var f=frameXY(e),q=pagesOf(cur),zone=Math.min(90,pw*.2),s=0,cy=null;
  var outR=spread?2*pw:pw,nearY=f[1]<zone?0:(f[1]>ph-zone?1:-1);
  if(nearY>=0){
    if(f[0]>outR-zone&&f[0]<=outR+8&&cur<views()-1&&(spread?q.r!=null:true))s=1;
    else if(spread&&f[0]<zone&&f[0]>=-8&&cur>0&&q.l!=null)s=-1;
    cy=nearY===1;
  }
  if(!s){if(state==='peek'&&T&&!T.out){var t=T;t.out=1;run(t.rest,200,0,function(){if(T===t)end(false)},'peek')}return}
  if(state==='peek'&&T&&!T.out&&T.dir===s&&(T.cy>0)===cy){if(!T.settled)return;var Lc=localXY(e);render([Math.min(pw-8,Lc[0]),Lc[1]]);return}
  if(T)end(false);
  if(!begin(s,cy))return;
  var C=T.C,t2=T;run([C[0]-pw*.12,C[1]+(cy?-1:1)*ph*.07],220,0,function(){t2.settled=1},'peek');
}
on(view,'pointerleave',function(){if(state==='peek'&&T&&!ptr&&!T.out){var t=T;t.out=1;run(t.rest,220,0,function(){if(T===t)end(false)},'peek')}});

on(ctl,'click',function(e){var b=e.target.closest('[data-go]');if(b){go(b.getAttribute('data-go')==='next'?1:-1);return}
  var fb=e.target.closest('[data-full]');if(fb){if(ZOOM&&!spread&&!isFull())zoomBig(fb);else toggleFull()}});
function bookNear(){var r=view.getBoundingClientRect();return r.width>0&&r.bottom>W.innerHeight*.25&&r.top<W.innerHeight*.75}
function key(e){
  if(typing(e.target)&&e.target!==scrub)return;
  var k=e.key,d=0;
  if(k==='ArrowRight')d=RTL?-1:1;else if(k==='ArrowLeft')d=RTL?1:-1;else if(k==='PageDown')d=1;else if(k==='PageUp')d=-1;
  else if(k==='Home'){e.preventDefault();jump(1);return}else if(k==='End'){e.preventDefault();jump(N);return}
  if(d&&e.target!==scrub){e.preventDefault();go(d)}
}
if(atIn){
  on(atIn,'keydown',function(e){if(e.key==='Enter'){e.preventDefault();var n=num(atIn.value);if(n)jump(n);atIn.select()}});
  on(atIn,'change',function(){var n=num(atIn.value);if(n)jump(n);else say()});
  on(atIn,'focus',function(){atIn.select()});
  on(atIn,'blur',function(){setTimeout(say,0)});
}
var sT=0;
if(scrub){on(scrub,'input',function(){clearTimeout(sT);var n=+scrub.value;sT=setTimeout(function(){jump(n)},90)})}

function toggleFull(){
  var on_=isFull();
  if(on_){if(fsEl()===box){(D.exitFullscreen||D.webkitExitFullscreen).call(D)}else{box.classList.remove('is-full');unlock();afterFull()}return}
  var req=box.requestFullscreen||box.webkitRequestFullscreen;
  if(req){try{var p=req.call(box);if(p&&p.catch)p.catch(function(){fallbackFull()})}catch(_){fallbackFull()}}else fallbackFull();
  track('report_full',{where:WHERE,id:RID});
}
function unlock(){if(!(Z&&Z.open)&&!INST.some(function(i){return i.box.classList.contains('is-full')}))H.classList.remove('rd-locked','bk-locked')}
function fallbackFull(){box.classList.add('is-full');H.classList.add('rd-locked','bk-locked');afterFull()}
var wasFull=false;
function afterFull(){var on_=isFull();box.classList.toggle('is-fs',on_);
  if(fullB){fullB.setAttribute('aria-pressed',String(on_));fullB.setAttribute('aria-label',fullB.getAttribute(on_?'data-l-off':'data-l-on')||(on_?L.full_exit:L.full))}
  if(on_!==wasFull||legacy){wasFull=on_;setTimeout(layout,60)}}

var mode=legacy?'scroll':'book',io=null,rv=null,seenPage=1;
function setMode(m,user){
  if(!legacy)return;
  if(m===mode&&!user)return;
  if(isFull()&&m==='scroll')toggleFull();
  var keep=m==='book'?seenPage:(anchor+1);
  mode=m;box.setAttribute('data-view',m);bk.hidden=m!=='book';
  $$('[data-view]',bar).forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-view')===m))});
  if(m==='book'){anchor=keep-1;layout()}
  else{
    var li=D.getElementById('page-'+keep);
    if(user&&li){var y=li.getBoundingClientRect().top+W.scrollY-tabH(60)-(bar.offsetHeight||0)-12;
      W.scrollTo(0,Math.max(0,y))}
    sayScroll();
  }
  if(user){store('zq3s.reader',m);track('report_view',{where:'reader',id:m})}
}
var lis=[];
function sayScroll(){if(mode!=='scroll'||!countEl)return;countEl.textContent=fill(tpl,dg(seenPage),dg(N))}

var ro=null,nio=null,rT=0;
if('ResizeObserver' in W){ro=new ResizeObserver(function(){
  if(dead||mode!=='book')return;var w=view.clientWidth;if(w===lastW)return;
  clearTimeout(rT);
  if(lastW<=0&&w>0){if(!T)layout();return}          // just shown: at once, so it never shows empty
  rT=setTimeout(function(){if(mode==='book'&&!T)layout()},120)});ro.observe(view)}
if(!near){
  if('IntersectionObserver' in W){nio=new IntersectionObserver(function(es){es.forEach(function(x){
    if(x.isIntersecting&&!near){near=true;nio.disconnect();nio=null;if(ready)prefetch()}})},{rootMargin:'100% 0px 100% 0px'});nio.observe(view)}
  else near=true;
}

var api={box:box,el:box,legacy:legacy,lang:AR?'ar':LANG,rtl:RTL,
  go:go,jump:jump,setMode:setMode,toggleFull:toggleFull,layout:layout,
  state:function(){return {mode:mode,spread:spread,cur:cur,views:views(),shown:shown(),page:shown()[0],total:N,pw:pw,ph:ph,
    turning:!!T,st:state,full:isFull(),ready:ready,near:near,lang:AR?'ar':LANG,rtl:RTL,id:RID}},
  begin:begin,render:render,end:end,T:function(){return T},
  _key:key,_near:bookNear,_view:view,_scrub:scrub,_active:function(){return mode==='book'&&ready&&!dead},
  _full:isFull,_afterFull:afterFull,_resize:function(){if(mode==='book'&&!T)layout()},
  destroy:function(){
    if(dead)return;
    if(isFull())toggleFull();
    if(Z){if(Z.open)Z.d.close();Z.d.remove()}clearTimeout(tapT);
    dead=1;cancelAnimationFrame(raf);clearTimeout(sayT);clearTimeout(sT);clearTimeout(rT);T=null;
    offs.forEach(function(f){f()});offs=[];
    if(ro)ro.disconnect();if(nio)nio.disconnect();if(io)io.disconnect();if(rv)rv.disconnect();
    var i=INST.indexOf(api);if(i>=0)INST.splice(i,1);
    if(built)built.parentNode&&built.parentNode.removeChild(built);
    else{view.innerHTML='';view.style.height='';if(ctl.__zqbuilt&&ctl.parentNode)ctl.parentNode.removeChild(ctl);
      if(view.__zqbuilt&&view.parentNode)view.parentNode.removeChild(view);bk.classList.remove('is-rtl','is-ltr','is-ar')}
    if(list&&!legacy){list.hidden=!!list.__zqhid;list.classList.remove('bk-src')}
    box.classList.remove('bk-host','is-full','is-fs','js-reveal');unlock();
    if(box.zqbook===api)try{delete box.zqbook}catch(_){box.zqbook=undefined}
    if(W.__book===api.__legacyApi)try{delete W.__book}catch(_){W.__book=undefined}
  }};
INST.push(api);box.zqbook=api;

if(legacy){
  lis=$$('li',list);
  if('IntersectionObserver' in W){
    if(!RM){box.classList.add('js-reveal');
      rv=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');rv.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.04});
      lis.forEach(function(li,i){li.style.setProperty('--tilt',(i%2?1.6:-1.6)+'deg');rv.observe(li)})}
    io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var n=lis.indexOf(x.target)+1;if(n>0){seenPage=n;sayScroll()}}})},{rootMargin:'-45% 0px -50% 0px'});
    lis.forEach(function(li){io.observe(li)});
  }
  on(bar,'click',function(e){var b=e.target.closest('[data-view]');if(b)setMode(b.getAttribute('data-view'),true)});
  var m0=/^#page-(\d+)$/.exec(W.location.hash||'');
  if(m0){seenPage=Math.max(1,Math.min(N,+m0[1]))}
  anchor=seenPage-1;
  bar.hidden=false;
  var pref=store('zq3s.reader');
  var startScroll=pref==='scroll';
  var qv=null;try{qv=new URLSearchParams(W.location.search).get('view')}catch(_){}
  if(qv==='book'||qv==='scroll')startScroll=qv==='scroll';
  if(startScroll){mode='book';setMode('scroll')}else{setMode('book')}
  if(m0&&startScroll){var li0=D.getElementById('page-'+seenPage);if(li0)li0.scrollIntoView()}
  if((qv==='book'||qv==='scroll')&&!(m0&&startScroll)){
    W.scrollTo(0,Math.max(0,box.getBoundingClientRect().top+W.scrollY-tabH(60)-8))}
  api.__legacyApi={go:go,jump:jump,setMode:setMode,state:function(){return {mode:mode,spread:spread,cur:cur,views:views(),shown:shown(),pw:pw,ph:ph,turning:!!T,st:state}},
    begin:begin,render:render,end:end,T:function(){return T}};
  if(!W.__book)W.__book=api.__legacyApi;
}else{
  var st0=+cfg.start||1;
  if(HASH){var mh=/^#page-(\d+)$/.exec(W.location.hash||'');if(mh)st0=+mh[1]}
  anchor=Math.max(1,Math.min(N,st0|0))-1;
  bk.hidden=false;
  layout();
}
return api;
}

function pick(){
  var live=INST.filter(function(i){return i._active()});if(!live.length)return null;
  var i,a=D.activeElement;
  for(i=0;i<live.length;i++)if(live[i]._full())return live[i];
  for(i=0;i<live.length;i++)if(a&&a!==D.body&&live[i].box.contains(a))return live[i];
  var best=null,bd=1e9,cy=W.innerHeight/2,cx=W.innerWidth/2;
  live.forEach(function(b){if(!b._near())return;var r=b._view.getBoundingClientRect(),
    dy=(r.top+r.bottom)/2-cy,dx=(r.left+r.right)/2-cx,d=dx*dx+dy*dy;if(d<bd){bd=d;best=b}});
  return best;
}
D.addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
  if(e.key==='Escape'){var f=INST.filter(function(i){return i._active()&&i.box.classList.contains('is-full')});
    if(f.length){f[f.length-1].toggleFull();return}}
  var b=pick();if(!b)return;
  if(typing(e.target)&&e.target!==b._scrub)return;
  b._key(e);
});
function fsChange(){INST.slice().forEach(function(i){i._afterFull()})}
D.addEventListener('fullscreenchange',fsChange);D.addEventListener('webkitfullscreenchange',fsChange);
var rz=0;W.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){INST.forEach(function(i){i._resize()})},120)});
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){INST.forEach(function(i){i._resize()})});

function readCfg(el){
  var c={},a=function(n){return el.getAttribute('data-'+n)};
  var p=json(a('pages'));if(p&&p.length)c.pages=p;
  if(a('lang'))c.lang=a('lang');
  if(a('rtl')!=null)c.rtl=a('rtl')!=='false';
  if(a('start'))c.start=+a('start');
  if(a('hash')!=null)c.hash=a('hash')!=='false';
  if(a('max-height'))c.maxHeight=a('max-height');
  var lb=json(a('labels'));if(lb)c.labels=lb;
  if(a('id'))c.id=a('id');
  if(a('where'))c.where=a('where');
  if(a('track')==='false')c.track=false;
  return c;
}
function mount(el,cfg){
  if(typeof el==='string')el=D.querySelector(el);
  if(!el||el.nodeType!==1)return null;
  if(el.zqbook)return el.zqbook;
  var c=readCfg(el),k;if(cfg)for(k in cfg)if(cfg[k]!==undefined)c[k]=cfg[k];
  return make(el,c);
}
function scan(root){
  root=root||D;var out=[];
  $$('[data-reader]',root).forEach(function(el){var b=mount(el);if(b)out.push(b)});
  $$('[data-zqbook]',root).forEach(function(el){var b=mount(el);if(b)out.push(b)});
  return out;
}
W.ZQBook={mount:mount,scan:scan,all:function(){return INST.slice()},version:VERSION,labels:WORDS};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){scan()});else scan();
})();

(() => {
const BOOT = JSON.parse(document.getElementById('sw').textContent), HASH = window.SWH, REVIEW = false, send = window.ZQ3S_ANALYTICS.send, onDocument = document.addEventListener.bind(document);
'use strict';
const RF = (() => {
const TIMING={ // seconds
  intro:1.7,        // the question, both names level on the start line
  steady:.72,       // from one gate to the next while the lead holds
  dark:.80,         // an unproven month: lights out, gate stays dark
  change:1.50,      // the gate where the lead changes, counted from the gate before it
  after:.55,        // extra air after a change before the next gate
  finish:2.8,       // the ending picture
  dip:[-.78,-.50],  // the chaser drops back a little: the breath before
  swing:[-.50,0],   // out and past, ease in (slow, then fast)
  drop:[-.16,.46],  // the old leader falls to the step, with a small overshoot
  flip:[0,.34],     // gate and stands take the new color
  slow:.50,kick:1.75 // world speed just before, and just after
};
const STEP=1;  // the only distance there is: one step, the same in every month of every race
const ENDINGS=['winner','order','top_two','too_close'];
const bad=m=>{throw new Error('REFUSED: '+m)};
function read(file,{master=false}={}){
  const F=typeof file=='string'?JSON.parse(file):file;if(master&&F.made_up!==false)bad('made-up names cannot go into a master');
  const free=F.made_up===true,N=new Map(F.names.map(n=>[n.id,n])),name=(id,w)=>N.has(id)||bad(`${w}: no name with id "${id}"`),need=(r,w)=>free||r.clear_id||bad(`${w} has no clear_id`);
  if(N.size!=F.names.length)bad('two names share an id');
  for(const r of F.races||[]){const w='race '+r.id;need(r,w);if(!ENDINGS.includes(r.ending))bad(`${w}: ending "${r.ending}"`);
    const all=field(r);if(new Set(all).size!=all.length)bad(w+': a name is listed twice');all.forEach(i=>name(i,w));if(all.length<2)bad(w+' has fewer than two names');
    if(r.ending=='winner'&&(!r.first||r.second))bad(w+': "winner" needs first, and second must be null');if(r.ending=='order'&&(!r.first||!r.second))bad(w+': "order" needs first and second');
    if(r.ending=='too_close'&&(r.first||r.second))bad(w+': "too_close" may not name a first or second');if(r.ending=='top_two'&&(!r.first||!r.second))bad(w+': "top_two" needs its two names in first and second (they are drawn level)');
    if(r.covered&&!['winner','order'].includes(r.ending))bad(w+': a cloth needs a proven first');
    const seen=new Set;for(const m of r.months||[]){if(!(m.month>=1&&m.month<=12)||seen.has(m.month))bad(`${w}: month ${m.month}`);seen.add(m.month);if(m.leader!=null){all.includes(m.leader)||bad(`${w}, month ${m.month}: "${m.leader}" is not in this race`)}}
    if(r.asks){if(r.asks.length!=2||!r.asks.every(i=>all.includes(i)))bad(w+': asks must hold two names of this race');if(r.covered&&!r.asks.includes(r.first))bad(w+': the covered name is not in its own question')}}
  const used=new Set;for(const s of F.podium?.steps||[]){const w='step '+s.places;need(s,w);if(!['1','2','3','1,2','2,3'].includes(String(s.places)))bad(w);if(s.names.length!=s.places.length)bad(w+': names and places do not match');s.places.forEach(p=>used.has(p)?bad(`place ${p} is given twice`):used.add(p));s.names.forEach(i=>name(i,w))}
  for(const m of F.podium?.mentions||[]){name(m.name,'mention');need(m,'mention '+m.name)}
  return{...F,name:id=>N.get(id)}}
const field=r=>[r.first,r.second,...(r.pack||[])].filter(Boolean);
const lanes=(F,r)=>{const f=field(r);return F.names.map(n=>n.id).filter(i=>f.includes(i))};
const TURN=3.6; // seconds for a full turn
const table=r=>r.ending=='too_close'?field(r):r.ending=='top_two'?[r.first,r.second]:[];
const finish=r=>Object.fromEntries(field(r).map(i=>[i,r.ending=='too_close'?0:r.ending=='winner'?(i==r.first?0:1):r.ending=='top_two'?(i==r.first||i==r.second?0:2):i==r.first?0:i==r.second?1:2]));
function plan(r,cues={}){const T=TIMING,L=Array(13).fill(null);(r.months||[]).forEach(m=>L[m.month]=m.leader);const g=[];let t=T.intro,prev=null,prevChange=false;
  for(let m=1;m<=12;m++){const lead=L[m],change=!!(lead&&prev&&lead!=prev);t+=(change?T.change:lead?T.steady:T.dark)+(prevChange&&!change?T.after:0);if(m==1)t=T.intro+.75;if(cues[m]!=null){if(g.length&&cues[m]<g[g.length-1].t+.3)bad('month cues too close: '+m);t=cues[m]}
    g.push({month:m,t,lead,change,back:!!(lead&&!prev&&m>1),from:change?prev:null});prevChange=change;prev=lead}
  return{gates:g,finish:t+1.0,end:t+1.0+T.finish}}
const cl=(v)=>Math.max(0,Math.min(1,v)),seg=(t,[a,b],o)=>cl((t-o-a)/(b-a)),sm=u=>u*u*(3-2*u);
function place(r,P,id,t){const T=TIMING,G=P.gates,fin=finish(r)[id];
  let i=-1;while(i<11&&G[i+1].t<=t)i++;const now=i>=0?G[i]:null,nx=i<11?G[i+1]:null,back=g=>g.lead==id?0:STEP;
  let z=now?(now.lead?back(now):null):0;let out=0;
  if(now&&now.change&&(now.from==id)&&t<now.t+T.drop[1]){const u=seg(t,T.drop,now.t);z=STEP*(sm(u)+.16*Math.sin(Math.PI*u)*u)}
  if(!now&&G[0].lead)z=back(G[0])*sm(cl((t-G[0].t+.6)/.6));
  if(nx&&nx.change){if(nx.lead==id){const d=sm(seg(t,T.dip,nx.t)),u=seg(t,T.swing,nx.t),e=Math.pow(u,2.2);z=(STEP+.22*d)*(1-e);out=Math.sin(Math.PI*Math.pow(u,.8))}else if(nx.from==id&&t>nx.t+T.drop[0]){const u=seg(t,T.drop,nx.t);z=STEP*(sm(u)+.16*Math.sin(Math.PI*u)*u)}}
  let turn=0;const tb=table(r);
  if(t>=P.finish-.7){const u=sm(cl((t-P.finish+.7)/.7));let f=fin;if(tb.includes(id)){const k=tb.indexOf(id),l=G.reduce((a,g)=>g.lead||a,null),k0=Math.max(0,tb.indexOf(l)),th=2*Math.PI*((k-k0)/tb.length+Math.max(0,t-P.finish+.35)/TURN),a=tb.length==2?th+.17*Math.sin(4*th):th; /* two names: quick where one would cover the other or stand level, slow where both read */f=STEP*(.5-.5*Math.cos(a));turn=Math.sin(a)*u}z=z==null?f:z+(f-z)*u}
  return z==null?null:{back:z,out,turn}}
function light(P,t){const G=P.gates;let a=1;for(let i=0;i<12;i++){if(G[i].lead)continue;const n=G.slice(i+1).find(g=>g.lead),end=n?n.t:P.finish-.7;a=Math.min(a,Math.max(1-cl((t-(G[i].t-.42))/.22),cl((t-end+.02)/.14)))}return a}

return { read, plan, place, light, lanes, field, finish, table, TIMING, TURN }; })();
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const B = BOOT, AR = B.lang === 'ar', COPY = B.copy, MON = B.months, CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, INK = '#171610', IVORY = '#FBF7E9', GOLD = '#E3AE45', NIGHT = '#22323F';
const dig = s => AR ? String(s).replace(/(https?:\/\/\S+|[0-9]*[A-Za-z][A-Za-z0-9.&'_\/@:-]*(?: [0-9]+(?:\.[0-9]+)?(?![0-9]))?)|[0-9]+(?:[.,][0-9]+)*/g, (m, keep) => keep ? m : m.replace(/[0-9.,]/g, c => c === '.' ? '٫' : c === ',' ? '٬' : '٠١٢٣٤٥٦٧٨٩'[c])) : String(s);
const t = (id, kw) => { let s = COPY[id]; if (s === undefined) throw Error('no string ' + id); for (const k in kw || {}) s = s.replaceAll('{' + k + '}', () => typeof kw[k] === 'number' ? dig(kw[k]) : kw[k]); return s; };
const tn = (id, n) => t(id + '.' + (n === 1 ? 'one' : n === 2 ? 'two' : n % 100 >= 3 && n % 100 <= 10 ? 'few' : 'many'), { n });
const el = (tag, at = {}, ...kids) => { const e = document.createElement(tag); for (const k in at) { if (k === 'on') for (const n in at.on) e.addEventListener(n, at.on[n]); else if (k === 'class') e.className = at[k]; else if (at[k] === true) e.setAttribute(k, ''); else if (at[k] !== false && at[k] != null) e.setAttribute(k, at[k]); } e.append(...kids.filter(x => x != null)); return e; };
const NM = B.names, nameOf = i => NM[i].n, nameIn = i => NM[i].m || NM[i].n, PAIR = Object.fromEntries(B.pairs.map(p => [p.i, p])), letter = i => NM[i].t ? nameOf(i) : nameOf(i).replace(/^ال/, '')[0].toUpperCase();
const tile = (i, cls = '') => NM[i].logo && !NM[i].t ? el('img', { class: 'lg ' + cls, src: NM[i].logo, width: 96, height: 68, alt: '', decoding: 'async' }) : (() => { const e = el('span', { class: 'lg letter ' + (NM[i].t ? 'type ' : '') + cls, 'aria-hidden': 'true' }, NM[i].t ? el('i', {}, letter(i)) : letter(i)); e.style.background = NM[i].c; return e; })(), tiles = s => el('span', { class: 'lgs' }, ...s.map(i => tile(i)));
const once = (() => { const o = {}; return (k, f) => { if (!o[k]) { o[k] = 1; f(); } }; })();
const near = (e, f, m = '500px') => { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: m }); io.observe(e); };
const goTo = (e, block = 'start') => e.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block });
const answered = e => e.dispatchEvent(new Event('sw:answered', { bubbles: true }));
const clearBar = e => { const b = $('#consent'); if (!e || !b || b.hidden) return; const r = e.getBoundingClientRect(), q = (e.closest('.cq, .race, .game') || e).getBoundingClientRect(), d = r.bottom + 14 - b.getBoundingClientRect().top; if (d > 0 && q.top < innerHeight && r.bottom > 0) scrollBy({ top: d, behavior: CALM ? 'auto' : 'smooth' }); };
const HUB = REVIEW || 'https://zq3s.com' + B.root;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)), shade = (h, f) => { const c = rgb(h), q = f < 1 ? [23, 22, 16] : [251, 247, 233], u = Math.abs(1 - f); return `rgb(${c.map((v, k) => Math.round(mix(v, q[k], u))).join()})`; };
const lum = h => { const f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, c = rgb(h).map(f); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }, inkOn = h => (lum(h) + .05) / (lum(INK) + .05) > (lum(IVORY) + .05) / (lum(h) + .05) ? INK : IVORY;
const FF = AR ? '"ZQ3S Madani", "Space Grotesk", sans-serif' : '"Space Grotesk", "ZQ3S Madani", sans-serif';
const pic = (m => s => m[s] = m[s] || new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete m[s]; no(Error('picture')); }; i.src = s; }))({}), LOGO = {};
const logos = ids => Promise.all(ids.map(async i => { if (NM[i].logo) LOGO[i] = await pic(NM[i].logo); })).catch(() => {});
const sharp = (c, draw) => { const g = c.getContext('2d'); const fit = () => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w) return false; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } g.setTransform(d, 0, 0, d, 0, 0); return true; }; const go = () => { if (fit()) { g.clearRect(0, 0, c.clientWidth, c.clientHeight); draw(g, c.clientWidth, c.clientHeight); } }; new ResizeObserver(go).observe(c); return go; };
function medal(g, i, x, y, r, o = {}) {
  const c = NM[i].c, sq = o.sq ?? 1; g.save(); g.globalAlpha = o.a ?? 1; g.translate(x, y); g.rotate(o.rot || 0); g.scale(sq, 1);
  g.lineWidth = Math.max(2, r * .075); g.strokeStyle = INK; g.fillStyle = shade(c, .62); g.beginPath(); g.arc(0, r * .09, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, r * .955, 0, 7); g.clip(); g.fillStyle = 'rgba(251,247,233,.3)'; g.beginPath(); g.moveTo(-r, r * .1); g.lineTo(r * .1, -r); g.lineTo(r * .5, -r); g.lineTo(-r, r * .5); g.fill(); g.restore();
  g.fillStyle = '#FFFDF6'; g.lineWidth = Math.max(1.5, r * .05); g.beginPath(); g.arc(0, 0, r * .74, 0, 7); g.fill(); g.stroke();
  const L = LOGO[i]; if (L) { g.save(); g.beginPath(); g.arc(0, 0, r * .72, 0, 7); g.clip(); const h = NM[i].f ? r * 1.48 : r * 1.42 * L.height / L.width, w = h * L.width / L.height; g.drawImage(L, -w / 2, -h / 2, w, h); g.restore(); } else { g.fillStyle = INK; let px = r * .9; g.font = `700 ${px}px ${FF}`; const tw = g.measureText(letter(i)).width; if (tw > r * 1.3) g.font = `700 ${px *= r * 1.3 / tw}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter(i), 0, r * .05); }
  g.restore();
}
const norm = s => s.toLowerCase().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N} ]/gu, '').trim();
const keysOf = i => [...new Set(NM[i].s.flatMap(s => { const n = norm(s); return [n, n.replace(/^ال/, ''), n.replace(/^the /, '')]; }))], KEY = Object.fromEntries(Object.keys(NM).map(i => [i, keysOf(i)]));
const hit = (i, q) => { const f = w => w && KEY[i].some(k => k.startsWith(w) || k.split(' ').some(y => y.startsWith(w)) || (w.length > 2 && k.includes(w))); return !q || f(q) || (q.length > 3 && /^[ولبكف]/.test(q) && (f(q.slice(1)) || f(q.slice(1).replace(/^(ال|ل)/, '')))); };

const Cloth = (() => {
  const N = 29, C0 = (N - 1) / 2, W = 4.7, D = W / (N - 1), idx = (i, j) => j * N + i, R = .98, CY = 1.62, links = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { if (i < N - 1) links.push([idx(i, j), idx(i + 1, j), D]); if (j < N - 1) links.push([idx(i, j), idx(i, j + 1), D]); if (i < N - 1 && j < N - 1) { links.push([idx(i, j), idx(i + 1, j + 1), D * Math.SQRT2]); links.push([idx(i + 1, j), idx(i, j + 1), D * Math.SQRT2]); } if (i < N - 2) links.push([idx(i, j), idx(i + 2, j), D * 2, .25]); if (j < N - 2) links.push([idx(i, j), idx(i, j + 2), D * 2, .25]); }
  const bump = (P, o) => { for (let k = 0; k < P.length; k += 3) { let x = P[k], y = P[k + 1] - CY, z = P[k + 2];
      const e = (x / (R + .06)) ** 2 + (y / (R + .06)) ** 2 + (z / .5) ** 2; if (e < 1) { const u = 1 / Math.sqrt(e || 1e-6); P[k] = x * u; P[k + 1] = CY + y * u; P[k + 2] = z * u; o[k] = mix(o[k], P[k], .5); o[k + 2] = mix(o[k + 2], P[k + 2], .5); }
      const bx = 1.02, bz = .62, by = .62; if (P[k + 1] < by && Math.abs(P[k]) < bx && Math.abs(P[k + 2]) < bz) { const dy = by - P[k + 1], dx = bx - Math.abs(P[k]), dz = bz - Math.abs(P[k + 2]); if (dy < dx && dy < dz) P[k + 1] = by; else if (dx < dz) P[k] = Math.sign(P[k]) * bx; else P[k + 2] = Math.sign(P[k + 2]) * bz; }
      if (P[k + 1] < .02) { P[k + 1] = .02; o[k] = mix(o[k], P[k], .7); o[k + 2] = mix(o[k + 2], P[k + 2], .7); } } };
  const step = (P, o, f, solid, it = 9) => { for (let k = 0; k < P.length; k += 3) for (let a = 0; a < 3; a++) { const v = (P[k + a] - o[k + a]) * .975; o[k + a] = P[k + a]; P[k + a] += v + (a === 1 ? -.0042 : 0); } if (f) f(P, o);
    for (let n = 0; n < it; n++) { for (const [p, q, d, s = 1] of links) { const a = p * 3, b = q * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, m = (l - d) / l * .5 * s; P[a] += x * m; P[a + 1] += y * m; P[a + 2] += z * m; P[b] -= x * m; P[b + 1] -= y * m; P[b + 2] -= z * m; } if (solid && n % 3 === 2) bump(P, o); } };
  let rest = null; const settled = () => { if (rest) return rest; const P = new Float32Array(N * N * 3); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = idx(i, j) * 3, a = .42, x = (i / (N - 1) - .5) * W, z = (j / (N - 1) - .5) * W; P[k] = x * Math.cos(a) - z * Math.sin(a); P[k + 1] = CY + R + .1 + .02 * Math.sin(i * 1.7) * Math.cos(j * 1.3); P[k + 2] = x * Math.sin(a) + z * Math.cos(a); } const o = P.slice(), hold = []; for (let i = C0 - 3; i <= C0 + 3; i++) hold.push(idx(i, C0) * 3); const X = hold.map(k => [P[k], P[k + 2]]); const pin = P => hold.forEach((k, n) => { P[k] = X[n][0]; P[k + 2] = X[n][1]; }); for (let n = 0; n < 300; n++) { step(P, o, pin, true, 9); pin(P); } return rest = P; };
  const L = (() => { const v = [-.48, .7, .62], l = Math.hypot(...v); return v.map(x => x / l); })(), TONES = [.56, .72, .88, 1, 1.16];
  const eye = (w, h) => { const u = Math.min(h / 3.55, w / 3.9); return (x, y, z) => { const s = 7.5 / (7.5 - z); return [w / 2 + x * s * u, h * .915 - (y - z * .16) * s * u, s * u]; }; };
  function sheet(g, P, look, col) {
    const n = N * N, V = new Array(n), Q = new Float32Array(n); for (let k = 0; k < n; k++) V[k] = look(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = idx(Math.max(0, i - 1), j) * 3, b = idx(Math.min(N - 1, i + 1), j) * 3, c = idx(i, Math.max(0, j - 1)) * 3, d = idx(i, Math.min(N - 1, j + 1)) * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = (Math.hypot(nx, ny, nz) || 1) * (nz < 0 ? -1 : 1); Q[idx(i, j)] = (nx * L[0] + ny * L[1] + nz * L[2]) / l; }
    const F = []; for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = idx(i, j), b = idx(i + 1, j), c = idx(i + 1, j + 1), d = idx(i, j + 1); F.push([P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2] + P[d * 3 + 2], a, b, c, d]); }
    F.sort((p, q) => p[0] - q[0]); const path = f => { g.moveTo(V[f[1]][0], V[f[1]][1]); for (let k = 2; k < 5; k++) g.lineTo(V[f[k]][0], V[f[k]][1]); g.closePath(); }, T = TONES.map(f => shade(col, f)), tone = q => q < -.05 ? 0 : q < .28 ? 1 : q < .6 ? 2 : q < .9 ? 3 : 4, M = 3;
    g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); F.forEach(path); g.stroke();
    for (const [, a, b, c, d] of F) { const A = V[a], E = V[b], G = V[c], H = V[d], qs = [Q[a], Q[b], Q[c], Q[d]], ts = qs.map(tone), at = (x, y, z) => (A[z] * (1 - x) + E[z] * x) * (1 - y) + (H[z] * (1 - x) + G[z] * x) * y, one = ts.every(t => t === ts[0]), m = one ? 1 : M; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const u = (x + .5) / m, v = (y + .5) / m; g.fillStyle = g.strokeStyle = T[one ? ts[0] : tone((qs[0] * (1 - u) + qs[1] * u) * (1 - v) + (qs[3] * (1 - u) + qs[2] * u) * v)]; g.lineWidth = 1; g.beginPath(); g.moveTo(at(x / m, y / m, 0), at(x / m, y / m, 1)); g.lineTo(at((x + 1) / m, y / m, 0), at((x + 1) / m, y / m, 1)); g.lineTo(at((x + 1) / m, (y + 1) / m, 0), at((x + 1) / m, (y + 1) / m, 1)); g.lineTo(at(x / m, (y + 1) / m, 0), at(x / m, (y + 1) / m, 1)); g.closePath(); g.fill(); g.stroke(); } }
    g.strokeStyle = shade(col, .5); g.lineWidth = 2; for (const e of [k => idx(k, 0), k => idx(k, N - 1), k => idx(0, k), k => idx(N - 1, k)]) for (let k = 0; k < N - 1; k++) { const a = e(k), b = e(k + 1); if (P[a * 3 + 2] + P[b * 3 + 2] > .5) { g.beginPath(); g.moveTo(V[a][0], V[a][1]); g.lineTo(V[b][0], V[b][1]); g.stroke(); } }
  }
  function set(g, w, h, look, col, win, u, time, im, away = 0) {
    g.fillStyle = NIGHT; g.fillRect(0, 0, w, h); const [cx, cy, s] = look(0, CY, 0); if (im && u > 0) { const k = Math.max(w / im.width, h / im.height), W = im.width * k, H = im.height * k; g.globalAlpha = u; g.drawImage(im, (w - W) / 2, (h - H) * .4, W, H); g.globalAlpha = 1; } else if (u > 0) { g.save(); g.translate(cx, cy); g.rotate(time * .00012); g.globalAlpha = u; const q = Math.hypot(w, h); for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, q * Math.min(1, u * 1.1), k * Math.PI / 7, (k + .5) * Math.PI / 7); g.fillStyle = k % 2 ? GOLD : '#C7684C'; g.fill(); } g.globalAlpha = 1; g.restore(); }
    if (away >= 1) return; g.save(); g.translate(0, away * h * .5); if (im) g.globalAlpha = 1 - u * .15; const y0 = look(0, 0, -.9)[1]; g.fillStyle = shade(u > 0 && NM[win[0]]?.ph ? '#5E4A30' : '#4A7391', .55); g.fillRect(0, y0, w, h - y0); g.fillStyle = INK; g.fillRect(0, y0 - 2, w, 4); g.fillStyle = 'rgba(23,22,16,.42)'; g.beginPath(); const f = look(0, 0, .1); g.ellipse(f[0], f[1] + s * .06, s * 1.9, s * .24, 0, 0, 7); g.fill();
    const a = look(-.95, .6, .5), b = look(.95, 0, .5), c = look(-.95, .6, -.5), d = look(.95, .6, -.5); g.lineWidth = 4; g.strokeStyle = INK; g.lineJoin = 'round'; g.fillStyle = '#E7DBC3'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.lineTo(b[0], a[1]); g.closePath(); g.fill(); g.stroke(); g.fillStyle = IVORY; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore();
  }
  class View {
    constructor(c, col, win) { this.c = c; this.col = col; this.win = win; this.state = 'on'; this.u = 0; this.t0 = 0; this.raf = 0; this.awake = 0; this.draw = sharp(c, (g, w, h) => this.paint(g, w, h));
      if (NM[win[0]].ph) near(c, () => pic(NM[win[0]].ph).then(i => { this.im = i; this.draw(); }, () => {}), '700px'); near(c, () => { this.P = settled().slice(); this.o = this.P.slice(); this.ready = true; this.draw(); }, '700px');
      if (!CALM) c.addEventListener('pointermove', e => { if (this.state !== 'on' || !this.P) return; const r = c.getBoundingClientRect(), look = eye(r.width, r.height), x = e.clientX - r.left, y = e.clientY - r.top, dx = cl(e.movementX || 0, -14, 14), dy = cl(e.movementY || 0, -14, 14); for (let k = 0; k < this.P.length; k += 3) { const v = look(this.P[k], this.P[k + 1], this.P[k + 2]), q = Math.hypot(v[0] - x, v[1] - y) / 46; if (q < 1 && this.P[k + 2] > -.1) { this.P[k] += dx * .0011 * (1 - q); this.P[k + 1] -= dy * .0009 * (1 - q); this.P[k + 2] += .012 * (1 - q); } } this.awake = 90; this.wake(); }); }
    wake() { if (!this.raf) this.raf = requestAnimationFrame(x => this.tick(x)); }
    off() { if (this.state !== 'on') return Promise.resolve(); if (!this.P) { this.P = settled().slice(); this.o = this.P.slice(); } if (CALM) { this.state = 'done'; this.u = 1; this.draw(); return Promise.resolve(); } this.state = 'off'; this.n = 0; this.P0 = this.P.slice(); this.wake(); return new Promise(ok => { this.told = ok; }); }
    on() { this.state = 'on'; this.u = 0; this.P = settled().slice(); this.o = this.P.slice(); this.draw(); }
    tick(now) {
      this.raf = 0; const dt = this.last ? cl(now - this.last, 0, 50) : 16; this.last = now; this.acc = Math.min(50, (this.acc || 0) + dt); let go = false;
      while (this.acc >= 16) { this.acc -= 16;
        if (this.state === 'on' && this.awake > 0) { this.awake--; step(this.P, this.o, null, true, 5); go = true; }
        if (this.state === 'off') { const n = ++this.n, s = AR ? -1 : 1; step(this.P, this.o, (P, o) => { for (let j = C0 - 5; j <= C0 + 5; j++) for (let i = C0 - 5; i <= C0 + 5; i++) { const k = idx(i, j) * 3, f = 1 - Math.hypot(i - C0, j - C0) / 6; if (f <= 0) continue; const v = n < 9 ? -.004 : .011 + n * .0021; P[k + 1] += v * f; P[k] += s * (n < 9 ? 0 : .003 + n * .0011) * f; P[k + 2] += n < 9 ? 0 : .010 * f; } if (n > 13) for (let k = 0; k < P.length; k += 3) { P[k + 1] += .0009 * n; P[k] += s * .00042 * n; } }, n < 16, 6); if (n === 22) { this.told?.(); this.told = null; this.t0 = now; } this.u = cl((n - 16) / 16); if (n > 78) { this.state = 'done'; } } }
      this.spin = this.state !== 'on' ? now : 0; this.draw(); if (go || this.state === 'off' || this.awake > 0 || (this.state === 'done' && now - this.t0 < 5200)) this.wake(); else this.last = 0;
    }
    paint(g, w, h) {
      if (!this.ready) return; const look = eye(w, h), t = this.t0 ? Math.max(0, (this.last || this.t0) - this.t0) : 0; const z = this.im && this.state !== 'on' ? CALM ? 1 : cl((t - 1500) / 600) : 0, away = z * z * (3 - 2 * z); set(g, w, h, look, this.col, this.win, this.u, t, this.im, away);
      if (this.state !== 'on') { const v = look(0, CY, 0), q = CALM ? 1 : t / 1000, k = this.win.length, r = v[2] * R * (k > 1 ? .72 : 1), hop = CALM ? 0 : Math.max(0, Math.sin(Math.min(1, q / .42) * Math.PI)) * .16, sq = CALM || q > 1.05 ? 1 : Math.cos(q / 1.05 * Math.PI * 2 * (1 - .25 * q)) || .02; this.win.forEach((i, n) => medal(g, i, mix(v[0] + (n - (k - 1) / 2) * r * 1.75, AR ? w - r * .5 - 16 : r * .5 + 16, away), mix(v[1] - hop * v[2] + (k > 1 ? v[2] * R * .28 : 0), h - r * .5 - 18, away), r * (1 - .5 * away), { sq: Math.abs(sq) < .06 ? .06 : Math.abs(sq) })); }
      if (this.P && this.state !== 'done') sheet(g, this.P, look, this.col);
    }
  }
  return { View, still(g, w, h, col) { const look = eye(w, h); set(g, w, h, look, col, [], 0, 0); sheet(g, settled(), look, col); } };
})();

class Scene {
  constructor(r, ids) {
    this.r = r; this.ids = ids; const P = this.P = RF.plan(r, Scene.quick(r)), G = P.gates, lit = G.filter(q => q.lead), last = lit[lit.length - 1]; this.pair = r.ending === 'top_two' ? RF.table(r) : []; this.won = ['winner', 'order', 'year'].includes(r.ending) || (this.pair.length > 0 && !CALM); this.level = !this.won;
    this.stops = lit.map(q => ({ m: q.month, t: q.t + .34 })); this.last = last.t; this.end = P.finish + .7;
    const K = [[0, 15 - G[0].t * 14], ...G.map((q, i) => [q.t, 15 * (i + 1)]), [P.finish, 195], [P.end, 197]], d = K.slice(1).map((k, i) => (k[1] - K[i][1]) / (k[0] - K[i][0])), s = K.map((_, i) => i === 0 ? d[0] : i === K.length - 1 ? .5 : 2 / (1 / d[i - 1] + 1 / d[i]));
    this.flown = t => { t = cl(t, 0, P.end); let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, v = 1 - u; return v * v * (1 + 2 * u) * K[i][1] + u * v * v * h * s[i] + u * u * (3 - 2 * u) * K[i + 1][1] - u * u * v * h * s[i + 1]; };
    this.dots = Array.from({ length: 170 }, (_, k) => { const q = a => { const v = Math.sin((k + 1) * a) * 43758.5; return v - Math.floor(v); }; return [k % 2 ? 1 : -1, Math.floor(q(12.9) * 6), q(78.2) * 60, q(3.7)]; }); this.stars = Array.from({ length: 46 }, (_, k) => [(k * .618034) % 1, (k * .7548) % 1, k % 5 ? 1 : 1.8]);
  }
  static quick(r) { const G = RF.plan(r).gates, o = {}; let cut = 0; G.forEach((q, k) => { if (k && !q.lead && !G[k - 1].lead) cut += .38; if (cut) o[q.month] = q.t - cut; }); return o; }
  light(t) { return RF.light(this.P, t); }
  where(i, t) { const f = this.P.finish - .71; if (!this.level || t <= f) return RF.place(this.r, this.P, i, t); const q = RF.place(this.r, this.P, i, f), u = cl((t - f) / .7), v = u * u * (3 - 2 * u); return { back: q ? q.back * (1 - v) : 0, out: 0, turn: 0 }; }
  table(t) { const u = cl((t - this.P.finish + .7) / .7); return this.pair.length && this.won ? u * u * (3 - 2 * u) : 0; }
  lead(t) { let q = null; for (const g of this.P.gates) if (g.t <= t) q = g; return q; }
  paint(g, w, h, t, time) {
    const n = this.ids.length, F = 9, u = Math.min(h / 5.1, w / (n > 2 ? 9.4 : 6.8)), hy = h * .33, H = h * .47 / u, s = this.flown(t), li = this.light(t), at = (x, y, z) => { const k = F / Math.max(.35, F - z); return [w / 2 + x * k * u, hy + (H - y) * k * u, k * u]; }, q = this.lead(t), fin = t > this.P.finish - .1, col = fin ? GOLD : q && q.lead ? NM[q.lead].c : null;
    g.fillStyle = '#16232E'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(251,247,233,.75)'; for (const [x, y, r] of this.stars) g.fillRect(x * w, y * hy, r, r);
    for (const [sd, row, z0, p] of this.dots) { const z = 4 - ((z0 + s * -1) % 60 + 60) % 60, v = at(sd * (6.6 + row * .95), .9 + row * .62, z); if (v[0] < -8 || v[0] > w + 8) continue; g.globalAlpha = col ? .25 + .75 * li : .4; g.fillStyle = col ? shade(col, 1.25) : '#E7DBC3'; const r = Math.max(1.2, v[2] * .055) * (.8 + p * .4); g.beginPath(); g.arc(v[0], v[1], r, 0, 7); g.fill(); } g.globalAlpha = 1;
    const a = at(-5.4, 0, -80), b = at(5.4, 0, -80), c = at(5.4, 0, 6), d = at(-5.4, 0, 6); g.fillStyle = '#0F1A23'; g.fillRect(0, hy + 2, w, h); g.fillStyle = col && li > .5 ? shade(col, .42) : '#2B3843'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.fill(); g.strokeStyle = 'rgba(251,247,233,.5)'; for (let k = 0; k < 18; k++) { const z = 7 - ((k * 3.2 - s) % 57.6 + 57.6) % 57.6, p = at(0, 0, z), o = at(0, 0, z - 1.3); if (z > 6.6) continue; g.lineWidth = Math.max(1, p[2] * .07); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(o[0], o[1]); g.stroke(); }
    const yz = 194.5 - s, yk = at(0, 0, yz)[2], yr = yz > 7.6 ? [0, 0] : [Math.max(at(0, 4.15, yz)[1] - yk * .98 * .72, 8) + yk * .98, cl((7.6 - yz) / 1.5)];
    const gate = q => { const f = q.month === 13, z = 15 * q.month - s - .5; if (z > 7.6 || z < -78) return; const lit = t >= q.t && (f || q.lead), C = f ? GOLD : lit ? NM[q.lead].c : '#3A4853', lw = 5.3, top = 4.15, x0 = at(-lw, 0, z), x1 = at(lw, top, z), k = x0[2], A = cl((7.6 - z) / 1.5), W = k * .42; g.globalAlpha = A; g.lineJoin = 'round'; const arch = () => { g.beginPath(); g.moveTo(x0[0], x0[1]); g.lineTo(x0[0], x1[1]); g.lineTo(x1[0], x1[1]); g.lineTo(x1[0], x0[1]); }; g.strokeStyle = INK; g.lineWidth = W + Math.max(3, k * .1); arch(); g.stroke(); g.strokeStyle = C; g.lineWidth = W; arch(); g.stroke(); if (lit) { g.strokeStyle = shade(C, 1.55); g.lineWidth = W * .3; arch(); g.stroke(); }
      const lh = k * .98, y = f ? Math.max(x1[1] - lh * .72, 8) : x1[1] - lh * .72, hw = k * (f ? 2.5 : 2.05); if (!f && y < yr[0] - 1) g.globalAlpha = A * (1 - yr[1]); g.fillStyle = lit ? IVORY : '#4A5863'; g.strokeStyle = INK; g.lineWidth = Math.max(2, k * .08); g.beginPath(); g.roundRect(w / 2 - hw, y, hw * 2, lh, k * .2); g.fill(); g.stroke(); if (k > 9) { g.fillStyle = lit ? INK : '#AEB8BF'; g.font = `700 ${k * .62}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(f ? t_year : MON[q.month - 1], w / 2, y + lh * .54, hw * 1.85); } g.globalAlpha = 1; }, t_year = dig('2026');
    const all = [...this.P.gates, { month: 13, t: this.P.finish, lead: null }]; all.filter(q => 15 * q.month - s - .5 <= .2).reverse().sort((p, q) => p.month - q.month).forEach(gate);
    if (li > .01) { const gap = n > 2 ? Math.min(2.5, 8.6 / n) : 3.1, r = Math.min(1.18, gap * .44) * u, STEP = cl(h * .15, 34, 58), pack = this.ids.filter(i => !this.pair.includes(i)), base = at(0, 0, 0)[1] - STEP * .1, at0 = k => { const u = this.table(t), x = (k - (n - 1) / 2) * gap, j = pack.indexOf(this.ids[k]); return (u && j >= 0 ? mix(x, (j % 2 ? 1 : -1) * (1.7 + Math.floor(j / 2) * .8) * gap, u) : x) * (AR ? -1 : 1); }, L = plates(g, this.ids, Math.min(gap * u * .96, w / n - 6), h), M = this.ids.map((i, k) => ({ i, k, p: this.where(i, t) })).filter(m => m.p).sort((p, q) => q.p.back - p.p.back);
      for (const m of M) { const on = this.pair.includes(m.i) ? this.table(t) : 0, lane = on ? mix(at0(m.k), 0, on) + (m.p.turn || 0) * r / u * 1.75 : at0(m.k), side = lane >= 0 ? 1 : -1, bob = CALM ? 0 : Math.abs(Math.sin(time * .006 + m.k * 1.9)) * .1; m.x = w / 2 + (lane + side * m.p.out * .5) * u; m.foot = base - m.p.back * STEP; m.y = m.foot - r * 1.08 - (bob + m.p.out * .25) * u; m.rot = side * m.p.out * .22; m.on = cl(1 - m.p.back); }
      for (const m of M) if (m.on > .02) { const c = shade(NM[m.i].c, 1.35), G = g.createLinearGradient(0, 0, 0, m.foot); G.addColorStop(0, 'rgba(251,247,233,.5)'); G.addColorStop(1, 'rgba(251,247,233,.08)'); g.globalAlpha = li * m.on; g.fillStyle = G; g.beginPath(); g.moveTo(m.x - r * .25, 0); g.lineTo(m.x + r * .25, 0); g.lineTo(m.x + r * 1.35, m.foot); g.lineTo(m.x - r * 1.35, m.foot); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(m.x, m.foot, r * 1.35, r * .3, 0, 0, 7); g.fill(); }
      for (const m of M) { g.globalAlpha = li; g.fillStyle = 'rgba(10,14,18,.5)'; g.beginPath(); g.ellipse(m.x, m.foot, r * .95, r * .2, 0, 0, 7); g.fill(); medal(g, m.i, m.x, m.y, r, { a: li, rot: m.rot }); if (m.on < 1) { g.globalAlpha = li * .5 * (1 - m.on); g.fillStyle = '#0F1A23'; g.beginPath(); g.arc(m.x, m.y + r * .045, r * 1.03, 0, 7); g.fill(); } }
      if (q && q.change && !CALM) { const v = (t - q.t) / .6, m = M.find(m => m.i === q.lead); if (v >= 0 && v < 1 && m) { g.globalAlpha = li * (1 - v); g.lineCap = 'round'; g.lineWidth = Math.max(3, r * .08); for (let k = 0; k < 18; k++) { const a = k * Math.PI / 9, d = r * (1.15 + v * 1.1); g.strokeStyle = k % 2 ? GOLD : shade(NM[m.i].c, 1.3); g.beginPath(); g.moveTo(m.x + Math.cos(a) * d, m.y + Math.sin(a) * d); g.lineTo(m.x + Math.cos(a) * (d + r * .28), m.y + Math.sin(a) * (d + r * .28)); g.stroke(); } g.lineCap = 'butt'; } }
      g.globalAlpha = li; for (const m of M) plate(g, L, m.i, m.x, m.foot + r * .16, h, w); g.globalAlpha = 1; }
    all.filter(q => 15 * q.month - s - .5 > .2).sort((p, q) => p.month - q.month).forEach(gate);
  }
}
function plates(g, ids, w, h) { const cut = (s, px) => { g.font = `700 ${px}px ${FF}`; const L = ['']; for (const q of s.split(' ')) { const m = L[L.length - 1], n = m ? m + ' ' + q : q; if (m && g.measureText(n).width > w - 12) L.push(q); else L[L.length - 1] = n; } return L; }; let px = Math.max(12, Math.min(17, h * .044)), T; for (;; px -= .5) { T = ids.map(i => cut(nameOf(i), px)); if (px <= 8 || T.every(L => L.length <= 3 && L.every(l => g.measureText(l).width <= w - 10))) break; } const W = Math.max(...T.flat().map(l => g.measureText(l).width)) + 16, H = Math.max(...T.map(L => L.length)) * px * 1.2 + 7; return { px, W, H, T: Object.fromEntries(ids.map((i, k) => [i, T[k]])) }; }
function plate(g, P, i, x, y, h, full) { const { px, W, H } = P, L = P.T[i]; y = Math.min(y, h - H - 5); x = cl(x, W / 2 + 4, full - W / 2 - 4); g.fillStyle = IVORY; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.roundRect(x - W / 2, y, W, H, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.font = `700 ${px}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const y0 = y + (H - L.length * px * 1.2) / 2; L.forEach((l, k) => g.fillText(l, x, y0 + px * 1.2 * (k + .55))); }

function mountRace(root, Pic = Scene) {
  const r = B.races[root.dataset.race], ids = r.lanes, S = new Pic(r, ids), cap = $('.cap', root), play = $('[data-play]', root), spd = $('[data-speed]', root), gates = $$('.gates button', root), said = $('.said', root), CAP = Object.fromEntries(r.months.map(m => [m.month, m.cap]));
  let at = 0, on = false, x = 1, raf = 0, last = 0, to = null, ended = false, mine = null, seen = true; const draw = sharp($('canvas', root), (g, w, h) => S.paint(g, w, h, at, performance.now()));
  const stopAt = () => S.stops.find(s => s.t >= at - .02), btn = () => { play.textContent = t(on ? 'race.pause' : ended ? 'race.again' : 'race.go'); };
  let face = null; function tell() { const q = S.lead(at), k = at >= S.end - .3 ? 'end' : q ? q.month : 0; if (k === face) return; face = k; cap.textContent = k === 'end' ? r.end : CAP[k] || ''; gates.forEach((b, i) => { b.classList.toggle('past', k === 'end' || i + 1 <= k); i + 1 === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }); root.dataset.k = k; }
  const pics = $$('.pic .full', root), box = $('.pic', root); function show() { if (!box) return; const q = S.lead(at), end = at >= S.end - .3, dark = !!q && !q.lead && !end, who = end ? (['winner', 'order', 'year'].includes(r.ending) ? r.first : '') : dark || !q || S.light(at) < .5 ? '' : q.lead; if (box.dataset.who === who && box.classList.contains('off') === dark) return; box.dataset.who = who; box.classList.toggle('off', dark); pics.forEach(p => p.classList.toggle('on', p.dataset.i === who)); }
  const then = root.parentElement && $(`[data-then="${r.id}"]`, root.parentElement); function finish() { if (then) then.hidden = false; on = false; ended = true; at = S.end; root.classList.add('done'); btn(); if (mine) said.textContent = mine === r.first ? t('race.right') : t('race.wrong', { name: nameIn(mine) }); once('done' + r.id, () => send('race_complete')); answered($('.ctrl', root)); }
  function tick(now) { raf = 0; const dt = cl((now - last) / 1000, 0, .05); last = now; if (to) { const d = to.t - at, v = Math.sign(d) * Math.max(1.2, Math.abs(to.from - to.t) / .7) * dt; at = Math.abs(d) <= Math.abs(v) ? to.t : at + v; if (at === to.t) { to = null; last = now; } } else if (on || halt) { if (seen && !document.hidden) at = Math.min(at + dt * x, halt ? halt.t : S.end); if (halt && at >= halt.t) halt = null; else if (at >= S.end) finish(); } else if (spin()) at += dt; tell(); show(); draw(); if (on || halt || to) run(); else if (idle() || spin()) run(); }
  let halt = null; const idle = () => !CALM && seen && !ended && at === 0, spin = () => ended && !CALM && seen && S.pair.length > 0, run = () => { if (!raf) raf = requestAnimationFrame(tick); };
  let calm = 0; const calmNext = () => { clearTimeout(calm); if (!on) return; const s = S.stops.find(s => s.t > at + .01); at = s ? s.t : S.end; tell(); show(); draw(); if (s) calm = setTimeout(calmNext, 1500 / x); else finish(); };
  function start() { if (ended) { ended = false; at = 0; said.textContent = ''; root.classList.remove('done'); once('again' + r.id, () => send('race_replay')); } root.classList.add('began'); halt = to = null; on = true; btn(); once('play' + r.id, () => send('race_play')); last = performance.now(); CALM ? calmNext() : run(); }
  function pause() { on = false; clearTimeout(calm); if (!CALM) halt = stopAt() || { t: S.end }; btn(); last = performance.now(); run(); }
  play.addEventListener('click', () => on ? pause() : start()); spd.addEventListener('click', () => { x = x === 1 ? 2 : 1; $('b', spd).textContent = dig(x) + 'x'; spd.setAttribute('aria-pressed', x === 2); });
  gates.forEach(b => b.addEventListener('click', () => { const s = S.stops.find(s => s.m === +b.dataset.m); if (!s) return; on = false; halt = null; clearTimeout(calm); ended = false; root.classList.remove('done'); root.classList.add('began'); said.textContent = ''; btn(); once('scrub' + r.id, () => send('race_scrub')); if (CALM) { at = s.t; tell(); show(); draw(); } else { to = { t: s.t, from: at }; last = performance.now(); run(); } }));
  $('.gates', root).addEventListener('keydown', e => { const d = { ArrowRight: AR ? -1 : 1, ArrowLeft: AR ? 1 : -1 }[e.key]; if (!d) return; const L = gates.filter(b => !b.disabled), n = L[L.indexOf(document.activeElement) + d]; if (n) { e.preventDefault(); n.focus(); n.click(); } });
  $$('.picks button', root).forEach(b => b.addEventListener('click', () => { mine = b.dataset.i; send('race_guess'); start(); play.focus({ preventScroll: true }); }));
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen && (on || idle() || spin())) { last = performance.now(); run(); } }, { threshold: .1 }).observe(root); logos(ids).then(draw); tell(); show(); btn();
  root.race = { S, go: m => gates[m - 1].click(), get at() { return at; }, get on() { return on; }, get moving() { return !!(on || halt || to); } };
}

function mountAsk(root, p, extra = '') {
  const c = $('canvas', root), col = getComputedStyle(root).getPropertyValue('--cloth').trim() || '#C7684C', bs = $$('.two button', root), said = $('.said', root), res = $('.res', root), acts = $('.qa', root), card = $('.card', root), all = p.sides.flat(); let done = false; const V = new Cloth.View(c, col, [p.a]), cred = $('.cqs .cred', root), then = root.parentElement && $('[data-then]', root.parentElement); logos(all).then(() => V.draw());
  const right = k => p.sides[k].length === 1 && p.sides[k][0] === p.a;
  async function answer(k) { if (done) return; done = true; root.dataset.state = 'open'; bs.forEach((b, n) => { b.setAttribute('aria-disabled', 'true'); b.classList.toggle('mine', n === k); }); once('ask' + p.i, () => send('duel_run')); const mob = innerWidth < 900; if (mob) goTo($('.cqs', root), 'center'); await V.off();
    bs.forEach((b, n) => b.classList.add(right(n) ? 'win' : 'lose')); said.textContent = right(k) ? t('race.right') : t('race.wrong', { name: (p.in || p.labels)[k] }); res.replaceChildren(p.line, ...(extra ? [el('span', {}, extra)] : [])); acts.hidden = false; root.dataset.state = 'done'; cred.textContent = NM[p.a].ph ? t('race.photo', { who: NM[p.a].by }) : ''; if (then) then.hidden = false; answered(acts); }
  bs.forEach((b, k) => b.addEventListener('click', () => answer(k))); c.addEventListener('click', () => { if (!done) { V.awake = 60; V.wake(); } });
  $('[data-again]', root).addEventListener('click', () => { done = false; root.dataset.state = ''; bs.forEach(b => { b.className = ''; b.removeAttribute('aria-disabled'); }); said.textContent = ''; res.replaceChildren(); acts.hidden = true; cred.textContent = ''; if (then) then.hidden = true; card.replaceChildren(); V.t0 = 0; V.on(); $('.qh', root).focus({ preventScroll: true }); });
  $('[data-send]', root).addEventListener('click', () => showCard(card, () => pairCard(p, col), p.head, HUB + '#ask=' + p.i, 'duel'));
  root.ask = { p, V }; return root.ask;
}

const CW = 1080, CH = 1350, PAD = 70;
const fontsReady = () => Promise.all([400, 500, 700].flatMap(w => ['"ZQ3S Madani"', '"Space Grotesk"'].map(f => document.fonts.load(`${w} 40px ${f}`, 'abاب١'))));
const sx = x => AR ? CW - x : x;
function pen(c, s, x, y, px, o = {}) { c.font = `${o.w || 700} ${px}px ${FF}`; c.direction = AR ? 'rtl' : 'ltr'; c.fillStyle = o.c || INK; c.textAlign = o.a || 'start'; c.textBaseline = 'alphabetic'; c.fillText(s, o.raw ? x : sx(x), y); if (!o.raw) c.canvas.low = Math.max(c.canvas.low || 0, y + px * .22); }
function wrap(c, s, px, w, wt = 700) { c.font = `${wt} ${px}px ${FF}`; const o = []; let l = ''; for (const q of s.split(' ')) { const n = l ? l + ' ' + q : q; if (l && c.measureText(n).width > w) { o.push(l); l = q; } else l = n; } o.push(l); return o; }
function fit(c, s, max, min, w, rows, H = 1e4) { for (let px = max; px > min; px -= 2) { const l = wrap(c, s, px, w); if (l.length <= rows && l.length * px * 1.12 <= H && l.every(q => c.measureText(q).width <= w)) return { px, l }; } return { px: min, l: wrap(c, s, min, w) }; }
function box(c, x, y, w, h, r, f, lw = 6) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
async function tileOn(c, i, x, y, w) { const h = w * .708; c.save(); c.beginPath(); c.roundRect(x, y, w, h, w * .13); c.clip(); if (NM[i].logo) c.drawImage(await pic(NM[i].logo), x, y, w, h); else { c.fillStyle = NM[i].c; c.fillRect(x, y, w, h); const px = NM[i].t ? fit(c, letter(i), h * .4, 12, w * .86, 1).px : h * .62; pen(c, letter(i), x + w / 2, y + h * .5 + px * .35, px, { a: 'center', raw: true, c: inkOn(NM[i].c) }); } c.restore(); box(c, x, y, w, h, w * .13, null, Math.max(4, w * .035)); }
async function paper(bg) { await fontsReady(); const e = el('canvas', { width: CW, height: CH }), c = e.getContext('2d'); c.lineJoin = 'round'; c.fillStyle = bg; c.fillRect(0, 0, CW, CH); return [e, c]; }
async function flag(c, x = 44, ew = 188) { const E = await pic(B.emblem), eh = ew * E.height / E.width; box(c, x, -40, ew + 48, eh + 92, 26, IVORY); c.drawImage(E, x + 24, 26, ew, eh); return eh + 52; }
function foot(c, cta, y = 1246, ink = INK, year = false) { if (year) y -= 46; c.canvas.room = Math.min(c.canvas.room ?? 1e4, y - 38 - c.canvas.low); pen(c, cta, PAD, y, 38, { c: ink }); pen(c, t('card.src'), PAD, y + 52, 36, { w: 500, c: ink }); if (year) pen(c, t('card.src.year'), PAD, y + 98, 36, { w: 500, c: ink }); if (B.made_up) { c.save(); c.font = `700 32px ${FF}`; const s = t('mu.tag'), w = c.measureText(s).width + 40; c.translate(CW - 36 - w / 2, 60); box(c, -w / 2, -32, w, 60, 30, INK, 0); pen(c, s, 0, 9, 32, { a: 'center', raw: true, c: IVORY }); c.restore(); } }
const GROUND = ['#B9CDD8', '#F0CFC7', '#E3BCC6', '#B5D0BC', '#C9C5DC', '#F0CD85', '#C9CDA6', '#E7DBC3', '#EFB08B', '#C9CDA6', '#E3BCC6', '#F0CD85'];
async function birthCard(k, name) {
  const b = B.births[k], [e, c] = await paper(GROUND[b.sticker - 1]), art = await pic(b.art), W = CW - PAD * 2; const z = art.width / 960; c.drawImage(art, 0, 45 * z, 960 * z, 630 * z, 0, 0, CW, 709); c.fillStyle = INK; c.fillRect(0, 706, CW, 8);
  const T = t(`birth.t.${b.sticker}`), f = fit(c, T, 74, 40, W - 60, 1); c.font = `700 ${f.px}px ${FF}`; const tw = c.measureText(T).width + 64; c.save(); c.translate(sx(PAD - 14 + tw / 2), 700); c.rotate(-.035); box(c, -tw / 2 + 9, -58 + 10, tw, 116, 22, INK, 0); box(c, -tw / 2, -58, tw, 116, 22, IVORY); pen(c, T, 0, f.px * .34, f.px, { a: 'center', raw: true }); c.restore();
  const h = fit(c, name ? t('birth.card.name', { name, month: MON[k] }) : t('birth.card.me', { month: MON[k] }), 92, 44, W, 1); pen(c, h.l[0], PAD, 850, h.px); pen(c, b.top, PAD, 914, 38, { w: 500 });
  const n = fit(c, b.n, b.q ? 76 : 104, 34, W, 2, b.q ? 150 : 220); n.l.forEach((q, i) => pen(c, q, PAD, 914 + n.px * (1.02 + i * 1.08), n.px)); let y = 914 + n.px * (1.02 + (n.l.length - 1) * 1.08) + 30;
  if (b.q) { const f = fit(c, b.pill, 34, 22, W, 2); f.l.forEach((q, i) => pen(c, q, PAD, y + 26 + i * f.px * 1.25, f.px, { w: 500 })); } else { c.font = `700 40px ${FF}`; const xw = c.measureText(b.pill).width + 48; box(c, AR ? CW - PAD - xw : PAD, y, xw, 72, 36, GOLD, 5); pen(c, b.pill, PAD + 24, y + 50, 40); if (b.line) { const l = fit(c, b.line, 34, 28, W, 1); pen(c, l.l[0], PAD, y + 118, l.px, { w: 500 }); } }
  await flag(c); foot(c, t('card.yours'), 1262, INK, !!b.y); return e;
}
async function pairCard(p, col) {
  const [e, c] = await paper(IVORY), W = CW - PAD * 2; const s = el('canvas', { width: CW, height: 700 }); Cloth.still(s.getContext('2d'), CW, 700, col); c.drawImage(s, 0, 0); c.fillStyle = INK; c.fillRect(0, 700, CW, 8); await flag(c);
  const q = fit(c, p.scope, 34, 26, W, 2); q.l.forEach((l, i) => pen(c, l, PAD, 764 + i * q.px * 1.25, q.px, { w: 500 })); const y0 = 764 + (q.l.length - 1) * q.px * 1.25, h = fit(c, p.head, 96, 34, W, 3, 1108 - y0); h.l.forEach((l, i) => pen(c, l, PAD, y0 + 24 + h.px * (.95 + i * 1.12), h.px)); let y = y0 + 24 + h.px * (.95 + (h.l.length - 1) * 1.12) + 34;
  const T = p.sides.flat(), tw = Math.min(170, (1140 - y - 20) / .708); if (tw > 70) for (const [i, n] of T.entries()) await tileOn(c, n, sx(PAD + i * (tw + 24)) - (AR ? tw : 0), y, tw); c.canvas.room = 1192 - 42 - c.canvas.low; pen(c, t('pair.dare'), PAD, 1192, 50); foot(c, t('card.play'), 1256); return e;
}
async function streakCard(n, stop, total) {
  const [e, c] = await paper('#F0CD85'), W = CW - PAD * 2; await flag(c, 44, 210); const big = String(n); c.save(); c.textAlign = 'center'; const x = 690; c.font = `700 400px ${FF}`; c.lineWidth = 34; c.strokeStyle = INK; c.lineJoin = 'round'; if (n) { c.strokeText(dig(big), x, 440); c.fillStyle = IVORY; c.fillText(dig(big), x, 440); } else { c.lineCap = 'round'; for (const [w, q] of [[104, INK], [70, '#C7684C']]) { c.lineWidth = w; c.strokeStyle = q; c.beginPath(); for (const s of [1, -1]) { c.moveTo(x - 105 * s, 205); c.lineTo(x + 105 * s, 415); } c.stroke(); } } c.restore();
  const all = n >= total, h = fit(c, all ? t('streak.cardall', { n }) : n ? t('streak.card', { n }) : t('streak.card0'), 104, 50, W, 1); pen(c, h.l[0], PAD, 628, h.px); c.fillStyle = INK; c.fillRect(PAD, 664, W, 7);
  if (all) pen(c, t('streak.nostop'), PAD, 760, 62); else { const f = fit(c, t('streak.stop', { a: stop.labels[0], b: nameIn(stop.sides[1][0]) }), 62, 34, W, 3, 210); f.l.forEach((l, i) => pen(c, l, PAD, 686 + f.px * (1 + i * 1.15), f.px)); const y = 700 + f.px * (1.1 + (f.l.length - 1) * 1.15), tw = Math.min(400, (1120 - y) / .708), g = (W - tw * 2) / 2; for (const [i, s] of stop.sides.entries()) await tileOn(c, s[0], sx(PAD + i * (tw + Math.min(g, 60))) - (AR ? tw : 0), y + 20, tw); }
  c.canvas.room = 1192 - 38 - c.canvas.low; const d = fit(c, t('streak.dare'), 46, 32, W, 1); pen(c, d.l[0], PAD, 1192, d.px); foot(c, t('card.play'), 1256); return e;
}
const png = c => { const u = png.url = c.toDataURL('image/png'), s = atob(u.slice(u.indexOf(',') + 1)); if (!s) throw Error('no picture'); return new Blob([Uint8Array.from(s, x => x.charCodeAt(0))], { type: 'image/png' }); };
async function showCard(host, make, title, url, part) {
  const mine = host.turn = {}; host.classList.add('busy'); delete host.dataset.ready; let blob, room; try { const c = await make(); if (host.turn !== mine) return; blob = png(c); room = c.room; } catch (e) { if (host.turn !== mine) return; host.classList.remove('busy'); host.replaceChildren(el('p', { class: 'err', role: 'alert' }, t('share.fail'))); console.error(e); return; }
  const src = png.url, file = new File([blob], `zq3s-${part.replace('_', '-')}-2026.png`, { type: 'image/png' }), text = t('share.text', { title }), note = el('p', { class: 'note', role: 'status' }), can = !!(navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches);
  const save = () => { const u = URL.createObjectURL(blob), a = el('a', { href: u, download: file.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }, open = u => window.open(u, '_blank', 'noopener'), btn = (id, f, c = 'pill') => el('button', { class: c, type: 'button', on: { click: f } }, t(id)), ev = c => send('share_click', { channel: c, part }); let sent = false; const shared = () => { if (!sent) { sent = true; send('share_card', { part }); } };
  host.classList.remove('busy'); host.replaceChildren(el('img', { class: 'cardpic', src, width: CW, height: CH, alt: t('share.alt', { title }) }), el('div', { class: 'ways' },
    can ? btn('share.send', () => { ev('native'); navigator.share({ files: [file], text: text + '\n' + url }).then(shared, e => { if (e.name !== 'AbortError') { save(); note.textContent = t('share.hint'); } }); }, 'pill pill-ink') : btn('share.wa', () => { ev('whatsapp'); save(); note.textContent = t('share.hint'); open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url)); shared(); }, 'pill pill-ink'),
    btn('share.save', () => { ev('download'); save(); }), btn('share.x', () => { ev('x'); open('https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)); shared(); }),
    btn('share.copy', async () => { ev('copy'); try { await navigator.clipboard.writeText(url); shared(); note.textContent = t('share.copied'); } catch (_) { note.textContent = t('share.nocopy', { url }); } })), note);
  host.dataset.ready = part; host.card = { blob, title, url, room };
}

const Deck = (() => {
  const mixh = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (h ^ h >>> 16) >>> 0; };
  const pool = B.pairs.filter(p => p.g);
  const deal = seed => { const L = pool.map(p => ({ p, h: mixh(seed + '|' + p.i) })).sort((a, b) => a.h - b.h || (a.p.i < b.p.i ? -1 : 1)), out = []; while (L.length) { const z = out[out.length - 1], used = z ? [z.a, z.b[0]] : []; let k = L.findIndex(x => !used.includes(x.p.a) && !used.includes(x.p.b[0])); if (k < 0) k = 0; out.push(L.splice(k, 1)[0].p); } return out.map(p => { const s = [[p.a], p.b], q = mixh(seed + '/' + p.i) & 1 ? s : [s[1], s[0]]; return { p, sides: q, labels: q.map(x => nameOf(x[0])), right: q[0][0] === p.a ? 0 : 1 }; }); };
  const check = (D, n) => mixh(D.slice(0, Math.min(D.length, n + 1)).map(x => x.p.i + '>' + x.p.a).join()).toString(36);
  return { size: pool.length, deal, check, seed: () => (crypto.getRandomValues(new Uint32Array(1))[0] >>> 0).toString(36), link: (seed, n, D) => `#beat=${seed}.${n}.${B.version}.${check(D, n)}`,
    open(h) { const m = /^#beat=([0-9a-z]{1,7})\.(\d{1,3})\.([a-z0-9-]{1,24})\.([0-9a-z]{1,7})$/.exec(h || ''); if (!m) return null; const D = deal(m[1]), n = +m[2]; return n > D.length ? null : { seed: m[1], n, D, same: n <= D.length && check(D, n) === m[4] }; } };
})();
function streakGame(root, friend) {
  const host = $('.game', root), out = $('.card', root); let seed, D, n, F = friend, busy = false, timer = 0;
  const score = el('p', { class: 'run', role: 'status' }), say = el('p', { class: 'say', role: 'status' }), line = el('p', { class: 'res' }), pips = el('ol', { class: 'pips', 'aria-hidden': 'true' }), bs = [0, 1].map(k => el('button', { type: 'button', class: 'big', on: { click: () => tap(k) } })), top = el('p', { class: 'step' }), q = el('p', { class: 'qp' }, t('streak.q')), scope = el('p', { class: 'scope' });
  function start(f) { F = f || null; seed = F ? F.seed : Deck.seed(); D = F ? F.D : Deck.deal(seed); n = 0; busy = false; clearTimeout(timer); out.replaceChildren(); delete out.dataset.ready; delete host.dataset.over; root.classList.toggle('dared', !!F); top.textContent = !F ? '' : F.same ? t('streak.beat', { n: F.n }) + ' ' + t('streak.same') : t('streak.changed', { n: F.n }); top.hidden = !F; host.replaceChildren(top, el('div', { class: 'runs' }, score, pips), scope, q, el('div', { class: 'duo' }, bs[0], bs[1]), say, line); show(); }
  function show() { const x = D[n]; busy = false; delete host.dataset.shown; scope.textContent = x.p.scope; bs.forEach((b, k) => { b.className = 'big'; b.removeAttribute('aria-disabled'); b.style.setProperty('--c', NM[x.sides[k][0]].c); b.replaceChildren(tile(x.sides[k][0]), el('b', {}, x.labels[k])); }); count(); host.dataset.n = n; host.dataset.pair = x.p.i; }
  function count() { score.textContent = t('streak.n', { n }); const m = Math.max(n + 1, F ? F.n + 1 : 0, 8), a = Math.max(0, m - 14); pips.replaceChildren(...Array.from({ length: m - a }, (_, k) => el('li', { class: (k + a < n ? 'in' : '') + (F && k + a === F.n - 1 ? ' friend' : '') }))); }
  function tap(k) { if (busy) return; busy = true; const x = D[n], ok = k === x.right; if (!n) once('streak', () => send('streak_run')); bs.forEach((b, z) => { b.classList.add(z === x.right ? 'win' : 'lose'); b.classList.toggle('mine', z === k); b.setAttribute('aria-disabled', 'true'); }); line.textContent = x.p.line; host.dataset.shown = ok ? 'right' : 'wrong';
    if (ok) { n++; count(); say.textContent = t('streak.right', { name: nameIn(x.sides[k][0]) }); if (n >= D.length) timer = setTimeout(() => over(null), 900); else timer = setTimeout(() => { say.textContent = line.textContent = ''; show(); }, 1150); } else { say.textContent = t('race.wrong', { name: nameIn(x.sides[k][0]) }); root.classList.add('miss'); timer = setTimeout(() => { root.classList.remove('miss'); over(x); }, CALM ? 700 : 1300); } }
  function over(x) { const f = F, h = el('h4', { tabindex: '-1' }, !x ? t('streak.all', { n }) : n ? t('streak.over', { n }) : t('streak.over0')), vs = f && f.same ? el('p', { class: 'say' }, n > f.n ? t('streak.won') : n === f.n ? t('streak.tie') : t('streak.lost', { n: f.n })) : null, was = document.activeElement; host.replaceChildren(h, ...(vs ? [vs] : []), ...(x ? [el('p', { class: 'res' }, x.p.line)] : []), el('div', { class: 'acts-row' }, el('button', { type: 'button', class: 'pill pill-ink', 'data-new': '', on: { click: () => { start(); bs[0].focus({ preventScroll: true }); } } }, t('streak.again')))); host.dataset.over = n; if (was === document.body || !was.isConnected) h.focus({ preventScroll: true });
    const done = $('.acts-row', host); showCard(out, () => streakCard(n, x, D.length), !x ? t('streak.cardall', { n }) : n ? t('streak.card', { n }) : t('streak.card0'), HUB + Deck.link(seed, n, D), 'streak'); if (innerWidth < 900) goTo(h, 'center'); answered(done); }
  start(friend); root.game = { start, get state() { return { seed, n, D }; } }; return root.game;
}

function birthLab(root) {
  const bs = $$('[data-m]', root), out = $('.card', root), inp = $('input', root), err = $('.err', root); let k = -1;
  const make = () => { if (k < 0) { err.textContent = t('birth.first'); return; } err.textContent = ''; const name = inp.value.trim().slice(0, 18), title = name ? t('birth.card.name', { name, month: MON[k] }) : t('birth.card.me', { month: MON[k] }); send('birth_month_card'); return showCard(out, () => birthCard(k, name), title, HUB + '#birth', 'birth_month'); };
  const sel = n => { k = n; bs.forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === n)); return make(); };
  bs.forEach(b => b.addEventListener('click', async () => { const p = sel(+b.dataset.m); if (innerWidth < 900) goTo(out, 'nearest'); await p; }));
  let tm = 0; inp.addEventListener('input', () => { clearTimeout(tm); if (k >= 0) tm = setTimeout(make, 350); }); near(root, async () => { try { const c = await birthCard(0, ''); if (k < 0) { c.className = 'cardpic sample'; c.setAttribute('aria-hidden', 'true'); out.replaceChildren(c); } } catch (e) { console.error(e); } }, '600px'); $('form', root).addEventListener('submit', e => { e.preventDefault(); clearTimeout(tm); make(); });
}
function sheet() {
  const d = $('#pick'), q = $('input', d), ul = $('.names', d), n = $('.count', d), h = $('h3', d), title = h.textContent; let done = null, back = null, all = [], groups = [];
  const find = () => { const w = norm(q.value); let c = 0; groups.forEach(s => { let k = 0; s.kids.forEach(b => { const ok = hit(b.dataset.i, w); b.hidden = !ok; if (ok) k++; }); s.hidden = !k; c += k; }); n.textContent = c ? t('pick.count', { n: c }) : t('pick.none'); };
  q.addEventListener('input', find); $('.x', d).addEventListener('click', () => d.close()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => { if (back) back.focus({ preventScroll: true }); });
  d.addEventListener('keydown', e => { const vis = all.filter(b => !b.hidden && !b.parentElement.hidden), i = vis.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); (vis[i + 1] || vis[0])?.focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); i > 0 ? vis[i - 1].focus() : q.focus(); } else if (e.key === 'Enter' && document.activeElement === q) { e.preventDefault(); vis[0]?.focus(); } });
  return (btn, now, list, against, f) => { done = f; back = btn; q.value = ''; h.textContent = against ? t('pick.against', { name: against }) : title;
    groups = Object.keys(B.kinds).map(k => [k, list.filter(x => NM[x.i].k === k)]).filter(x => x[1].length).map(([k, L]) => { const kids = L.map(x => { const b = el('button', { type: 'button', class: 'name', 'data-i': x.i, 'aria-current': x.v === now }, tile(x.i), el('span', {}, nameOf(x.i)), x.note ? el('small', {}, x.note) : null); b.addEventListener('click', () => { d.close(); done(x.v); }); return b; }), s = el('section', {}, el('h4', {}, B.kinds[k][0].toUpperCase() + B.kinds[k].slice(1)), ...kids); s.kids = kids; return s; }); all = groups.flatMap(s => s.kids); ul.replaceChildren(...groups); find(); d.showModal(); ul.scrollTop = 0; matchMedia('(pointer: fine)').matches ? q.focus() : h.focus(); };
}
function duelLab(root) {
  const slot = $$('.slot', root), res = $('.result', root), S = sheet(), one = B.pairs.filter(p => p.b.length === 1 && !p.x), has = i => one.filter(p => p.a === i || p.b[0] === i), other = (p, i) => p.a === i ? p.b[0] : p.a; let a = slot[0].dataset.i, p = null;
  const face = (b, i) => { $('.in', b).replaceChildren(tile(i), el('b', {}, nameOf(i))); b.dataset.i = i; };
  function show(q, first, live) { p = q; a = first; face(slot[0], a); face(slot[1], other(p, a)); const tpl = $('.cq').cloneNode(true); tpl.removeAttribute('data-q'); tpl.removeAttribute('data-state'); tpl.style.setProperty('--cloth', '#4A7391'); $('.cqs', tpl).replaceChildren(el('canvas', { 'aria-hidden': 'true' })); $('.span', tpl).textContent = $(`[data-q="${p.m ? 'q-abha' : 'q-kabsa'}"] .span`).textContent; $('.scope', tpl).textContent = p.scope; $('.qh', tpl).textContent = p.head; $('.two', tpl).replaceChildren(...p.sides.map((s, k) => el('button', { type: 'button', 'data-side': k }, tiles(s), el('b', {}, p.labels[k])))); $('.cqs', tpl).append(el('small', { class: 'cred' })); $('.said', tpl).textContent = ''; $('.res', tpl).replaceChildren(); $('.qa', tpl).hidden = true; $('.card', tpl).replaceChildren(); res.replaceChildren(tpl); mountAsk(tpl, p); res.dataset.pair = p.i; if (live && innerWidth < 900) goTo(tpl, 'nearest'); }
  const against = i => has(i).map(q => ({ i: other(q, i), v: q.i, note: q.m ? MON[q.m - 1] : '' })), names = Object.keys(NM).filter(i => has(i).length);
  slot[0].addEventListener('click', () => S(slot[0], a, names.map(i => ({ i, v: i })), '', i => { const keep = p && has(i).find(q => other(q, i) === other(p, a)); show(keep || has(i)[0], i, true); }));
  slot[1].addEventListener('click', () => S(slot[1], p && p.i, against(a), nameIn(a), i => show(PAIR[i], a, true))); $$('[data-pair]', root).forEach(b => b.addEventListener('click', () => show(PAIR[b.dataset.pair], PAIR[b.dataset.pair].sides[0][0], true)));
  near(root, () => { if (!p) { const q = PAIR[B.try[0]] || one[0]; show(q, a === q.a || a === q.b[0] ? a : q.a); } }, '700px'); return { show, against, names };
}
function resultList(root) { root.say = c => c ? tn('list.count', c) : t('list.none'); const q = $('input', root), L = $$('li', root), n = $('.count', root); q.addEventListener('input', () => { const w = norm(q.value); let c = 0; L.forEach(li => { const ok = B.rows[li.dataset.row].some(i => hit(i, w)); li.hidden = !ok; if (ok) c++; }); n.textContent = root.say(c); }); }

function filmRoom(R) {
  const tabs = $$('[role=tab]', R), panes = $$('[role=tabpanel]', R), back = [], hush = but => { $$('video', R).forEach(v => { if (v !== but) v.pause(); }); back.forEach((f, n) => { if (f && !(but && panes[n].contains(but))) { f(); back[n] = null; } }); };
  const pick = n => { tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === n); b.tabIndex = k === n ? 0 : -1; panes[k].hidden = k !== n; }); hush($('video, iframe', panes[n])); };
  tabs.forEach((b, n) => { b.addEventListener('click', () => pick(n)); b.addEventListener('keydown', e => { const to = { ArrowDown: 1, ArrowUp: -1, ArrowRight: AR ? -1 : 1, ArrowLeft: AR ? 1 : -1 }[e.key]; const k = to ? (n + to + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1; if (k < 0) return; e.preventDefault(); pick(k); tabs[k].focus(); }); });
  const roll = (a, n) => {
    const name = $('b', tabs[n]).textContent, err = $('.err', panes[n]), dim = v => R.classList.toggle('rolling', v), strip = () => el('span', { class: 'strip' }, el('b', {}, name), el('span', { class: 'len' }, $('.len', a).textContent)); err.textContent = '';
    if (a.dataset.yt) { const f = el('iframe', { src: `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0&playsinline=1&hl=${B.lang}`, title: name, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }), box = el('div', { class: 'reel' }, f, strip()); hush(); a.replaceWith(box); dim(true); f.focus({ preventScroll: true }); back[n] = () => { box.replaceWith(a); dim(false); }; return; }
    const v = el('video', { controls: true, playsinline: true, preload: 'auto', poster: $('img', a).src, 'aria-label': name, tabindex: '0' }), box = el('div', { class: 'reel' }, v, strip()), look = () => dim($$('video', R).some(x => !x.paused && !x.ended));
    v.addEventListener('play', () => { hush(v); look(); }); v.addEventListener('pause', look); v.addEventListener('ended', look); v.addEventListener('error', () => { const had = box.contains(document.activeElement); box.replaceWith(a); err.textContent = t('film.fail'); look(); if (had) a.focus({ preventScroll: true }); }); a.replaceWith(box); v.src = a.href; v.focus({ preventScroll: true }); v.play().catch(() => {});
  };
  $$('a.reel', R).forEach(a => { if (a.target === '_blank') return; const n = panes.findIndex(p => p.contains(a)); a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); roll(a, n); }); });
}

{
  $$('.race[data-race]').forEach(e => mountRace(e)); $$('.cq[data-q]').forEach(e => { const q = B.questions[e.dataset.q]; mountAsk(e, PAIR[q.pair], q.more); }); filmRoom($('#film')); birthLab($('#birth')); const duel = duelLab($('#duel')); resultList($('#results'));
  const ask = $('#consent'); if (ask) new ResizeObserver(() => document.documentElement.style.setProperty('--ask', ask.offsetHeight ? ask.offsetHeight + 24 + 'px' : '0px')).observe(ask);
  const wall = $$('.wall a'), typed = $('.typed'), meta = $('.sbox small'); let w = 0, tm = 0, seen = true; const show = (k, slow) => { w = k; wall.forEach((a, n) => a.classList.toggle('on', n === k)); const b = B.births[k], text = b.w || b.n, end = b.q || b.w ? MON[k] : b.pill; $('.sbox').classList.toggle('asks', !!(b.q || b.w)); clearInterval(tm); if (!slow || CALM) { typed.textContent = text; meta.textContent = end; return; } let n = 0; meta.textContent = MON[k]; typed.textContent = ''; tm = setInterval(() => { typed.textContent = text.slice(0, ++n); if (n >= text.length) { clearInterval(tm); meta.textContent = end; } }, 55); };
  show(5); if (!CALM) setInterval(() => { if (seen && !document.hidden && !$('.wall').matches(':hover, :focus-within')) show((w + 1) % 12, true); }, 3400); new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe($('.wall')); wall.forEach((a, k) => { a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(k); }); a.addEventListener('focus', () => show(k)); });
  const sp = $$('.spine a'), secs = sp.map(a => $(a.getAttribute('href'))), bar = $('.spine ol'); let now = -1; const follow = () => { const y = innerHeight * .4; let k = -1; secs.forEach((s, n) => { if (s.getBoundingClientRect().top < y) k = n; }); if (k === now) return; now = k; sp.forEach((a, n) => { a.classList.toggle('past', n < k); n === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); if (k >= 0) { const a = sp[k], r = a.getBoundingClientRect(), b = bar.getBoundingClientRect(); bar.scrollBy({ left: r.left + r.width / 2 - b.left - b.width / 2, behavior: CALM ? 'auto' : 'smooth' }); } }; let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; follow(); }); }, { passive: true }); follow();
  $$('.pod').forEach(e => { if (CALM) return; e.classList.add('wait'); new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); e.classList.remove('wait'); } }, { threshold: .3 }).observe($('.stand', e)); });
  $$('.oneball').forEach(e => { const b = $('[data-kick]', e), s = $('.shade', e); let y = 0, v = 0, r = 0, vr = 0, x = 0, vx = 0, raf = 0, last = 0; const go = z => { raf = 0; const dt = cl((z - last) / 1000, 0, .03); last = z; v -= 1500 * dt; y += v * dt; x += vx * dt; r += vr * dt; if (y < 0) { y = 0; v = -v * .62; vx *= .7; vr *= .7; if (v < 60) v = 0; } const m = e.clientWidth / 2 - b.offsetWidth / 2 - 8; if (Math.abs(x) > m) { x = Math.sign(x) * m; vx *= -.8; } b.style.transform = `translate(${x}px, ${-y}px) rotate(${r}deg)`; s.style.transform = `translateX(${x}px) scale(${1 - Math.min(.6, y / 420)})`; if (y > 0 || v > 0) raf = requestAnimationFrame(go); }; b.addEventListener('click', ev => { if (CALM) return; const R = b.getBoundingClientRect(), side = ev.detail ? (R.left + R.width / 2 - ev.clientX) / R.width : .15; v = Math.min(780, 560 + v * .2); vx = side * 260 - x * .6; vr = side * 700 + 90; last = performance.now(); if (!raf) raf = requestAnimationFrame(go); }); });
  const bb = $('#book'), fl = $('[data-flip]'); let book = null; fl.addEventListener('click', () => { bb.hidden = false; fl.setAttribute('aria-expanded', 'true'); if (!book) { book = ZQBook.mount(bb, { pages: B.pages.map((s, k) => ({ src: s, w: 1240, h: 1755, ...(B.page_alt ? { alt: t_alt(k + 1) } : {}) })), lang: B.lang, rtl: AR, id: 'saudi-wrapped-2026', track: false, maxHeight: '78vh', zoom: true, labels: { close: t('pick.close') } }); bb.addEventListener('zqbook:page', e => { [25, 50, 75, 100].forEach(d => { if (Math.max(...e.detail.pages) / e.detail.total * 100 >= d) once('rd' + d, () => send('reader_page', { depth: d })); }); }); } once('open', () => send('pdf_open', { where: 'reader' })); goTo(bb, 'center'); }); const t_alt = n => dig(B.page_alt.replace('{n}', n));
  onDocument('click', e => { const a = e.target.closest('[data-ev]'); if (a) { if (a.dataset.ev === 'follow') send('follow_click', { platform: a.dataset.v }); if (a.dataset.ev === 'pdf') send('pdf_download', { file: 'full' }); } const m = $('.sb-m[open]'); if (m && !m.contains(e.target)) m.open = false; });
  [B.links, PAIR].forEach(o => Object.setPrototypeOf(o, null));
  const h = HASH || '', friend = Deck.open(h), one = /^#ask=([a-z0-9-]+)$/.exec(h), key = B.links[h.slice(1)]; streakGame($('#streak'), friend); const land = (e, block = 'center') => { const f = () => { e.scrollIntoView({ block, behavior: 'auto' }); const c = $('.two, .picks, .duo', e), d = c ? c.getBoundingClientRect().bottom - innerHeight + 14 : 0; if (d > 0) scrollBy({ top: d, behavior: 'auto' }); }; f(); document.fonts.ready.then(() => requestAnimationFrame(f)); /* late type and pictures may still push the page: stay on the place for two seconds, unless the visitor moves */ const ro = new ResizeObserver(f), stop = () => ro.disconnect(); ro.observe($('main')); setTimeout(stop, 2000); ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(n => addEventListener(n, stop, { passive: true })); };
  if (friend) land($('#streak'), 'start'); else if (one && PAIR[one[1]] && PAIR[one[1]].b.length === 1 && !PAIR[one[1]].x) { const p = PAIR[one[1]]; duel.show(p, p.sides[0][0]); land($('#duel .cq')); } else if (one && $(`.cq[data-q]`) && Object.values(B.questions).some(q => q.pair === one[1])) land($(`.cq[data-q="${Object.keys(B.questions).find(k => B.questions[k].pair === one[1])}"]`)); else if (key) { const e = $('#' + key); land(e.matches('.race') ? e.parentElement : e, e.matches('.race') || innerWidth < 900 ? 'start' : 'center'); }
  const door = window.ZQ3S_ANALYTICS; if (ask && door && door.aside) {
    const open = () => { const z = $('.spine').getBoundingClientRect(), from = z.top < 140 ? z.bottom : 0; return [...$$('.cq:not([data-state=done]) .two'), ...$$('.race:not(.done) .picks'), ...$$('#streak .game:not([data-over]) .duo')].some(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > from && r.top < innerHeight + 24; }); };      // from: under the two bars at the top nothing can be tapped
    let away = false, back = 0, next = null; const come = () => { if (open()) return; away = false; door.aside(false); clearBar(next); next = null; };
    const look = () => { clearTimeout(back); if (!open()) { if (away) back = setTimeout(come, 600); } else if (!away) { away = true; door.aside(true); } };
    addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); onDocument('click', e => { if (e.target.closest('[data-consent-open]')) away = false; setTimeout(look, 60); }); onDocument('sw:answered', e => { next = e.target; look(); }); new ResizeObserver(look).observe($('main')); look();
  }
  document.documentElement.dataset.ready = '1';
}

})();
