(function(){
if(window.__gpMFix)return;window.__gpMFix=1;
var d=document;
/* ---------- 1) Explore por categoria + faixa de informações (celular) ---------- */
var css=[
'@media(max-width:767px){',
'html body section.gw-cat{padding:46px 0 22px!important;overflow:hidden!important}',
'html body section.gw-cat .gw-cat-in{display:block!important;min-height:0!important;padding:0!important;max-width:none!important;grid-template-columns:none!important}',
'html body section.gw-cat .gw-intro{width:auto!important;padding:0 22px 20px!important}',
'html body section.gw-cat .gw-track-w{position:relative!important;inset:auto!important;left:auto!important;display:block!important;width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-mask:none!important;mask:none!important;scroll-snap-type:x mandatory;scroll-padding-inline:22px;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:4px 0 16px!important}',
'html body section.gw-cat .gw-track-w::-webkit-scrollbar{display:none}',
'html body section.gw-cat .gw-track{display:flex!important;gap:14px!important;padding:0 22px!important;width:max-content!important;transform:none!important;grid-template-columns:none!important;animation:none!important}',
'html body section.gw-cat .gw-it{flex:0 0 150px!important;width:150px!important;scroll-snap-align:start}',
'html body section.gw-cat .gw-it.gmf-dup{display:none!important}',
'html body .gw-info{padding:4px 16px 34px!important;overflow:hidden!important}',
'html body .gw-info-in{display:flex!important;flex-wrap:nowrap!important;width:auto!important;max-width:none!important;gap:16px!important;padding:0!important;margin:0!important;grid-template-columns:none!important;animation:none!important;will-change:transform}',
'html body .gw-info-in .gw-ic{flex:0 0 100%!important;width:100%!important;box-sizing:border-box!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:14px!important;padding:14px 16px!important;border:0!important;border-left:1px solid rgb(239,228,218)!important;border-right:1px solid rgb(239,228,218)!important;transform:none!important;text-align:left!important}',
'html body .gw-info-in .gw-ic.gmf-clone{display:flex!important}',
'html body .gw-info-in .gw-ic-o{width:38px!important;height:38px!important;flex:0 0 38px!important}',
'html body .gw-info-in .gw-ic-o svg{width:18px!important;height:18px!important}',
'html body .gw-info-in .gw-ic>span:last-child{display:block!important;white-space:nowrap!important}',
'html body .gw-info-in .gw-ic b{display:block!important;font-size:16px!important;line-height:1.15!important;margin:0 0 2px!important;white-space:nowrap!important}',
'html body .gw-info-in .gw-ic small{display:block!important;font-size:11px!important;line-height:1.3!important;white-space:nowrap!important}',
'html body section.gpa .gpa-in{grid-template-columns:minmax(0,1fr)!important;justify-items:center!important}',
'html body section.gpa .gpa-tx{width:100%!important;max-width:100%!important;min-width:0!important}',
'html body section.gpa .gpa-ph{width:min(300px,100%)!important;margin:0 auto!important}',
'html body section.gpa .gpa-st{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:0!important;width:100%!important}',
'html body section.gpa .gpa-st>div{min-width:0!important;padding:0 8px!important;text-align:center!important}',
'html body section.gpa .gpa-st b{font-size:24px!important;white-space:nowrap!important}',
'html body section.gpa .gpa-st span{display:block!important;white-space:normal!important;font-size:9.5px!important;line-height:1.35!important}',
'html body section.gpq .gch-card{position:relative!important;top:auto!important}',
'html body section.gw-quiz .gw-q-res{padding:0 2px!important}',
'html body section.gw-quiz .gw-q-rh{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:6px!important;margin:0 0 18px!important}',
'html body section.gw-quiz .gw-q-rh>b{width:auto!important;max-width:100%!important;font-size:30px!important;line-height:1.1!important}',
'html body section.gw-quiz .gw-q-rh>b br{display:none!important}',
'html body section.gw-quiz .gw-q-rh .gw-q-sg{width:auto!important;font-size:17px!important;line-height:1.2!important;margin:0!important}',
'html body section.gw-quiz .gw-q-rh .gw-q-redo{margin:4px 0 0!important}',
'html body section.gw-quiz .gw-q-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px 10px!important}',
'html body section.gw-quiz .gw-q-grid .js-item-product{min-width:0!important;width:auto!important}',
'}'
].join('\n');
css='.gw-info-in .gw-ic.gmf-clone{display:none}\nhtml body section.gpq .gch-foot .gpq-more a{margin-top:14px!important}\n'+css;
var st=d.createElement('style');st.id='gmf-css';st.textContent=css;d.head.appendChild(st);

/* esconde clones do carrossel automático (no celular a pessoa desliza com o dedo) */
function dedupe(){
 var tr=d.querySelector('section.gw-cat .gw-track');if(!tr)return;var seen={};
 tr.querySelectorAll('.gw-it').forEach(function(a){var h=a.getAttribute('href');if(seen[h])a.classList.add('gmf-dup');else{seen[h]=1;a.classList.remove('gmf-dup')}});
}

/* ---------- 2) Busca "digitando sozinha" no celular ---------- */
var BASE='Busque por ',DEF='Busque por perfume ou marca',TT;
function names(){var s={},o=[];[].forEach.call(d.querySelectorAll('.js-item-name'),function(e){var t=(e.getAttribute('data-gpv')||e.textContent).replace(/\s+/g,' ').trim().replace(/\s*\(Decant\)\s*$/i,'').split(/\s[–-]\s/)[0].replace(/\s+ED[PT]$/i,'');if(t&&t.length<26&&!s[t]){s[t]=1;o.push(t)}});return o.slice(0,8)}
function visInput(){return [].filter.call(d.querySelectorAll('input.js-search-input'),function(i){return i.getBoundingClientRect().width>0})[0]}
function typer(){
 if(!window.matchMedia('(max-width:767px)').matches||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var ns=names();if(!ns.length)ns=['Chance Eau Fraîche','J’adore','Light Blue','La Vie Est Belle','Sauvage'];
 var i=0,n=0,dir=1;clearTimeout(TT);
 (function tick(){
  var inp=visInput();
  if(!inp){TT=setTimeout(tick,800);return}
  if(d.activeElement===inp||inp.value){inp.placeholder=DEF;TT=setTimeout(tick,600);return}
  var wd=ns[i];n+=dir;inp.placeholder=BASE+wd.slice(0,n);
  var wait=dir>0?70:35;
  if(dir>0&&n>=wd.length){dir=-1;wait=1800}else if(dir<0&&n<=0){dir=1;i=(i+1)%ns.length;wait=350}
  TT=setTimeout(tick,wait);
 })();
}

/* ---------- 3) Perfume voando pra sacola (Comprar dos cards) ---------- */
d.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.gpx-add');if(!b||b.disabled||typeof window.__gpcFly!=='function')return;
 var box=b.closest('.js-item-product');if(!box)return;
 var img=box.querySelector('.product-item-image')||box.querySelector('img');
 try{window.__gpcFly(img)}catch(x){}
},true);

function infoLoop(){
 var g=d.querySelector('.gw-info-in');if(!g||g.__rot)return;
 var its=[].slice.call(g.children).filter(function(x){return x.classList.contains('gw-ic')&&!x.classList.contains('gmf-clone')});if(its.length<2)return;
 g.__rot=1;var c=its[0].cloneNode(true);c.classList.add('gmf-clone');c.setAttribute('aria-hidden','true');g.appendChild(c);
 var mq=window.matchMedia('(max-width:767px)'),i=0,n=its.length;
 setInterval(function(){
  if(!mq.matches){g.style.transform='';g.style.transition='';i=0;return}
  if(d.hidden)return;
  i++;var it=g.children[i];if(!it)return;
  g.style.transition='transform .7s cubic-bezier(.65,0,.25,1)';
  g.style.transform='translateX('+(-(it.offsetLeft-g.children[0].offsetLeft))+'px)';
  if(i>=n){setTimeout(function(){g.style.transition='none';g.style.transform='translateX(0)';i=0},760)}
 },3200);
}
function faqTap(){
 if(window.__gmfFaq)return;window.__gmfFaq=1;
 d.addEventListener('click',function(e){
  if(!window.matchMedia('(max-width:767px)').matches)return;
  var q=e.target.closest&&e.target.closest('section.gpq .gch-list button, section.gpq .gch-list a, section.gpq .gch-list [role=button], section.gpq .gch-list li');if(!q)return;
  var gr=q.closest('.gch-grid')||q.closest('section.gpq');var card=gr&&gr.querySelector('.gch-card');if(!card||!card.getBoundingClientRect().height)return;
  setTimeout(function(){var hd=d.querySelector('.js-header');var hb=hd?hd.getBoundingClientRect().bottom:0;var off=(hb>0&&hb<160?hb:100)+12;var y=window.scrollY+card.getBoundingClientRect().top-off;if(Math.abs(card.getBoundingClientRect().top-off)>40)window.scrollTo({top:Math.max(0,y),behavior:'smooth'})},60);
 },true);
}
var BAGS='<svg class="gcat-bag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
function resBtns(){d.querySelectorAll('.gw-q-res .gpx-add').forEach(function(b){if(b.querySelector('svg.gcat-bag'))return;if(/^Adicionad/.test(b.textContent.trim()))return;b.innerHTML=BAGS+'Comprar'})}
function resWatch(){var r=d.querySelector('.gw-q-res');if(!r||r.__gmw)return;r.__gmw=1;if('MutationObserver' in window)new MutationObserver(function(){if(!r.__gmt){r.__gmt=1;setTimeout(function(){r.__gmt=0;resBtns()},120)}}).observe(r,{childList:true,subtree:true});resBtns()}
function run(){dedupe();infoLoop();faqTap();resWatch()}
run();var k=0,iv=setInterval(function(){k++;run();if(k>=10)clearInterval(iv)},700);
if(d.readyState==='complete')setTimeout(typer,600);else window.addEventListener('load',function(){setTimeout(typer,600)});
})();
