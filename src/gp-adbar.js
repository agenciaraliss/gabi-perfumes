/* gp-adbar — barra de anúncios do cabeçalho: 1 mensagem por vez, ícones de traço dourado, setas, swipe, linha de tempo */
(function(){
if(document.getElementById('gab'))return;
var bar=document.querySelector('.js-navigation-bar');var grp=bar&&bar.querySelector('.navigation-bar-group-nav-announcements');if(!grp)return;
var links=[].slice.call(grp.querySelectorAll('.announcement-link'));if(!links.length)return;
var IC={
 gift:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1.3C7 7 9 7 12 7zm0 0c1.5-3 5-3.5 5-1.3C17 7 15 7 12 7z"/>',
 truck:'<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7zM6.5 18.2a1.7 1.7 0 1 0 0-.1zM16.5 18.2a1.7 1.7 0 1 0 0-.1z"/>',
 store:'<path d="M4 9.5V20h16V9.5M3 9.5 5 4h14l2 5.5c0 1.3-1 2.3-2.3 2.3S16.4 10.8 16.4 9.5c0 1.3-1 2.3-2.2 2.3S12 10.8 12 9.5c0 1.3-1 2.3-2.2 2.3S7.6 10.8 7.6 9.5c0 1.3-1 2.3-2.3 2.3S3 10.8 3 9.5zM10 20v-5h4v5"/>',
 ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10" stroke-dasharray="0"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.2c-.5-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 1.9 0 2.6 5.4 1.4 5.4 4.1 0 1.1-1.1 2-2.8 2-1.2 0-2.3-.5-2.8-1.4M12 6.5V8M12 16v1.5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'
};
function pick(t){t=t.toLowerCase();if(/cupom|primeira compra/.test(t))return 'ticket';if(/cashback/.test(t))return 'coin';if(/retire|retirada/.test(t))return 'store';if(/sedex|entrega|em casa|frete/.test(t))return 'truck';if(/kit|presente|natal/.test(t))return 'gift';return 'spark'}
var EMO=/^[\s\u2600-\u27BF\uFE0F\u200D]*(?:[\uD83C-\uDBFF][\uDC00-\uDFFF][\s\uFE0F\u200D]*)*/;
function strip(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null,false),n;while(n=w.nextNode()){if(n.nodeValue.trim()){n.nodeValue=n.nodeValue.replace(EMO,'');break}}}
var Q='#gab ';
var css=''
+'.js-navigation-bar.gab-on{padding:0!important;min-height:0!important;background:linear-gradient(90deg,#7E412F,#8D4A35 30%,#8D4A35 70%,#7E412F)!important}'
+'.js-navigation-bar.gab-on>.navigation-bar-inner,.js-navigation-bar.gab-on>.container>.navigation-bar-inner{display:none!important}'
+Q+'{position:relative;height:34px;overflow:hidden;font-family:Montserrat,sans-serif;color:#fff;-webkit-mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}'
+Q+'.gab-tr{display:flex;align-items:center;height:100%;width:max-content;animation:gabM linear infinite;will-change:transform}'
+Q+':hover .gab-tr{animation-play-state:paused}'
+'@keyframes gabM{to{transform:translateX(-50%)}}'
+Q+'.gab-s{display:flex;align-items:center;gap:9px;padding:0 26px;white-space:nowrap;position:relative}'
+Q+'.gab-s:after{content:"✦";position:absolute;right:-5px;top:50%;margin-top:-7px;font-size:9px;line-height:14px;color:#E8C98F;opacity:.7}'
+Q+'.gab-s svg{flex:0 0 15px;width:15px;height:15px;fill:none;stroke:#E8C98F;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}'
+Q+'.announcement-link:before,'+Q+'.announcement-link:after{content:none!important;display:none!important}'
+Q+'.gab-s .announcement-link{font-size:12px!important;font-weight:400!important;letter-spacing:.03em;line-height:1.3;color:#fff!important;text-decoration:none!important;white-space:nowrap;padding:0!important;margin:0!important;display:inline!important}'
+Q+'a.announcement-link{border-bottom:1px solid rgba(232,201,143,.55)!important;transition:border-color .25s}'
+Q+'a.announcement-link:hover{border-color:#E8C98F!important}'
+Q+'.gpc-copy{cursor:pointer}'
+Q+'.gpc-copy b{display:inline-block;margin-left:6px;padding:1px 8px;border:1px dashed rgba(232,201,143,.8);border-radius:5px;font-weight:600;letter-spacing:.08em;color:#F3DDB0}'
+'#gab-ok{position:fixed;left:50%;top:44px;z-index:99999;height:24px;line-height:24px;padding:0 12px;margin-left:-60px;border-radius:12px;background:#E8C98F;color:#6E3826;font:700 10.5px Montserrat,sans-serif;letter-spacing:.08em;opacity:0;transform:translateY(-4px);transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap}'
+'#gab-ok.sh{opacity:1;transform:none}'
+'@media(max-width:767px){'
+Q+'{height:32px}'
+Q+'.gab-s{padding:0 20px;gap:7px}'
+Q+'.gab-s svg{flex-basis:14px;width:14px;height:14px}'
+Q+'.gab-s .announcement-link{font-size:11px!important;letter-spacing:.01em}'
+Q+'.gpc-copy b{margin-left:4px;padding:0 6px}'
+'}';
var st=document.createElement('style');st.id='gab-css';st.textContent=css;document.head.appendChild(st);
var g=document.createElement('div');g.id='gab';g.setAttribute('role','region');g.setAttribute('aria-label','Avisos da loja');
var tr=document.createElement('div');tr.className='gab-tr';g.appendChild(tr);
var set=links.map(function(l){strip(l);var s=document.createElement('div');s.className='gab-s';s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[pick(l.textContent)]+'</svg>';s.appendChild(l);return s});
/* repete o conjunto até cobrir a tela, depois duplica para o loop sem emenda */
bar.classList.add('gab-on');bar.appendChild(g);
set.forEach(function(s){tr.appendChild(s)});
var w1=tr.scrollWidth||1,reps=Math.max(1,Math.ceil((window.innerWidth+40)/w1));
for(var r=1;r<reps;r++)set.forEach(function(s){var c=s.cloneNode(true);c.setAttribute('aria-hidden','true');tr.appendChild(c)});
[].slice.call(tr.children).forEach(function(s){var c=s.cloneNode(true);c.setAttribute('aria-hidden','true');tr.appendChild(c)});
var half=tr.scrollWidth/2;tr.style.animationDuration=Math.max(20,half/42)+'s';
var ok=document.createElement('span');ok.id='gab-ok';ok.textContent='Cupom copiado ✓';document.body.appendChild(ok);
g.addEventListener('click',function(e){var c=e.target.closest('.gpc-copy');if(!c)return;var code=(c.querySelector('b')||c).textContent.trim();try{navigator.clipboard&&navigator.clipboard.writeText(code)}catch(_){}ok.classList.add('sh');clearTimeout(ok._t);ok._t=setTimeout(function(){ok.classList.remove('sh')},1800)});
})();
