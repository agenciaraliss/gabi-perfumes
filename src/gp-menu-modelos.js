(function(){
if(window.__gpmm)return;
var d=document,T='#8D4A35',TD='#6E3826',TX='#3A332D',LN='#EEE0D4',SF='#FBF7F3',BD='#8F1D2C',G='#B8893B';
var FS="'Playfair Display',Georgia,serif",FM="Montserrat,Arial,sans-serif";
if(!d.querySelector('link[href*="Playfair+Display"]')){var lk=d.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&display=swap';d.head.appendChild(lk)}
var css=[
'.gmm{display:none}',
'@media(max-width:767px){',
/* ---------- A: tela cheia ---------- */
'#gmA{display:flex;flex-direction:column;position:fixed;inset:0;z-index:10000;background:'+SF+';clip-path:circle(0 at 34px 86px);transition:clip-path .7s cubic-bezier(.7,0,.2,1);overflow:hidden}',
'body.gmA-open #gmA{clip-path:circle(150% at 34px 86px)}',
'#gmA .gm-top{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid '+LN+'}',
'#gmA .gm-top img{height:44px}',
'.gm-x{all:unset;width:40px;height:40px;display:grid;place-items:center;cursor:pointer;position:relative}',
'.gm-x::before,.gm-x::after{content:"";position:absolute;width:20px;height:1.4px;background:'+TX+';transform:rotate(45deg)}',
'.gm-x::after{transform:rotate(-45deg)}',
'#gmA .gm-mq{padding:20px 0 14px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}',
'#gmA .gm-row{display:flex;gap:26px;width:max-content;animation:gmMq 26s linear infinite;padding:2px 0}',
'#gmA .gm-row.r2{animation-direction:reverse;animation-duration:30s}',
'@keyframes gmMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
'#gmA .gm-row a{font:italic 400 32px/1.15 '+FS+';color:rgba(58,51,45,.28);text-decoration:none;white-space:nowrap;transition:color .5s}',
'#gmA .gm-row a.on{color:'+T+'}',
'#gmA .gm-list{flex:1;overflow:auto;padding:4px 22px 0}',
'#gmA .gm-list a{display:flex;align-items:center;gap:12px;padding:15px 0;border-bottom:1px solid '+LN+';text-decoration:none;color:'+TX+';opacity:0;transform:translateY(12px)}',
'body.gmA-open #gmA .gm-list a{animation:gmIn .5s cubic-bezier(.2,.8,.2,1) forwards}',
'@keyframes gmIn{to{opacity:1;transform:none}}',
'#gmA .gm-list a span{flex:1;font:500 13px/1 '+FM+';letter-spacing:.14em;text-transform:uppercase}',
'#gmA .gm-list a em{font-style:normal;color:'+T+'}',
'#gmA .gm-list a.xmas span{color:'+BD+'}',
'.gm-pill{font:600 9px/1 '+FM+';letter-spacing:.08em;color:#fff;background:'+BD+';border-radius:20px;padding:5px 8px}',
'#gmA .gm-ft,#gmB .gm-ft{display:flex;justify-content:center;gap:18px;padding:16px 18px calc(18px + env(safe-area-inset-bottom));border-top:1px solid '+LN+'}',
'.gm-ft a{font:500 10.5px/1 '+FM+';letter-spacing:.12em;text-transform:uppercase;color:'+T+';text-decoration:none}',
/* ---------- B: cards com foto ---------- */
'#gmB-veil{display:block;position:fixed;inset:0;z-index:9999;background:rgba(43,33,29,.4);opacity:0;pointer-events:none;transition:opacity .35s}',
'body.gmB-open #gmB-veil{opacity:1;pointer-events:auto}',
'#gmB{display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;width:88%;max-width:380px;z-index:10000;background:#fff;transform:translateX(-102%);transition:transform .5s cubic-bezier(.2,.8,.2,1);box-shadow:20px 0 50px -30px rgba(60,40,30,.5)}',
'body.gmB-open #gmB{transform:none}',
'#gmB .gm-top{display:flex;align-items:center;justify-content:space-between;padding:12px 14px 12px 18px;border-bottom:1px solid '+LN+'}',
'#gmB .gm-top img{height:42px}',
'#gmB .gm-body{flex:1;overflow:auto;padding:16px}',
'#gmB .gm-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
'#gmB .gm-card{position:relative;display:block;aspect-ratio:4/5;border-radius:16px;overflow:hidden;background:#F9F9F9;text-decoration:none;opacity:0;transform:scale(.96)}',
'body.gmB-open #gmB .gm-card{animation:gmCard .5s cubic-bezier(.2,.8,.2,1) forwards}',
'@keyframes gmCard{to{opacity:1;transform:none}}',
'#gmB .gm-card img{position:absolute;left:50%;top:44%;width:78%;height:66%;object-fit:contain;transform:translate(-50%,-50%);transition:transform .5s}',
'#gmB .gm-card:active img{transform:translate(-50%,-50%) scale(1.05)}',
'#gmB .gm-card b{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-between;font:400 17px/1.1 '+FS+';color:'+TX+'}',
'#gmB .gm-card b em{font-style:normal;color:'+T+';font-size:14px}',
'#gmB .gm-card.xmas{background:'+BD+'}',
'#gmB .gm-card.xmas b{color:#fff}',
'#gmB .gm-card.xmas b em{color:#E9C98B}',
'#gmB .gm-card.xmas .gm-pill{position:absolute;top:10px;left:10px;background:#fff;color:'+BD+'}',
'#gmB .gm-natal{position:absolute;left:50%;top:44%;width:74%;aspect-ratio:1;transform:translate(-50%,-50%)}',
'.gm-natal img{position:absolute!important;inset:0;width:100%!important;height:100%!important;object-fit:contain!important;transform:none!important;left:0!important;top:0!important}',
'#gmB .gm-card.xmas .gm-natal{filter:drop-shadow(0 12px 16px rgba(0,0,0,.35))}',
'#gmC .gm-natal{position:relative;display:block;width:100%;height:100%;border-radius:50%;overflow:hidden}',
'#gmB .gm-lb{font:600 10px/1 '+FM+';letter-spacing:.18em;text-transform:uppercase;color:'+T+';margin:20px 2px 10px}',
'#gmB .gm-chips{display:flex;flex-wrap:wrap;gap:8px}',
'#gmB .gm-chips a{display:inline-flex;align-items:center;height:36px;padding:0 14px;border:1px solid '+LN+';border-radius:999px;background:'+SF+';color:'+TX+';text-decoration:none;font:400 12.5px/1 '+FM+'}',
/* ---------- C: bolinhas no topo ---------- */
'#gmC{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;padding:12px 16px 14px;background:#fff;border-bottom:1px solid '+LN+';scroll-snap-type:x proximity}',
'#gmC::-webkit-scrollbar{display:none}',
'#gmC a{flex:none;display:flex;flex-direction:column;align-items:center;gap:7px;width:66px;text-decoration:none;scroll-snap-align:start}',
'#gmC a i{position:relative;width:62px;height:62px;border-radius:50%;background:#F9F9F9;padding:3px;box-sizing:border-box}',
'#gmC a i::before{content:"";position:absolute;inset:-2px;border-radius:50%;background:conic-gradient(from 210deg,'+T+','+G+','+T+');-webkit-mask:radial-gradient(circle,transparent 30px,#000 31px);mask:radial-gradient(circle,transparent 30px,#000 31px)}',
'#gmC a i img{width:100%;height:100%;border-radius:50%;object-fit:contain;background:#F9F9F9;mix-blend-mode:multiply}',
'#gmC a span{font:500 9.5px/1.2 '+FM+';letter-spacing:.08em;text-transform:uppercase;color:'+TX+';text-align:center;white-space:nowrap}',
'#gmC a.xmas i{background:'+BD+'}',
'#gmC a.xmas i img{background:transparent;mix-blend-mode:normal}',
'#gmC a.xmas span{color:'+BD+';font-weight:600}',
/* ---------- D: barra fininha ---------- */
'#gmD{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:9990;height:calc(56px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:#fff;border-top:1px solid '+LN+'}',
'#gmD a,#gmD button{all:unset;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:'+TX+';font:500 8.5px/1 '+FM+';letter-spacing:.12em;text-transform:uppercase}',
'#gmD svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}',
'#gmD .on{color:'+T+'}',
'#gmD .on::before{content:"";position:absolute;top:-1px;left:30%;right:30%;height:2px;background:'+T+'}',
'#gmD .gm-n{position:absolute;top:8px;left:50%;margin-left:4px;min-width:14px;height:14px;border-radius:8px;background:'+T+';color:#fff;font:600 8.5px/14px '+FM+';text-align:center;letter-spacing:0}',
'body.gmD-on{padding-bottom:56px}',
'body.gmD-on .btn-whatsapp{bottom:70px!important}',
'}'
].join('\n');
var st=d.createElement('style');st.id='gmm-css';st.textContent=css;d.head.appendChild(st);

function txt(e){return (e&&e.textContent||'').replace(/\s+/g,' ').trim()}
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var row=d.querySelector('.gp-menu-desktop');
var cats=[];
[].forEach.call(row?row.children:[],function(c){var label,href;
 if(c.tagName==='A'){label=txt(c);href=c.getAttribute('href')}
 else if(c.tagName==='DETAILS'){label=txt(c.querySelector('summary'));var f=c.querySelector('.gp-menu-panel a');href=f&&f.getAttribute('href')}
 if(label&&href&&!/d[úu]vidas/i.test(label))cats.push({l:label,h:href,x:/natal/i.test(href)});
});
var fams=[],seen={};
d.querySelectorAll('.gp-menu-desktop .gp-menu-profiles a').forEach(function(a){var h=a.getAttribute('href');if(seen[h])return;seen[h]=1;fams.push({l:txt(a),h:h})});
var wa=d.querySelector('a.btn-whatsapp');var waH=wa?wa.href:'https://wa.me/5511923521264';
var logo=d.querySelector('.logo-img');var logoSrc=logo?(logo.currentSrc||logo.src):'';
var ham=d.querySelector('[data-target="#nav-hamburger"]'),cartB=d.querySelector('[data-target="#modal-cart"]');

/* imagens das categorias: produtos de cada lista, sem repetir entre categorias */
var NB='https://acdn-us.mitiendanube.com/stores/001/262/928/media/';
var NATAL=[NB+'e2ac9fcf-gp-natal-born-in-roma/source.webp',NB+'c3c83f06-gp-natal-bolinha/source.webp'];
var CAND={},ASSIGN=null,waiting=[];
function listFor(c){
 return new Promise(function(res){
  var key='gmm_imgs_'+c.h;try{var v=sessionStorage.getItem(key);if(v){res(JSON.parse(v));return}}catch(e){}
  fetch(c.h,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){
   var doc=new DOMParser().parseFromString(h,'text/html');var out=[];
   doc.querySelectorAll('.js-item-product').forEach(function(it){if(out.length>=6)return;var im=it.querySelector('img');if(!im)return;
    var s=im.getAttribute('data-srcset')||im.getAttribute('srcset')||im.getAttribute('data-src')||im.getAttribute('src')||'';
    var parts=s.split(',').map(function(p){return p.trim().split(' ')[0]}).filter(function(p){return p&&!/^data:/.test(p)});
    var pick=parts.filter(function(p){return /-640-0/.test(p)})[0]||parts[parts.length-1];
    if(pick){if(pick.indexOf('//')===0)pick='https:'+pick;out.push(pick)}});
   try{sessionStorage.setItem(key,JSON.stringify(out))}catch(e){}res(out);
  }).catch(function(){res([])});
 });
}
function assign(cb){
 if(ASSIGN){cb(ASSIGN);return}waiting.push(cb);if(waiting.length>1)return;
 var regs=cats.filter(function(c){return !c.x});
 Promise.all(regs.map(listFor)).then(function(lists){
  var used={},map={};
  regs.forEach(function(c,i){var l=lists[i]||[];var u=l.filter(function(x){return !used[x]})[0]||l[0]||'';if(u)used[u]=1;map[c.h]=u});
  ASSIGN=map;waiting.forEach(function(f){f(map)});waiting=[];
 });
}
function fillImgs(root){
 assign(function(map){root.querySelectorAll('img[data-gmh]').forEach(function(im){var u=map[im.getAttribute('data-gmh')];if(u&&!im.getAttribute('src'))im.src=u})});
 root.querySelectorAll('.gm-natal').forEach(function(w){if(w.childNodes.length)return;NATAL.forEach(function(u){var i=d.createElement('img');i.alt='';i.src=u;w.appendChild(i)})});
}

/* ---------- builders ---------- */
function buildA(){
 var o=el('div','gmm');o.id='gmA';o.setAttribute('role','dialog');o.setAttribute('aria-label','Menu');
 var top=el('div','gm-top','<a href="/"><img alt="Gabriela Perfumes"></a><button class="gm-x" aria-label="Fechar"></button>');top.querySelector('img').src=logoSrc;o.appendChild(top);
 var mq=el('div','gm-mq');var half=Math.ceil(fams.length/2);
 [fams.slice(0,half),fams.slice(half)].forEach(function(set,ri){var r=el('div','gm-row'+(ri?' r2':''));for(var k=0;k<2;k++)set.forEach(function(f){var a=el('a');a.href=f.h;a.textContent=f.l;r.appendChild(a)});mq.appendChild(r)});
 o.appendChild(mq);
 var ls=el('div','gm-list');cats.forEach(function(c,i){var a=el('a',c.x?'xmas':'');a.href=c.h;a.innerHTML='<span></span>'+(c.x?'<b class="gm-pill">12% OFF</b>':'')+'<em>→</em>';a.querySelector('span').textContent=c.l;a.style.animationDelay=(0.25+i*0.05)+'s';ls.appendChild(a)});o.appendChild(ls);
 var ft=el('div','gm-ft','<a href="/rastreio/">Rastrear</a><a href="/como-funciona-o-cashback-da-gabi-perfumes">Cashback</a><a class="w" target="_blank" rel="noopener">WhatsApp</a><a href="/account/login/">Conta</a>');ft.querySelector('.w').href=waH;o.appendChild(ft);
 d.body.appendChild(o);
 o.querySelector('.gm-x').addEventListener('click',function(){d.body.classList.remove('gmA-open')});
 var words=o.querySelectorAll('.gm-row a'),wi=0;setInterval(function(){words.forEach(function(x){x.classList.remove('on')});if(!words.length)return;var n=fams.length?wi%fams.length:0;var lbl=fams[n]&&fams[n].l;words.forEach(function(x){if(x.textContent===lbl)x.classList.add('on')});wi++},1500);
}
function buildB(){
 var v=el('div','gmm');v.id='gmB-veil';d.body.appendChild(v);
 var o=el('div','gmm');o.id='gmB';o.setAttribute('role','dialog');o.setAttribute('aria-label','Menu');
 var top=el('div','gm-top','<a href="/"><img alt="Gabriela Perfumes"></a><button class="gm-x" aria-label="Fechar"></button>');top.querySelector('img').src=logoSrc;o.appendChild(top);
 var b=el('div','gm-body');var g=el('div','gm-grid');
 cats.forEach(function(c,i){var a=el('a','gm-card'+(c.x?' xmas':''));a.href=c.h;a.innerHTML=(c.x?'<span class="gm-pill">12% OFF</span><span class="gm-natal"></span>':'<img alt="" data-gmh="">')+'<b><span></span><em>→</em></b>';if(!c.x)a.querySelector('img').setAttribute('data-gmh',c.h);a.querySelector('b span').textContent=c.l;a.style.animationDelay=(0.12+i*0.05)+'s';g.appendChild(a)});
 b.appendChild(g);
 if(fams.length){var lb=el('div','gm-lb');lb.textContent='Famílias olfativas';b.appendChild(lb);var ch=el('div','gm-chips');fams.forEach(function(f){var a=el('a');a.href=f.h;a.textContent=f.l;ch.appendChild(a)});b.appendChild(ch)}
 o.appendChild(b);
 var ft=el('div','gm-ft','<a href="/rastreio/">Rastrear</a><a href="/como-funciona-o-cashback-da-gabi-perfumes">Cashback</a><a class="w" target="_blank" rel="noopener">WhatsApp</a><a href="/account/login/">Conta</a>');ft.querySelector('.w').href=waH;o.appendChild(ft);
 d.body.appendChild(o);fillImgs(o);
 function close(){d.body.classList.remove('gmB-open')}
 o.querySelector('.gm-x').addEventListener('click',close);v.addEventListener('click',close);
}
function buildC(){
 var r=el('nav','gmm');r.id='gmC';r.setAttribute('aria-label','Categorias');
 cats.forEach(function(c){var a=el('a',c.x?'xmas':'');a.href=c.h;a.innerHTML=c.x?'<i><span class="gm-natal"></span></i><span></span>':'<i><img alt="" data-gmh=""></i><span></span>';if(!c.x)a.querySelector('img').setAttribute('data-gmh',c.h);a.querySelector('span').textContent=c.l.replace(/^Kit de /i,'');r.appendChild(a)});
 var hd=d.querySelector('header.js-header');hd.parentNode.insertBefore(r,hd.nextSibling);fillImgs(r);
}
var IC={home:'<svg viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></svg>',busca:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',quiz:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>'};
function buildD(){
 var b=el('nav','gmm');b.id='gmD';b.setAttribute('aria-label','Atalhos');
 b.innerHTML='<a href="/" class="h">'+IC.home+'Início</a><button type="button" class="s">'+IC.busca+'Buscar</button><button type="button" class="m">'+IC.menu+'Menu</button><a href="/descubra-seu-perfume/" class="q">'+IC.quiz+'Descubra</a><button type="button" class="c">'+IC.bag+'Sacola<span class="gm-n"></span></button>';
 if(location.pathname==='/')b.querySelector('.h').classList.add('on');
 if(/descubra/.test(location.pathname))b.querySelector('.q').classList.add('on');
 d.body.appendChild(b);
 b.querySelector('.s').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});var s=d.querySelector('.js-search-input');if(s)setTimeout(function(){s.focus()},300)});
 b.querySelector('.m').addEventListener('click',function(){ham&&ham.click()});
 b.querySelector('.c').addEventListener('click',function(){cartB&&cartB.click()});
 var n=b.querySelector('.gm-n');setInterval(function(){var v=parseInt(txt(d.querySelector('.js-cart-widget-amount')),10)||0;n.textContent=v;n.style.display=v?'block':'none'},800);
}

/* hamburger abre A ou B */
var mode=null;
if(ham)ham.addEventListener('click',function(e){
 if(mode!=='A'&&mode!=='B')return;
 if(!window.matchMedia('(max-width:767px)').matches)return;
 e.preventDefault();e.stopImmediatePropagation();
 d.body.classList.add(mode==='A'?'gmA-open':'gmB-open');
},true);

function set(m){
 mode=m;
 ['gmA','gmB','gmB-veil','gmC','gmD'].forEach(function(id){var x=d.getElementById(id);if(x)x.remove()});
 d.body.classList.remove('gmA-open','gmB-open','gmD-on');
 if(m==='A')buildA();if(m==='B')buildB();if(m==='C')buildC();if(m==='D'){buildD();d.body.classList.add('gmD-on')}
 try{localStorage.setItem('gpx_menu_modelo',m||'')}catch(e){}
}
function open(){if(mode==='A'||mode==='B'){d.body.classList.add(mode==='A'?'gmA-open':'gmB-open')}else if(ham)ham.click()}
window.__gpmm={set:set,open:open,close:function(){d.body.classList.remove('gmA-open','gmB-open')}};
var saved='';try{saved=localStorage.getItem('gpx_menu_modelo')||''}catch(e){}
if(saved)set(saved);
})();
