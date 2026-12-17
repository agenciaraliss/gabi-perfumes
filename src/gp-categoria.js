(function(){var d=document,w=window;var S=d.getElementById('ns-section-product_list');if(!S||w.__gcat)return;w.__gcat=1;
var T='#8D4A35',TX='#3A332D',MU='#8A7A6E',LN='#EEE0D4',SO='#FBF7F3';
var P='html body ';
var css=[
/* largura igual à home */
P+'.page-header,'+P+'#ns-section-product_list .products-grid{max-width:1320px;margin-left:auto!important;margin-right:auto!important;padding-left:24px!important;padding-right:24px!important;box-sizing:border-box}',
/* cabeçalho */
P+'.page-header{width:100%!important;padding-top:34px!important;padding-bottom:30px!important;margin-bottom:26px!important;border-bottom:1px solid '+LN+'}',
P+'.page-header .breadcrumbs{font:500 11px Montserrat,Arial,sans-serif!important;letter-spacing:.06em;color:#A08E80!important;margin-bottom:14px!important}',
P+'.page-header .breadcrumbs a{color:#A08E80!important;text-decoration:none}',P+'.page-header .breadcrumbs a:hover{color:'+T+'!important}',
P+'.page-header .breadcrumbs .breadcrumb-crumb.active,'+P+'.page-header .breadcrumbs span:last-child{color:'+T+'!important}',
P+'.page-header .page-header-title{font:500 46px/1.1 "Playfair Display",Georgia,serif!important;text-transform:none!important;letter-spacing:-.005em!important;color:'+TX+'!important;margin:0 0 10px!important}',
P+'.page-header .page-header-title:first-letter{text-transform:uppercase}',
P+'.page-header .page-header-description{max-width:640px;font:400 14px/1.65 Montserrat,Arial,sans-serif!important;color:#7A6658!important;margin:0!important}',
P+'.page-header .page-header-title-row{display:block!important;width:100%!important;max-width:none!important}',P+'.page-header .page-header-title-inner{display:block!important}',P+'.page-header .page-header-count{display:inline-flex!important;align-items:center;margin:14px 0 0!important;padding:6px 12px;border:1px solid '+LN+';border-radius:999px;font:600 10px Montserrat,Arial,sans-serif!important;letter-spacing:.14em;text-transform:uppercase;color:'+MU+'!important}','.gcat-k{display:flex;align-items:center;gap:10px;margin:0 0 10px;font:600 10.5px Montserrat,Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:'+T+'}',
'.gcat-k:before{content:"";width:26px;height:1px;background:'+T+'}',
/* controles: filtrar / ordenar */
P+'#ns-section-product_list .filters-controls-content h2,'+P+'#ns-section-product_list .filters-controls-content .h3,'+P+'#ns-section-product_list .modal-header{font:500 22px "Playfair Display",Georgia,serif!important;text-transform:none!important;color:'+TX+'!important}',
P+'#ns-section-product_list select.js-sort-by-private{height:40px!important;padding:0 38px 0 16px!important;border:1px solid '+LN+'!important;border-radius:999px!important;background-color:#fff!important;font:500 12.5px Montserrat,Arial,sans-serif!important;color:'+TX+'!important;box-shadow:none!important}',
/* filtros */
P+'#ns-section-product_list .filters-container h3,'+P+'#ns-section-product_list .filter-title,'+P+'#ns-section-product_list [class*=filter] > h4,'+P+'#ns-section-product_list .h6,'+P+'#ns-section-product_list .font-weight-bold{font:600 11px Montserrat,Arial,sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:'+T+'!important}',
P+'#ns-section-product_list .filters-title,'+P+'#ns-section-product_list .accordion-toggle-label,'+P+'#ns-section-product_list .price-filter-label{font:600 11px Montserrat,Arial,sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:'+T+'!important}',P+'#ns-section-product_list label{font:400 13px Montserrat,Arial,sans-serif!important;color:#5E4A3D!important;cursor:pointer}',
P+'#ns-section-product_list .checkbox-container .checkbox-icon{width:17px!important;height:17px!important;border:1px solid #D6C3B3!important;border-radius:5px!important;background:#fff!important;transition:background .2s,border-color .2s}',P+'#ns-section-product_list .checkbox-container:hover .checkbox-icon{border-color:'+T+'!important}',P+'#ns-section-product_list .checkbox-container input:checked+.checkbox .checkbox-icon{background:'+T+'!important;border-color:'+T+'!important}',P+'#ns-section-product_list .checkbox-container .checkbox-text{font:400 13px Montserrat,Arial,sans-serif!important;color:#5E4A3D!important}',P+'#ns-section-product_list hr,'+P+'#ns-section-product_list .divider{border-color:'+LN+'!important;opacity:1}',
P+'#ns-section-product_list .modal a:not(.btn){color:'+T+'!important}',P+'#ns-section-product_list .category-back{font:500 12px Montserrat,Arial,sans-serif!important;color:'+MU+'!important}',
P+'#ns-section-product_list input[type=number],'+P+'#ns-section-product_list input[type=text]{height:40px!important;border:1px solid '+LN+'!important;border-radius:10px!important;font:500 13px Montserrat,Arial,sans-serif!important}',
P+'#ns-section-product_list button[type=submit],'+P+'#ns-section-product_list .btn-primary{background:'+T+'!important;border-color:'+T+'!important;color:#fff!important;border-radius:10px!important}',
/* cards iguais aos da home */
P+'#ns-section-product_list .js-item-product{position:relative}',
P+'#ns-section-product_list .product-item-image-container{background:#F8F8F8!important;border-radius:0!important;overflow:hidden}',
P+'#ns-section-product_list .product-item-image-container img{mix-blend-mode:normal;transition:transform .6s cubic-bezier(.2,.7,.2,1)}',
P+'#ns-section-product_list .js-item-product:hover .product-item-image-container img{transform:scale(1.04)}',
P+'#ns-section-product_list .product-item-information{padding:14px 7px 0!important;text-align:left!important}',
P+'#ns-section-product_list .product-item-name{font:400 11px/1.5 Montserrat,Arial,sans-serif!important;text-transform:uppercase!important;letter-spacing:.04em!important;color:#3F302A!important;min-height:33px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:6px!important}',
P+'#ns-section-product_list .product-item-price{font:500 14px Montserrat,Arial,sans-serif!important;color:#363636!important}',
P+'#ns-section-product_list .product-item-installments{font-size:10px!important;color:'+MU+'!important}',
P+'#ns-section-product_list .product-item-payment-discount,'+P+'#ns-section-product_list .payment-discount-price-product-container{font:500 11px Montserrat,Arial,sans-serif!important;color:'+T+'!important}',
P+'#ns-section-product_list .product-item-stock-notice{font-size:10.5px!important;color:'+T+'!important}',
P+'#ns-section-product_list .labels.order-first{position:absolute!important;top:10px;left:10px;z-index:3;margin:0!important}',
P+'#ns-section-product_list .product-item-promo-label{background:rgba(255,255,255,.96)!important;color:'+T+'!important;font:600 8px Montserrat,Arial,sans-serif!important;letter-spacing:.06em;text-transform:uppercase;border-radius:0!important;padding:6px 8px!important;border:0!important}',
P+'#ns-section-product_list .gpx{display:flex!important;flex-direction:column;gap:8px;padding:12px 7px 4px!important}',
P+'#ns-section-product_list .gpx-sel{height:36px!important;border:1px solid '+LN+'!important;border-radius:999px!important;padding:0 14px!important;font:500 12px Montserrat,Arial,sans-serif!important;color:'+TX+'!important;background-color:#fff!important}',
P+'#ns-section-product_list .gpx-add{height:40px!important;border-radius:999px!important;background:'+T+'!important;color:#fff!important;font:600 11px Montserrat,Arial,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;border:0!important;display:flex!important;align-items:center;justify-content:center;gap:8px;transition:background .25s}',
P+'#ns-section-product_list .gpx-add:hover{background:#6E3826!important}',
P+'#ns-section-product_list .gpx-add svg.gcat-bag{width:14px;height:14px}',
/* celular */
'@media(max-width:767px){',
P+'.page-header,'+P+'#ns-section-product_list .products-grid{padding-left:16px!important;padding-right:16px!important}',
P+'.page-header{padding-top:22px!important;padding-bottom:20px!important;margin-bottom:16px!important;text-align:center}',
P+'.page-header .page-header-title{font-size:32px!important}',
P+'.page-header .page-header-description{margin:0 auto!important;font-size:13px!important}',
'.gcat-k{justify-content:center}',
P+'#ns-section-product_list .category-controls{gap:8px;padding:8px 0!important;background:rgba(255,255,255,.96)!important;backdrop-filter:blur(8px)}',
P+'#ns-section-product_list .category-controls .btn,'+P+'#ns-section-product_list .category-controls button,'+P+'#ns-section-product_list .category-controls a{height:42px!important;border:1px solid '+LN+'!important;border-radius:999px!important;background:#fff!important;font:600 11px Montserrat,Arial,sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:'+TX+'!important}',
P+'#ns-section-product_list .product-item-information{padding:10px 2px 0!important}',
P+'#ns-section-product_list .gpx{padding:10px 2px 2px!important}',
P+'#ns-section-product_list .gpx-sel{height:34px!important;font-size:11px!important;padding:0 10px!important}',
P+'#ns-section-product_list .gpx-add{height:38px!important;font-size:10px!important;letter-spacing:.06em!important}',
'}'
].join('');
var s=d.createElement('style');s.id='gcat-css';s.textContent=css;d.head.appendChild(s);
/* olho acima do título com o caminho pai */
var h1=d.querySelector('.page-header .page-header-title');
if(h1&&!d.querySelector('.gcat-k')){var crumbs=[].slice.call(d.querySelectorAll('.page-header .breadcrumbs a')).map(function(a){return a.textContent.trim()}).filter(function(t){return t&&!/^in[ií]cio$/i.test(t)});var k=d.createElement('span');k.className='gcat-k';k.textContent=crumbs.length?crumbs[crumbs.length-1]:'Gabriela Perfumes';h1.parentNode.insertBefore(k,h1)}
if(h1&&h1.textContent===h1.textContent.toUpperCase()){h1.textContent=h1.textContent.toLowerCase().replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase()}).replace(/ (E|De|Da|Do|Das|Dos|Para|Com) /g,function(m){return m.toLowerCase()})}
var cnt=d.querySelector('.page-header .page-header-count'),ds=d.querySelector('.page-header .page-header-description');if(cnt&&ds&&ds.nextSibling!==cnt){cnt.textContent=cnt.textContent.replace(/produtos?/i,'perfumes');ds.parentNode.insertBefore(cnt,ds.nextSibling)}
/* botão "Comprar" com sacolinha, como na home */
var BAG='<svg class="gcat-bag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
function btns(){[].slice.call(S.querySelectorAll('.gpx-add')).forEach(function(b){if(b.dataset.gcat)return;if(!/adicionar ao carrinho|comprar/i.test(b.textContent))return;b.dataset.gcat=1;b.setAttribute('aria-label','Adicionar ao carrinho');b.innerHTML='<span>Comprar</span>'})}
btns();var n=0,t=setInterval(function(){btns();if(++n>12)clearInterval(t)},700);
if('MutationObserver' in w){var g=S.querySelector('.js-product-table');if(g)new MutationObserver(function(){setTimeout(btns,50)}).observe(g,{childList:true})}
})();

;(function(){if(window.__gcatFix)return;window.__gcatFix=1;document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#ns-section-product_list .gpx-add');if(!b)return;setTimeout(function(){if(/^Adicionar/.test(b.textContent.trim()))b.textContent='Comprar'},1900)},true)})();
