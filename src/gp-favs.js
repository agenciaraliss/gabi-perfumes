/* gp-favs — Favoritos: coração nos cards + ícone no cabeçalho + gaveta de favoritos (localStorage gabi_favs) */
(function(){
if(window.GPX_FAV&&document.getElementById('gfv-css'))return;
var KEY='gabi_favs',subs=[];
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,60)))}catch(e){}subs.forEach(function(f){try{f(l)}catch(e){}})}
var API={list:load,has:function(id){id=String(id);return load().some(function(p){return String(p.id)===id})},
 add:function(p){if(!p||!p.id)return;var l=load().filter(function(x){return String(x.id)!==String(p.id)});l.unshift(p);save(l)},
 remove:function(id){save(load().filter(function(x){return String(x.id)!==String(id)}))},
 toggle:function(p){if(API.has(p.id)){API.remove(p.id);return false}API.add(p);return true},
 on:function(f){subs.push(f)},open:function(){open()}};
window.GPX_FAV=API;
var HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.6-4.6-8.9-9.4C2.3 7.6 4.3 4.6 7.5 4.6c2 0 3.5 1.1 4.5 2.6 1-1.5 2.5-2.6 4.5-2.6 3.2 0 5.2 3 4.4 6.3-1.3 4.8-8.9 9.4-8.9 9.4z"/></svg>';
var css=''
+'.gfv-h{position:absolute;top:10px;right:10px;z-index:6;width:34px;height:34px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.88);box-shadow:0 3px 10px rgba(110,56,38,.12);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .2s;-webkit-tap-highlight-color:transparent}'
+'.gfv-h:hover{transform:scale(1.08)}'
+'.gfv-h svg{width:17px;height:17px;fill:transparent;stroke:#8D4A35;stroke-width:1.6;transition:fill .25s}'
+'.gfv-h.on svg{fill:#8D4A35}'
+'.gfv-h.pop svg{animation:gfvPop .45s cubic-bezier(.3,1.8,.5,1)}'
+'@keyframes gfvPop{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}'
+'.gfv-burst{position:fixed;z-index:100000;pointer-events:none;width:0;height:0}'
+'.gfv-burst i{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#B8893B;animation:gfvB .6s ease-out forwards}'
+'@keyframes gfvB{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.4)}}'
+'.gfv-hd{position:absolute;right:calc(100% + 20px);top:50%;margin-top:-10px;display:block;width:20px;height:20px;border:0;background:transparent;padding:0;cursor:pointer;z-index:2;line-height:0}'
+'.gfv-hd svg{width:20px;height:20px;fill:none;stroke:#8D4A35;stroke-width:1.3}'
+'.gfv-hd b{position:absolute;top:12px;left:11px;width:16px;height:16px;border-radius:50%;border:1px solid #8D4A35;background:#8D4A35;color:#fff;font:700 10px/14px Montserrat,sans-serif;text-align:center;display:none;box-sizing:border-box}'
+'.gfv-hd.has b{display:block}'
+'.gfv-hd.bump svg{animation:gfvPop .5s cubic-bezier(.3,1.8,.5,1)}'
+'#gfv-tr{position:fixed;left:18px;bottom:20px;z-index:99980;display:flex;align-items:center;height:52px;border-radius:30px;background:#fff;border:1px solid #EADBCF;box-shadow:0 12px 30px rgba(58,51,45,.16);cursor:pointer;font-family:Montserrat,sans-serif;transform:translateY(160%);transition:transform .45s cubic-bezier(.3,1.3,.5,1);-webkit-tap-highlight-color:transparent;overflow:visible}'
+'#gfv-tr.sh{transform:none}'
+'#gfv-tr .hh{position:relative;width:52px;height:52px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:0 0 52px}'
+'#gfv-tr .hh svg{width:22px;height:22px;fill:#8D4A35;stroke:#8D4A35;stroke-width:1}'
+'#gfv-tr .hh i{position:absolute;top:2px;right:2px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#8D4A35;color:#fff;font:700 10px/18px Montserrat,sans-serif;font-style:normal;text-align:center}'
+'#gfv-tr .ex{display:flex;align-items:center;gap:10px;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .4s ease,opacity .3s,padding .4s;padding:0}'
+'#gfv-tr.op .ex{max-width:260px;opacity:1;padding:0 16px 0 2px}'
+'#gfv-tr .bt{display:flex;align-items:center;padding-left:4px}'
+'#gfv-tr .bt img{width:34px;height:34px;border-radius:50%;object-fit:contain;background:#fff;border:2px solid #fff;box-shadow:0 2px 6px rgba(58,51,45,.15);margin-left:-10px}'
+'#gfv-tr .bt img:first-child{margin-left:0}'
+'#gfv-tr .tx{display:flex;flex-direction:column;line-height:1.2}'
+'#gfv-tr .tx b{font-size:12.5px;font-weight:600;color:#3A332D}'
+'#gfv-tr .tx span{font-size:10.5px;color:#8D4A35}'
+'#gfv-tr .cl{width:26px;height:26px;margin-left:6px;border-radius:50%;border:1px solid #EADBCF;background:#FBF7F3;color:#8D4A35;font-size:14px;line-height:22px;text-align:center}'
+'#gfv-tr.bump .hh{animation:gfvTr .55s cubic-bezier(.3,1.8,.5,1)}'
+'@keyframes gfvTr{0%{transform:scale(1)}40%{transform:scale(1.15)}100%{transform:scale(1)}}'
+'.gfv-h.hint{animation:gfvBeat 1.1s ease-in-out 3}'
+'@keyframes gfvBeat{0%,100%{transform:scale(1)}20%{transform:scale(1.22)}40%{transform:scale(1)}60%{transform:scale(1.15)}}'
+'.gfv-tip{position:fixed;z-index:99985;transform:translate(6px,-50%);white-space:nowrap;background:#3A332D;color:#fff;font:500 11px Montserrat,sans-serif;padding:6px 10px;border-radius:14px;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none}'
+'.gfv-tip.sh{opacity:1;transform:translate(0,-50%)}'
+'.gfv-tip.dn:after{display:none}'
+'.gfv-tip:after{content:"";position:absolute;left:100%;top:50%;margin-top:-5px;border:5px solid transparent;border-left-color:#3A332D}'
+'@media(max-width:767px){#gfv-tr{left:12px;bottom:14px;height:48px}#gfv-tr .hh{width:48px;height:48px;flex-basis:48px}#gfv-tr .bt img{width:30px;height:30px}}'
+'#gfv-ov{position:fixed;inset:0;z-index:99990;background:rgba(58,51,45,.35);opacity:0;pointer-events:none;transition:opacity .3s}'
+'#gfv-ov.op{opacity:1;pointer-events:auto}'
+'#gfv-dr{position:fixed;top:0;right:0;bottom:0;z-index:99991;width:390px;max-width:92vw;background:#FBF7F3;box-shadow:-10px 0 40px rgba(58,51,45,.15);transform:translateX(105%);transition:transform .4s cubic-bezier(.3,.7,.2,1);display:flex;flex-direction:column;font-family:Montserrat,sans-serif;color:#3A332D}'
+'#gfv-dr.op{transform:none}'
+'#gfv-dr .gfv-top{display:flex;align-items:center;justify-content:space-between;padding:22px 22px 16px;border-bottom:1px solid #EEE0D4}'
+'#gfv-dr .gfv-top strong{font:italic 400 24px "Playfair Display",Georgia,serif;color:#8D4A35}'
+'#gfv-dr .gfv-top small{display:block;font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#B8893B;margin-bottom:2px}'
+'#gfv-dr .gfv-x{width:36px;height:36px;border-radius:50%;border:1px solid #E7D8CC;background:#fff;cursor:pointer;font-size:18px;line-height:1;color:#8D4A35}'
+'#gfv-dr .gfv-cp{position:relative;margin:14px 16px 4px;display:flex;align-items:stretch;background:#fff;border:1px solid #EADBCF;border-radius:16px;overflow:hidden;-webkit-mask:radial-gradient(circle 9px at 74px 0,transparent 8.5px,#000 9px) top/100% 51% no-repeat,radial-gradient(circle 9px at 74px 100%,transparent 8.5px,#000 9px) bottom/100% 51% no-repeat;mask:radial-gradient(circle 9px at 74px 0,transparent 8.5px,#000 9px) top/100% 51% no-repeat,radial-gradient(circle 9px at 74px 100%,transparent 8.5px,#000 9px) bottom/100% 51% no-repeat}'
+'#gfv-dr .gfv-cp .st{flex:0 0 74px;display:flex;align-items:center;justify-content:center;background:#8D4A35;border-right:1.5px dashed rgba(255,255,255,.5)}'
+'#gfv-dr .gfv-cp .st svg{width:28px;height:28px;fill:none;stroke:#F3DDB0;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}'
+'#gfv-dr .gfv-cp .bd{flex:1;padding:13px 14px;min-width:0}'
+'#gfv-dr .gfv-cp small{display:block;font-size:9.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#B8893B}'
+'#gfv-dr .gfv-cp strong{display:block;font:italic 400 18px/1.2 "Playfair Display",Georgia,serif;color:#3A332D;margin:3px 0 9px}'
+'#gfv-dr .gfv-cp .rv{position:relative;height:36px}'
+'#gfv-dr .gfv-cp .go{position:absolute;inset:0;border:0;border-radius:20px;background:#8D4A35;color:#fff;font:600 10.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:opacity .3s,transform .3s;z-index:2}'
+'#gfv-dr .gfv-cp .cd{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 6px 0 12px;border:1.5px dashed #C9A08C;border-radius:20px;background:#FBF7F3;font:700 13px Montserrat,sans-serif;letter-spacing:.12em;color:#8D4A35}'
+'#gfv-dr .gfv-cp .cd em{font-style:normal;font-size:10px;font-weight:600;letter-spacing:.04em;color:#fff;background:#8D4A35;border-radius:14px;padding:5px 9px;white-space:nowrap}'
+'#gfv-dr .gfv-cp.on .go{opacity:0;transform:scale(1.08);pointer-events:none}'
+'#gfv-dr .gfv-cp.on .cd{animation:gfvCd .5s cubic-bezier(.3,1.5,.5,1)}'
+'@keyframes gfvCd{0%{transform:scale(.85);opacity:0}100%{transform:none;opacity:1}}'
+'#gfv-dr .gfv-nt{margin:8px 18px 0;font-size:11px;color:#6B5E54;display:flex;gap:6px;align-items:center}'
+'#gfv-dr .gfv-nt b{color:#8D4A35}'
+'#gfv-dr .gfv-ls{flex:1;overflow:auto;padding:12px 16px 20px}'
+'#gfv-dr .gfv-it{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:center;padding:10px;margin-bottom:8px;background:#fff;border:1px solid #F0E4DA;border-radius:14px;animation:gfvIn .35s ease both}'
+'@keyframes gfvIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}'
+'#gfv-dr .gfv-it img{width:72px;height:72px;object-fit:contain;border-radius:10px;background:#fff;mix-blend-mode:darken}'
+'#gfv-dr .gfv-it a.n{display:block;font-size:12.5px;line-height:1.35;color:#3A332D!important;text-decoration:none!important;margin-bottom:4px}'
+'#gfv-dr .gfv-it span{font-size:12px;font-weight:600;color:#8D4A35}'
+'#gfv-dr .gfv-it .act{display:flex;flex-direction:column;gap:6px;align-items:flex-end}'
+'#gfv-dr .gfv-it .buy{height:32px;padding:0 14px;border-radius:20px;background:#8D4A35;color:#fff!important;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;display:inline-flex;align-items:center;text-decoration:none!important}'
+'#gfv-dr .gfv-it .rm{border:0;background:none;font-size:11px;color:#9A8B7F;cursor:pointer;padding:2px;text-decoration:underline}'
+'#gfv-dr .gfv-em{text-align:center;padding:50px 20px;color:#6B5E54;font-size:13px;line-height:1.6}'
+'#gfv-dr .gfv-em svg{width:38px;height:38px;fill:transparent;stroke:#C9A08C;stroke-width:1.2;margin-bottom:10px}'
+'@media(max-width:767px){#gfv-dr{top:auto;left:0;width:auto;max-width:none;max-height:82vh;border-radius:22px 22px 0 0;transform:translateY(105%)}#gfv-dr .gfv-top{padding:18px 18px 12px}.gfv-h{top:8px;right:8px;width:30px;height:30px}.gfv-h svg{width:15px;height:15px}}';
var st=document.createElement('style');st.id='gfv-css';st.textContent=css;document.head.appendChild(st);
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML}
function burst(el){var r=el.getBoundingClientRect(),b=document.createElement('span');b.className='gfv-burst';b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.top+r.height/2)+'px';for(var i=0;i<7;i++){var a=i/7*Math.PI*2,d=22+Math.random()*8,s=document.createElement('i');s.style.setProperty('--x',(Math.cos(a)*d).toFixed(1)+'px');s.style.setProperty('--y',(Math.sin(a)*d).toFixed(1)+'px');if(i%2)s.style.background='#8D4A35';b.appendChild(s)}document.body.appendChild(b);setTimeout(function(){b.remove()},700)}
API.burst=burst;
/* dados do produto a partir do card */
function fromCard(it){var id=it.getAttribute('data-product-id');if(!id)return null;var nm=it.querySelector('.js-item-name');var a=it.querySelector('a[href*="/produtos/"]');var im=it.querySelector('img');var pr='';try{var v=JSON.parse(it.getAttribute('data-variants'));var av=v.filter(function(x){return x.available})[0]||v[0];pr=av.price_short}catch(e){var pd=it.querySelector('.js-price-display');pr=pd?pd.textContent.trim():''}
 var src=im?(im.currentSrc||im.src||''):'';if(/^data:/.test(src)){var ss=(im.getAttribute('data-srcset')||im.getAttribute('srcset')||'').split(',').pop();src=(ss||'').trim().split(' ')[0]||src}
 return {id:id,name:nm?nm.textContent.trim():'',url:a?a.getAttribute('href'):'',img:src,price:pr}}
API.fromCard=fromCard;
/* corações nos cards */
function cards(){[].forEach.call(document.querySelectorAll('.js-item-product'),function(it){if(it.querySelector('.gfv-h'))return;var im=it.querySelector('.js-product-item-image-private, img');if(!im)return;var box=it.querySelector('.js-product-item-image-container-private')||im.parentElement.closest('div')||im.parentElement;if(!box)return;if(getComputedStyle(box).position==='static')box.style.position='relative';var id=it.getAttribute('data-product-id');var b=document.createElement('button');b.type='button';b.className='gfv-h'+(API.has(id)?' on':'');b.setAttribute('aria-label','Favoritar');b.setAttribute('data-id',id);b.innerHTML=HEART;box.appendChild(b)})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.gfv-h');if(!b)return;e.preventDefault();e.stopPropagation();var it=b.closest('.js-item-product');var p=it&&fromCard(it);if(!p)return;var on=API.toggle(p);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(on){burst(b);flyTo(it.querySelector('.js-product-item-image-container-private img, img'))}},true);
function flyTo(im){var hd=document.querySelector('#gfv-tr.sh .hh');if(!hd)hd=[].filter.call(document.querySelectorAll('.gfv-hd'),function(h){return h.getBoundingClientRect().width>0})[0];if(!im||!hd)return;var a=im.getBoundingClientRect(),z=hd.getBoundingClientRect();var g=document.createElement('img');g.src=im.currentSrc||im.src;g.style.cssText='position:fixed;z-index:100003;left:0;top:0;width:'+a.width+'px;height:'+a.height+'px;object-fit:contain;background:#fff;border-radius:14px;pointer-events:none;box-shadow:0 14px 30px rgba(58,51,45,.25)';document.body.appendChild(g);var k=g.animate([{transform:'translate('+a.left+'px,'+a.top+'px) scale(1)',opacity:1},{transform:'translate('+((a.left+z.left)/2)+'px,'+(Math.min(a.top,z.top)-40)+'px) scale(.45)',opacity:1,offset:.55},{transform:'translate('+(z.left+z.width/2-a.width/2)+'px,'+(z.top+z.height/2-a.height/2)+'px) scale(.06)',opacity:.6}],{duration:850,easing:'cubic-bezier(.45,0,.25,1)'});k.onfinish=function(){g.remove();hd.classList.remove('bump');void hd.offsetWidth;hd.classList.add('bump')}}
API.flyTo=flyTo;
function sync(){var l=load();var ids={};l.forEach(function(p){ids[String(p.id)]=1});[].forEach.call(document.querySelectorAll('.gfv-h'),function(b){b.classList.toggle('on',!!ids[b.getAttribute('data-id')])});[].forEach.call(document.querySelectorAll('.gfv-hd'),function(h){h.classList.toggle('has',l.length>0);h.querySelector('b').textContent=l.length});if(dr.classList.contains('op'))render()}
API.on(function(){sync();[].forEach.call(document.querySelectorAll('.gfv-hd'),function(h){h.classList.remove('bump');void h.offsetWidth;h.classList.add('bump')})});
/* ícone no cabeçalho */
function mk(cls){var h=document.createElement('button');h.type='button';h.className='gfv-hd '+cls;h.setAttribute('aria-label','Meus favoritos');h.innerHTML=HEART+'<b>0</b>';h.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open()});return h}
function head(){[].forEach.call(document.querySelectorAll('.js-cart-container'),function(c){if(c.querySelector('.gfv-hd'))return;if(getComputedStyle(c).position==='static')c.style.position='relative';c.appendChild(mk('gfv-hd-c'))})}
/* gaveta */
var ov=document.createElement('div');ov.id='gfv-ov';var dr=document.createElement('aside');dr.id='gfv-dr';dr.setAttribute('aria-label','Favoritos');
var CODE=(function(){var b=document.querySelector('.gpc-copy b');return b?b.textContent.trim():'PRIMEIRACOMPRA'})();
var GIFT='<svg viewBox="0 0 24 24"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1.3C7 7 9 7 12 7zm0 0c1.5-3 5-3.5 5-1.3C17 7 15 7 12 7z"/></svg>';
dr.innerHTML='<div class="gfv-top"><div><small>Seus favoritos</small><strong>Guardados pra depois</strong></div><button class="gfv-x" type="button" aria-label="Fechar">×</button></div><div class="gfv-cp"><span class="st">'+GIFT+'</span><div class="bd"><small>Primeira compra?</small><strong>Tem um cupom te esperando</strong><div class="rv"><div class="cd"><span>'+esc(CODE)+'</span><em>Copiado ✓</em></div><button class="go" type="button">Resgatar cupom</button></div></div></div><p class="gfv-nt">✦ Levando <b>4 decants ou mais</b>, 12% OFF automático.</p><div class="gfv-ls"></div>';
dr.querySelector('.gfv-cp .go').addEventListener('click',function(e){var cp=dr.querySelector('.gfv-cp');cp.classList.add('on');try{navigator.clipboard&&navigator.clipboard.writeText(CODE)}catch(_){}try{localStorage.setItem('gabi_cupom','1')}catch(_){}burst(e.currentTarget)});
dr.querySelector('.gfv-cp .cd').addEventListener('click',function(){try{navigator.clipboard&&navigator.clipboard.writeText(CODE)}catch(_){}var m=this.querySelector('em');m.textContent='Copiado ✓';});
try{if(localStorage.getItem('gabi_cupom')==='1')dr.querySelector('.gfv-cp').classList.add('on')}catch(_){}
document.body.appendChild(ov);document.body.appendChild(dr);
function render(){var l=load(),ls=dr.querySelector('.gfv-ls');if(!l.length){ls.innerHTML='<div class="gfv-em">'+HEART+'<br>Nada guardado ainda.<br>Toque no coração dos perfumes para salvar aqui.</div>';return}
 ls.innerHTML=l.map(function(p,i){return '<div class="gfv-it" style="animation-delay:'+(i*0.04)+'s"><a href="'+esc(p.url)+'"><img src="'+esc(p.img)+'" alt="" loading="lazy"></a><div><a class="n" href="'+esc(p.url)+'">'+esc(p.name)+'</a><span>'+esc(p.price)+'</span></div><div class="act"><a class="buy" href="'+esc(p.url)+'">Comprar</a><button class="rm" type="button" data-id="'+esc(p.id)+'">remover</button></div></div>'}).join('')}
function open(){render();ov.classList.add('op');dr.classList.add('op');tray()}
function close(){ov.classList.remove('op');dr.classList.remove('op');tray()}
ov.addEventListener('click',close);dr.querySelector('.gfv-x').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
dr.addEventListener('click',function(e){var r=e.target.closest('.rm');if(r)API.remove(r.getAttribute('data-id'))});

/* bandeja de favoritos (canto inferior esquerdo) */
var tr=document.createElement('div');tr.id='gfv-tr';tr.setAttribute('role','button');tr.setAttribute('aria-label','Abrir favoritos');tr.innerHTML='<span class="hh">'+HEART+'<i></i></span><span class="ex"><span class="bt"></span><span class="tx"><b></b><span>ver e comprar</span></span><span class="cl" aria-label="Fechar">×</span></span>';document.body.appendChild(tr);
var trT;function trOpen(ms){tr.classList.add('op');clearTimeout(trT);if(ms)trT=setTimeout(function(){tr.classList.remove('op')},ms)}
tr.addEventListener('click',function(e){if(e.target.closest('.cl')){e.stopPropagation();clearTimeout(trT);tr.classList.remove('op');return}if(!tr.classList.contains('op')){trOpen(4000);return}open()});
/* some quando menu, carrinho, busca ou qualquer janela está aberta */
function blocked(){var b=document.body.className+' '+document.documentElement.className;if(/(^|\s)(gm[A-Za-z]*-open|gmp-open|gmm-open|menu-open|modal-open|overflow-none|nav-open)(\s|$)/.test(b))return true;var m=document.querySelector('.modal-show, .js-modal.modal-show, .modal.is-open');return !!(m&&m.getBoundingClientRect().width)}
new MutationObserver(function(){tray()}).observe(document.body,{attributes:true,attributeFilter:['class','style']});setInterval(function(){if(tr.classList.contains('sh')===blocked())tray()},700);
function tray(){var l=load();tr.classList.toggle('sh',l.length>0&&!dr.classList.contains('op')&&!blocked());tr.querySelector('.hh i').textContent=l.length;tr.querySelector('.bt').innerHTML=l.slice(0,3).map(function(p){return '<img src="'+esc(p.img)+'" alt="">'}).join('');tr.querySelector('b').textContent=l.length+(l.length>1?' favoritos':' favorito')}
API.on(function(l){tray();tr.classList.remove('bump');void tr.offsetWidth;tr.classList.add('bump');if(l&&l.length&&!dr.classList.contains('op'))trOpen(2600)});
/* dica: o coração do primeiro card visível bate e mostra "Guarde seus preferidos" (1x por sessão) */
var hinted=false;try{hinted=sessionStorage.getItem('gfv_hint')==='1'}catch(_){}
if(!hinted&&'IntersectionObserver' in window){var hio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting||hinted)return;hinted=true;try{sessionStorage.setItem('gfv_hint','1')}catch(_){}hio.disconnect();var b=en.target;setTimeout(function(){b.classList.add('hint');var t=document.createElement('span');t.className='gfv-tip';t.textContent='Toque e guarde seus preferidos';document.body.appendChild(t);var br=b.getBoundingClientRect();var tw=t.offsetWidth,lf=br.left-8-tw;if(lf<8){t.classList.add('dn');t.style.top=(br.bottom+8+t.offsetHeight/2)+'px';t.style.left=Math.max(8,Math.min(br.right-tw,innerWidth-tw-8))+'px'}else{t.style.top=(br.top+br.height/2)+'px';t.style.left=lf+'px'}var hs=function(){t.remove();window.removeEventListener('scroll',hs)};window.addEventListener('scroll',hs,{passive:true});setTimeout(function(){t.classList.add('sh')},50);setTimeout(function(){t.classList.remove('sh');b.classList.remove('hint');setTimeout(function(){t.remove()},400)},3800)},500)})},{threshold:1});
 setTimeout(function(){var h=[].filter.call(document.querySelectorAll('.js-item-product:not(.swiper-slide-duplicate) .gfv-h'),function(x){var r=x.getBoundingClientRect();return r.width>0&&r.left>40})[0];if(h)hio.observe(h)},1600)}
window.addEventListener('storage',function(e){if(e.key===KEY){sync();tray()}});
function place(){[].forEach.call(document.querySelectorAll('.gfv-hd'),function(h){var c=h.parentNode,cr=c.getBoundingClientRect();if(!cr.width)return;var ac=null;[].forEach.call(document.querySelectorAll('.header-account'),function(a){var r=a.getBoundingClientRect();if(r.width&&Math.abs(r.top-cr.top)<20&&r.left<cr.left)ac=r});h.style.right=ac?('calc(100% + '+Math.round(cr.left-ac.left+20)+'px)'):'calc(100% + 20px)'})}
window.addEventListener('resize',function(){clearTimeout(place._t);place._t=setTimeout(place,150)});
function pass(){cards();head();place();sync();tray()}
pass();[600,1500,3500,7000].forEach(function(t){setTimeout(pass,t)});
})();
