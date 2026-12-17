(function(){
if(window.__gpmPlus)return;window.__gpmPlus=1;
var d=document;
var T='#8D4A35',TX='#3A332D',LN='#EEE0D4',SF='#FBF7F3',BD='#8F1D2C';
var FS="'Playfair Display',Georgia,serif",FM="Montserrat,Arial,sans-serif";
var D='html body .gp-menu-desktop',M='html body #nav-hamburger .gp-drawer-menu';
var css=[
/* ---------- DESKTOP ---------- */
D+' .gp-menu-panel{background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-top:1px solid '+LN+'!important;box-shadow:0 34px 60px -42px rgba(60,40,30,.45)!important}',
D+' .gp-menu-row>a,'+D+' .gp-menu-item>summary{position:relative;transition:color .2s}',
D+' .gp-menu-row>a:hover,'+D+' .gp-menu-item>summary:hover{color:'+T+'!important;text-decoration:none!important}',
D+' .gp-menu-row>a::after,'+D+' .gp-menu-item>summary::before{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:'+T+';transform:scaleX(0);transform-origin:center;transition:transform .35s cubic-bezier(.2,.7,.2,1)}',
D+' .gp-menu-row>a:hover::after,'+D+' .gp-menu-item>summary:hover::before,'+D+' .gp-menu-item[open]>summary::before{transform:scaleX(1)}',
D+' .gp-menu-item[open]>summary{box-shadow:none!important;color:'+T+'!important}',
D+' .gp-menu-item>summary::after{transition:transform .3s}',
D+' .gp-menu-row>a[href$="/natal"]{color:'+BD+'!important;font-weight:600!important}',
D+' .gp-menu-row>a[href$="/natal"]::after{background:'+BD+'}',
D+' .gp-menu-row>a[href$="/natal"]::before{display:inline-block;transform-origin:50% 90%}',
D+' .gp-menu-row>a[href$="/natal"]:hover::before{animation:gpmSwing .9s ease}',
'@keyframes gpmSwing{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}70%{transform:rotate(-5deg)}}',
D+' .gp-menu-panel>div:not(.gw-mprev):not(.gpm-cards) h2,'+D+' .gp-menu-panel>div:not(.gw-mprev):not(.gpm-cards) h3{font:600 10.5px/1.4 '+FM+'!important;letter-spacing:.16em!important;text-transform:uppercase!important;color:'+T+'!important;margin:0 0 12px!important}',
D+' .gp-menu-panel>div:not(.gw-mprev):not(.gpm-cards) a{color:'+TX+'!important;font-size:13px!important;text-decoration:none!important;transition:color .2s,transform .25s;will-change:transform}',
D+' .gp-menu-panel>div:not(.gw-mprev):not(.gpm-cards) a:hover{color:'+T+'!important;transform:translateX(4px)}',
D+' .gp-menu-item-duvidas .gp-menu-panel{display:flex!important;justify-content:center!important;padding:28px 24px 32px!important}',
/* cards (desktop + drawer) */
'.gpm-cards{display:grid!important;grid-template-columns:repeat(3,minmax(0,280px));gap:16px}',
'html body .gp-menu .gpm-cards a,html body .gp-drawer-menu .gpm-cards a{display:flex!important;align-items:center;gap:14px;padding:16px 18px!important;border:1px solid '+LN+';border-radius:14px;background:'+SF+';color:'+TX+'!important;text-decoration:none!important;text-transform:none!important;transition:border-color .25s,transform .25s,box-shadow .25s;min-height:0!important}',
'html body .gp-menu .gpm-cards a:hover{border-color:'+T+';transform:translateY(-2px);box-shadow:0 14px 26px -18px rgba(60,40,30,.45)}',
'html body .gp-menu .gpm-cards a::before,html body .gp-drawer-menu .gpm-cards a::before{display:none!important;content:none!important}','html body .gp-menu .gpm-cards a:hover,html body .gp-menu .gpm-cards a.is-on{color:#3A332D!important;opacity:1!important}','html body .gpm-cards a span{color:#3A332D!important}','.gpm-cards a i{width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid '+LN+';display:grid;place-items:center;flex:none;transition:background .25s,border-color .25s}',
'.gpm-cards a i svg{width:19px;height:19px;stroke:'+T+';fill:none;stroke-width:1.3;transition:stroke .25s}',
'.gpm-cards a:hover i{background:'+T+';border-color:'+T+'}',
'.gpm-cards a:hover i svg{stroke:#fff}',
'.gpm-cards a span{flex:1;white-space:nowrap;font:400 17px/1.25 '+FS+'!important;letter-spacing:0!important}',
'.gpm-cards a em{font-style:normal;color:'+T+';font-size:15px;transition:transform .25s}',
'.gpm-cards a:hover em{transform:translateX(4px)}',
/* ---------- DRAWER (mobile) ---------- */
'html body #nav-hamburger .modal-header{background:#fff!important;border-bottom:1px solid '+LN+';display:flex!important;align-items:center;justify-content:space-between;padding:10px 16px!important;min-height:62px}',
'.gpm-logo{height:46px;width:auto;display:block}',
M+'{padding-top:6px;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}',
M+' .gp-menu-row>a:not([href$="/natal"]),'+M+' .gp-menu-item>summary{min-height:54px!important;padding:0 2px!important;font:500 12.5px/1 '+FM+'!important;letter-spacing:.1em!important;color:'+TX+'!important;border-bottom:1px solid '+LN+'!important;display:flex!important;align-items:center;justify-content:space-between}',
M+' .gp-menu-row>a:not([href$="/natal"])::after{content:"";width:6px;height:6px;border:solid '+T+';border-width:0 1.4px 1.4px 0;transform:rotate(-45deg);margin-right:4px;flex:none}',
M+' .gp-menu-item>summary::after{content:""!important;display:block!important;width:7px;height:7px;border:solid '+T+'!important;border-width:0 1.4px 1.4px 0!important;transform:rotate(45deg);margin:0 4px 4px 0!important;transition:transform .3s}',
M+' .gp-menu-item[open]>summary{color:'+T+'!important;border-bottom-color:transparent!important;box-shadow:none!important}',
M+' .gp-menu-item[open]>summary::after{transform:rotate(225deg);margin:4px 4px 0 0!important}',
M+' .gp-menu-panel{display:block!important;width:auto!important;max-width:100%!important;min-width:0!important;overflow:hidden!important;box-sizing:border-box!important;background:'+SF+'!important;border-radius:16px;padding:18px 16px 8px!important;margin:0 0 10px!important;animation:gpmDrop .3s ease both}',
'@keyframes gpmDrop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}',
M+' .gp-menu-panel>div{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}',
M+' .gp-menu-panel .gp-menu-profiles{display:flex!important;flex-wrap:wrap;gap:8px!important}',
M+' .gp-menu-panel h2,'+M+' .gp-menu-panel h3{display:block!important;flex-basis:100%;font:600 10px/1.3 '+FM+'!important;letter-spacing:.16em!important;text-transform:uppercase!important;color:'+T+'!important;margin:0 0 2px!important}',
M+' .gp-menu-panel>div:first-child>h2{display:none!important}',
M+' .gp-menu-panel>div:not(.gpm-cards):not(.gpm-prod-w) a{display:inline-flex!important;align-items:center;min-height:36px!important;padding:0 14px!important;border:1px solid '+LN+';border-radius:999px;background:#fff;font:400 12.5px/1 '+FM+'!important;color:'+TX+'!important;text-transform:none!important;text-decoration:none!important}',
M+' .gp-menu-panel>div:first-child:not(.gpm-cards)>a:first-of-type{flex-basis:100%;justify-content:center;background:'+T+';border-color:'+T+';color:#fff!important;font-weight:500!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-size:11.5px!important;min-height:44px!important}',
M+' .gp-menu-panel>div:first-child:not(.gpm-cards)>a:first-of-type::after{content:"→";margin-left:8px}',
M+' .gpm-cards{grid-template-columns:1fr!important;gap:8px;width:100%}',
M+' .gpm-cards a{padding:12px 14px!important;background:#fff!important}',
M+' .gpm-cards a span{font-size:16px!important}',
M+' .gpm-cards a i{width:38px;height:38px}',
M+' .gpm-prod-w{display:block!important}',M+' .gpm-prod{min-width:0!important;width:calc(100% + 32px)!important;box-sizing:border-box;display:flex!important;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px!important;padding:2px 16px 4px;scroll-snap-type:x mandatory;scroll-padding-inline:16px}',
M+' .gpm-prod::-webkit-scrollbar{display:none}',
M+' .gpm-prod a.gpm-p{flex:0 0 112px!important;display:block!important;min-height:0!important;padding:0!important;border:0!important;background:none!important;border-radius:0!important;scroll-snap-align:start;white-space:normal}',
'.gpm-p i{display:block;width:112px;height:112px;border-radius:12px;background:#fff center/82% no-repeat;border:1px solid '+LN+'}',
'.gpm-p b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:400 11px/1.35 '+FM+';color:'+TX+';margin-top:7px}',
'.gpm-p s{display:block;text-decoration:none;font:500 11.5px '+FM+';color:'+T+';margin-top:3px}'
].join('\n');
var st=d.createElement('style');st.id='gpm-plus-css';st.textContent=css;d.head.appendChild(st);

var IC={
 descubra:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
 rastreio:'<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
 cashback:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.2-.6-2.7-1.6M12 6.5V8m0 8v1.5"/></svg>'
};
function cards(root){
 root.querySelectorAll('.gp-menu-item-duvidas .gp-menu-panel>div:first-child').forEach(function(box){
  if(box.classList.contains('gpm-cards'))return;
  box.classList.add('gpm-cards');
  box.querySelectorAll('a').forEach(function(a){
   var h=a.getAttribute('href')||'',k=/descubra/.test(h)?'descubra':/rastreio/.test(h)?'rastreio':'cashback';
   var t=a.textContent.trim();
   a.innerHTML='<i>'+IC[k]+'</i><span></span><em>→</em>';a.querySelector('span').textContent=t;
  });
 });
}
function logo(){
 var mh=d.querySelector('#nav-hamburger .modal-header');if(!mh||mh.querySelector('.gpm-logo'))return;
 var src=d.querySelector('.logo-img');if(!src)return;
 var a=d.createElement('a');a.href='/';a.setAttribute('aria-label','Gabriela Perfumes');
 var im=d.createElement('img');im.className='gpm-logo';im.alt='Gabriela Perfumes';im.src=src.currentSrc||src.src;a.appendChild(im);
 mh.insertBefore(a,mh.firstChild);
}
function prods(){
 var dr=d.querySelector('.gp-drawer-menu');if(!dr)return;
 var dk=d.querySelectorAll('.gp-menu-desktop details.gp-menu-item'),mb=dr.querySelectorAll('details.gp-menu-item');
 mb.forEach(function(m){
  if(m.querySelector('.gpm-prod'))return;
  var lbl=(m.querySelector('summary')||{}).textContent;var src=null;
  dk.forEach(function(x){if(x.querySelector('summary').textContent.trim()===String(lbl).trim())src=x});
  if(!src)return;var g=src.querySelectorAll('.gw-mprev a');var items=[];
  g.forEach(function(a){var im=a.querySelector('img');if(!im)return;var tx=a.textContent.replace(/\s+/g,' ').trim();var pr=(tx.match(/R\$\s?[\d.,]+/)||[''])[0];var nm=tx.replace(pr,'').trim();if(nm)items.push({h:a.getAttribute('href'),i:im.currentSrc||im.src,n:nm,p:pr})});
  if(items.length<2)return;
  var seen={};items=items.filter(function(it){if(seen[it.h])return false;seen[it.h]=1;return true});
  var w=d.createElement('div');w.className='gpm-prod-w';
  var h=d.createElement('h3');
  var r=d.createElement('div');r.className='gpm-prod';
  items.slice(0,6).forEach(function(it){var a=d.createElement('a');a.className='gpm-p';a.href=it.h;a.innerHTML='<i></i><b></b><s></s>';a.querySelector('i').style.backgroundImage='url("'+it.i+'")';a.querySelector('b').textContent=it.n;a.querySelector('s').textContent=it.p;r.appendChild(a)});
  w.appendChild(r);var p=m.querySelector('.gp-menu-panel');if(p)p.insertBefore(w,p.children[1]||null);
 });
}
function hover(){
 var mq=window.matchMedia('(hover:hover) and (min-width:768px)');
 d.querySelectorAll('.gp-menu-desktop details.gp-menu-item').forEach(function(dt){
  if(dt.__gpmH)return;dt.__gpmH=1;var t;
  dt.addEventListener('mouseenter',function(){if(!mq.matches)return;clearTimeout(t);t=setTimeout(function(){d.querySelectorAll('.gp-menu-desktop details[open]').forEach(function(o){if(o!==dt)o.open=false});dt.open=true},90)});
  dt.addEventListener('mouseleave',function(){if(!mq.matches)return;clearTimeout(t);t=setTimeout(function(){dt.open=false},180)});
  var sm=dt.querySelector('summary');
  sm.addEventListener('click',function(e){if(mq.matches&&e.detail>0&&dt.open){e.preventDefault()}});
 });
}
function run(){cards(d);logo();hover();prods()}
run();var n=0,iv=setInterval(function(){n++;run();if(n>=10)clearInterval(iv)},700);
d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.js-modal-open-private,[data-toggle="#nav-hamburger"]'))setTimeout(run,250)},true);
})();
