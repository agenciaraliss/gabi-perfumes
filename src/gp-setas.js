/* gp-setas — setas dos carrosséis no meio da FOTO quando o tema as colocou no meio do card inteiro (Mais vendidos) */
(function(){
function fix(){[].forEach.call(document.querySelectorAll('.js-products-list-slider-container, .products-list-slider-container'),function(c){var im=[].filter.call(c.querySelectorAll('.js-item-product:not(.swiper-slide-duplicate) .js-product-item-image-container-private'),function(x){return x.getBoundingClientRect().height>0})[0];if(!im)return;var ir=im.getBoundingClientRect(),mid=ir.top+ir.height/2;[].forEach.call(c.querySelectorAll(':scope > .swiper-button-prev, :scope > .swiper-button-next'),function(a){var ar=a.getBoundingClientRect();if(!ar.height)return;var dlt=mid-(ar.top+ar.height/2);if(Math.abs(dlt)<12)return;var cur=parseFloat(getComputedStyle(a).top)||0;a.style.setProperty('top',Math.round(cur+dlt)+'px','important')})})}
fix();[400,1200,3000,6000].forEach(function(t){setTimeout(fix,t)});
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){[].forEach.call(document.querySelectorAll('.swiper-button-prev,.swiper-button-next'),function(a){a.style.removeProperty('top')});fix()},200)});
window.addEventListener('load',fix);
})();
