(function(){
var d=document,w=window;if(w.__gcx)return;w.__gcx=1;
var M=d.getElementById('modal-cart');if(!M)return;
var T='#8D4A35',TX='#3A332D',BD='#EEE0D4',SOFT='#FBF7F3';
var css=[
/* header */
'#modal-cart .modal-header{display:flex;align-items:center;gap:10px}',
'#modal-cart .modal-title{font-family:"Playfair Display",Georgia,serif!important;font-size:22px!important;font-weight:500!important;color:'+TX+'}',
'.gcx-n{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:999px;background:#F6ECE4;color:'+T+';font:600 11px Montserrat,Arial,sans-serif;letter-spacing:.02em;white-space:nowrap}',
'.gcx-n:empty{display:none}',
/* item card */
'#modal-cart .js-cart-item.cart-item{position:relative;border:1px solid '+BD+';border-radius:14px;background:#fff;padding:12px!important;margin:0 0 10px!important;box-shadow:0 1px 0 rgba(58,51,45,.02);transition:border-color .25s,box-shadow .25s}',
'#modal-cart .js-cart-item.cart-item:hover{border-color:#E2CDBD;box-shadow:0 6px 18px rgba(58,51,45,.06)}',
'#modal-cart .cart-item-image-container{background:#F9F9F9;border-radius:10px;overflow:hidden}',
'#modal-cart .cart-item-image{mix-blend-mode:multiply}',
'.gcx-brand{display:flex;align-items:center;gap:6px;margin:0 0 3px;font:600 10px Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:'+T+'}',
'.gcx-brand:before{content:"";width:5px;height:5px;border-radius:50%;background:'+T+'}',
'#modal-cart .cart-item-name{font:600 13px/1.35 Montserrat,Arial,sans-serif!important;color:'+TX+'!important;text-decoration:none}',
'#modal-cart .cart-item-variant{font:500 12px Montserrat,Arial,sans-serif;color:#8A7F76}',
'#modal-cart .cart-item-delete .js-cart-item-remove{width:30px;height:30px;padding:0!important;border-radius:50%;background:'+SOFT+';display:inline-flex;align-items:center;justify-content:center;font-size:0!important;color:#9A8F86;transition:background .2s,color .2s}',
'#modal-cart .cart-item-delete .js-cart-item-remove:hover{background:#F3E4DA;color:'+T+'}',
'#modal-cart .cart-item-delete .js-cart-item-remove svg.gcx-trash{width:14px;height:14px}',
/* quantity pill */
'#modal-cart .cart-item-quantity .form-quantity .grid{border:1px solid '+BD+';border-radius:999px;overflow:hidden;background:#fff;align-items:center}',
'#modal-cart .cart-item-quantity .js-cart-quantity-btn{color:'+T+'!important;border:0!important;transition:background .2s}',
'#modal-cart .cart-item-quantity .js-cart-quantity-btn:hover{background:#F6ECE4}',
'#modal-cart .cart-item-quantity input{border:0!important;font:600 13px Montserrat,Arial,sans-serif!important;color:'+TX+'!important;background:transparent!important}',
'#modal-cart .cart-item-subtotal .js-cart-item-subtotal,#modal-cart .cart-item-subtotal [class*=subtotal]:not([class*=compare]){font-weight:700;color:'+TX+'}',
/* frete card */
'#modal-cart .gp-frete{border-radius:14px!important}',
/* cross-sell */
'.gcx-x{margin:6px 0 14px;padding:14px 14px 6px;border-radius:14px;background:'+SOFT+';border:1px solid #F1E6DC}',
'.gcx-x-h{display:flex;align-items:baseline;justify-content:space-between;margin:0 0 10px}',
'.gcx-x-h b{font:500 17px "Playfair Display",Georgia,serif;color:'+TX+'}',
'.gcx-x-h span{font:600 10px Montserrat,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:'+T+'}',
'.gcx-r{display:flex;align-items:center;gap:12px;padding:9px 10px;margin:0 0 8px;border-radius:12px;background:#fff;border:1px solid #F1E6DC}',
'.gcx-r .i{flex:0 0 46px;height:46px;border-radius:9px;background:#F9F9F9 center/contain no-repeat}',
'.gcx-r .t{flex:1;min-width:0}',
'.gcx-r .t a{display:block;font:600 12.5px/1.3 Montserrat,Arial,sans-serif;color:'+TX+';text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.gcx-r .t small{display:block;margin-top:2px;font:600 12px Montserrat,Arial,sans-serif;color:'+T+'}',
'.gcx-r button{all:unset;cursor:pointer;flex:0 0 auto;height:32px;padding:0 14px;border-radius:999px;background:'+T+';color:#fff;font:600 11px Montserrat,Arial,sans-serif;letter-spacing:.04em;transition:background .2s,transform .2s}',
'.gcx-r button:hover{background:#6E3826}',
'.gcx-r button:active{transform:scale(.96)}',
'.gcx-r button.ok{background:#5E7B5A}',
/* summary */
'#modal-cart .cart-subtotals-container{border:1px solid '+BD+';border-radius:14px;padding:14px 16px!important;background:#fff}',
'#modal-cart .cart-totals-row{font-family:Montserrat,Arial,sans-serif}',
'#modal-cart .js-cart-total-container .h2,#modal-cart .cart-total,#modal-cart .js-cart-total{font-weight:700!important;color:'+TX+'!important}',
/* notification toast */
'.js-alert-add-to-cart-private .notification{border:1px solid '+BD+'!important;border-radius:16px!important;box-shadow:0 18px 40px rgba(58,51,45,.12)!important;padding:14px 14px 16px!important;overflow:hidden;position:relative;background:#fff!important}',
'.js-alert-add-to-cart-private .notification-cart-image-container{background:#F9F9F9;border-radius:10px;overflow:hidden}',
'.gcx-ok{display:flex;align-items:center;gap:6px;font:600 11px Montserrat,Arial,sans-serif;letter-spacing:.04em;color:'+T+';margin:0 0 4px}',
'.gcx-ok i{width:16px;height:16px;border-radius:50%;background:'+T+';display:inline-flex;align-items:center;justify-content:center}',
'.gcx-ok i:after{content:"";width:6px;height:3px;border:solid #fff;border-width:0 0 1.6px 1.6px;transform:translateY(-1px) rotate(-45deg)}',
'.gcx-go{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:40px;margin-top:12px;border-radius:999px;background:'+T+';color:#fff;font:600 12px Montserrat,Arial,sans-serif;letter-spacing:.06em;transition:background .2s}',
'.gcx-go:hover{background:#6E3826}',
'.gcx-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:'+T+';transform-origin:0 50%;opacity:.85}',
'.gcx-bar.run{animation:gcxb 3.2s linear forwards}',
'@keyframes gcxb{from{transform:scaleX(1)}to{transform:scaleX(0)}}'
].join('');
var st=d.createElement('style');st.id='gcx-css';st.textContent=css;d.head.appendChild(st);
var TRASH='<svg class="gcx-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.5 7V4.8c0-.4.4-.8.8-.8h3.4c.4 0 .8.4.8.8V7M6.5 7l.8 12.2c.1.9.8 1.6 1.7 1.6h6c.9 0 1.6-.7 1.7-1.6L17.5 7M10 11v6M14 11v6"/></svg>';
function brandOf(n){var m=n.replace(/\s*\((decant|lacrado)[^)]*\)\s*$/i,'').match(/[–-]\s*([^–-]+)$/);return m?m[1].trim():''}
function items(){var L=[].slice.call(M.querySelectorAll('.js-ajax-cart-list .js-cart-item'));
  L.forEach(function(it){if(it.dataset.gcx)return;it.dataset.gcx=1;
    var nm=it.querySelector('.cart-item-name'),nc=it.querySelector('.cart-item-name-container');
    if(nm&&nc&&!nc.querySelector('.gcx-brand')){var b=brandOf(nm.textContent.replace(/\s+/g,' ').trim());if(b){var e=d.createElement('div');e.className='gcx-brand';e.textContent=b;nc.insertBefore(e,nc.firstChild)}}
    var rm=it.querySelector('.cart-item-delete .js-cart-item-remove');if(rm&&!rm.querySelector('svg')){rm.setAttribute('aria-label','Remover');rm.setAttribute('title','Remover');rm.insertAdjacentHTML('afterbegin',TRASH)}
  });
  var q=0;L.forEach(function(it){var i=it.querySelector('.js-cart-quantity-input');q+=parseInt(i&&i.value,10)||1});
  var pill=M.querySelector('.gcx-n');if(!pill){var t=M.querySelector('.modal-title');if(t){pill=d.createElement('span');pill.className='gcx-n';t.parentNode.insertBefore(pill,t.nextSibling)}}
  if(pill)pill.textContent=L.length?(q+(q===1?' item':' itens')):'';
  return L;
}
function inCart(){return [].slice.call(M.querySelectorAll('.js-cart-item .cart-item-name')).map(function(a){return a.textContent.replace(/\s+/g,' ').trim().toLowerCase()})}
function cross(L){
  var old=M.querySelector('.gcx-x');var host=M.querySelector('.js-ajax-cart-list');if(!host)return;
  if(!L.length){if(old)old.remove();return}
  var have=inCart();var seen={};
  var pool=[].slice.call(d.querySelectorAll('#ns-section-alternative_products .js-item-product, .js-item-product')).filter(function(c){
    if(c.classList.contains('swiper-slide-duplicate')||!c.querySelector('.gpx-add')||/sem estoque|esgotado/i.test(c.textContent))return false;
    var n=((c.querySelector('.js-item-name')||{}).textContent||'').replace(/\s+/g,' ').trim();if(!n||seen[n])return false;seen[n]=1;
    return have.indexOf(n.toLowerCase())<0});
  var pick=pool.slice(0,2);var key=pick.map(function(c){return (c.querySelector('.js-item-name')||{}).textContent}).join('|');
  if(old&&old.dataset.k===key)return;if(old)old.remove();if(pick.length<1)return;
  var box=d.createElement('div');box.className='gcx-x';box.dataset.k=key;box.innerHTML='<div class="gcx-x-h"><b>Complete sua coleção</b><span>Gabriela</span></div>';
  pick.forEach(function(c){var a=c.querySelector('a[href*="/produtos/"]'),im=c.querySelector('img');var src=im?(im.currentSrc||im.getAttribute('data-src')||im.src):'';
    var nm=((c.querySelector('.js-item-name')||{}).textContent||'').replace(/\s*\(decant\)\s*$/i,'').replace(/\s+/g,' ').trim();
    var pix=((c.querySelector('.js-payment-discount-price-product')||{}).textContent||'').trim(),pr=((c.querySelector('.js-price-display')||{}).textContent||'').trim();
    var r=d.createElement('div');r.className='gcx-r';r.innerHTML='<a class="i"></a><div class="t"><a></a><small></small></div><button type="button">+ Adicionar</button>';
    var ai=r.querySelector('a.i');ai.href=a?a.getAttribute('href'):'#';ai.style.backgroundImage='url("'+src+'")';var an=r.querySelector('.t a');an.href=ai.href;an.textContent=nm;
    r.querySelector('small').textContent=pix?(pix+' no Pix'):pr;
    r.querySelector('button').addEventListener('click',function(){var b=c.querySelector('.gpx-add');if(!b)return;var me=this;me.textContent='Adicionando…';b.click();setTimeout(function(){me.classList.add('ok');me.textContent='✓ Adicionado'},900)});
    box.appendChild(r)});
  var fr=M.querySelector('.gp-frete');var anchor=fr?fr.closest('.js-visible-on-cart-filled')||fr:null;
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor.nextSibling);else host.parentNode.insertBefore(box,host.nextSibling);
}
function toast(){var n=d.querySelector('.js-alert-add-to-cart-private .notification');if(!n||n.dataset.gcx)return;n.dataset.gcx=1;
  var info=n.querySelector('.notification-info-container');if(info&&!info.querySelector('.gcx-ok')){var ok=d.createElement('div');ok.className='gcx-ok';ok.innerHTML='<i></i><span>Adicionado ao carrinho</span>';info.insertBefore(ok,info.firstChild)}
  var go=d.createElement('button');go.type='button';go.className='gcx-go';go.innerHTML='Ver carrinho <span aria-hidden="true">→</span>';
  go.addEventListener('click',function(){var x=n.querySelector('.js-cart-notification-close-private');if(x)x.click();var o=d.querySelector('.js-cart-container .js-modal-open-private');if(o)o.click()});
  n.appendChild(go);var bar=d.createElement('span');bar.className='gcx-bar';n.appendChild(bar);
}
function runBar(){var bar=d.querySelector('.js-alert-add-to-cart-private .gcx-bar');if(!bar)return;bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run')}
var tm=0;function all(){clearTimeout(tm);tm=setTimeout(function(){var L=items();cross(L);toast()},60)}
all();
var lst=M.querySelector('.js-ajax-cart-list');if(lst&&'MutationObserver' in w){new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t.closest&&t.closest('.gcx-x'))continue;all();return}}).observe(lst,{childList:true,subtree:true})}
M.addEventListener('click',function(){setTimeout(all,400)},true);
var nt=d.querySelector('.js-alert-add-to-cart-private');if(nt&&'MutationObserver' in w){new MutationObserver(function(){if(nt.style.display!=='none'&&!nt.classList.contains('notification-hidden')){toast();runBar()}}).observe(nt,{attributes:true,attributeFilter:['style','class']})}
})();

;(function(){if(document.getElementById('gcx-dup'))return;var s=document.createElement('style');s.id='gcx-dup';s.textContent='.gcx-ok ~ .notification-cart-success{display:none!important}';document.head.appendChild(s)})();
