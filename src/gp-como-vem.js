(function(){
var d=document,w=window;
function src(cb){var u=localStorage.getItem('gpx_video_decant_url');if(u)return cb(u);
  try{var rq=indexedDB.open('gpx',1);rq.onupgradeneeded=function(){rq.result.createObjectStore('files')};rq.onsuccess=function(){var db=rq.result;try{var g=db.transaction('files').objectStore('files').get('decant');g.onsuccess=function(){cb(g.result?URL.createObjectURL(g.result):null)};g.onerror=function(){cb(null)}}catch(e){cb(null)}};rq.onerror=function(){cb(null)}}catch(e){cb(null)}}
function build(){
  if(d.querySelector('.gcv'))return;
  var sm=[].slice.call(d.querySelectorAll('.gp-ficha summary')).filter(function(s){return /como vem/i.test(s.textContent)})[0];if(!sm)return;var det=sm.closest('details');if(!det)return;
  src(function(url){if(!url||d.querySelector('.gcv'))return;
  if(!d.getElementById('gcv-css')){var s=d.createElement('style');s.id='gcv-css';s.textContent=[
  '.gcv{display:grid;grid-template-columns:300px minmax(0,1fr);gap:52px;align-items:center;margin:26px 0 8px;padding:30px;border:1px solid #F1E6DC;border-radius:20px;background:#fff}',
  '.gcv-m{position:relative;width:300px;aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#F4EDE6;box-shadow:0 24px 50px -24px rgba(58,51,45,.35)}',
  '.gcv-m video{display:block;width:100%;height:100%;object-fit:cover}',
  '.gcv-snd{all:unset;cursor:pointer;position:absolute;right:12px;bottom:12px;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.88);display:flex;align-items:center;justify-content:center;color:#3A332D;box-shadow:0 4px 14px rgba(0,0,0,.12);transition:transform .2s}',
  '.gcv-snd:hover{transform:scale(1.06)}','.gcv-snd svg{width:17px;height:17px}',
  '.gcv-k{display:block;font:600 11px Montserrat,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8D4A35;margin:0 0 10px}',
  '.gcv h3{font:500 32px/1.15 "Playfair Display",Georgia,serif;color:#3A332D;margin:0 0 14px}',
  '.gcv h3 em{font-style:italic;color:#8D4A35}',
  '.gcv-t p{font:400 14px/1.65 Montserrat,Arial,sans-serif;color:#5B524B;margin:0 0 10px}',
  '.gcv-s{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:8px}',
  '.gcv-s li{position:relative;display:flex;align-items:center;gap:16px;padding:13px 16px;border-radius:12px;cursor:pointer;opacity:.5;transition:opacity .35s,background .35s;overflow:hidden}',
  '.gcv-s li:hover{opacity:.8}',
  '.gcv-s li.on{opacity:1;background:#FBF7F3}',
  '.gcv-s b{flex:0 0 auto;font:italic 500 18px "Playfair Display",Georgia,serif;color:#8D4A35;width:26px}',
  '.gcv-s strong{display:block;font:600 13.5px Montserrat,Arial,sans-serif;color:#3A332D}',
  '.gcv-s li i{position:absolute;left:16px;right:16px;bottom:0;height:2px;background:#EEE0D4;border-radius:2px;opacity:0;transition:opacity .3s}',
  '.gcv-s li.on i{opacity:1}',
  '.gcv-s li i:after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);background:#8D4A35;border-radius:2px}',
  '@media(max-width:767px){.gcv{grid-template-columns:1fr;gap:24px;padding:18px}.gcv-m{width:100%;max-width:320px;margin:0 auto}.gcv h3{font-size:26px}}'
  ].join('');d.head.appendChild(s)}
  var S=[[0,6.3,'Retirado do frasco original'],[6.3,9.2,'Envasado no seu frasco'],[9.2,11.3,'Lacrado na prensa'],[11.3,99,'Etiquetado com nome, marca e volume']];
  var sec=d.createElement('section');sec.className='gcv';
  var MUTE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',SND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  sec.innerHTML='<div class="gcv-m"><video muted loop playsinline preload="metadata"></video><button type="button" class="gcv-snd" aria-label="Ativar som">'+MUTE+'</button></div><div class="gcv-t"><span class="gcv-k">Do frasco original até você</span><h3>Como vem o seu <em>decant</em></h3><div class="gcv-p"></div><ol class="gcv-s"></ol></div>';
  var pp=sec.querySelector('.gcv-p');[].slice.call(det.querySelectorAll('p')).forEach(function(p){pp.appendChild(p.cloneNode(true))});
  var ol=sec.querySelector('.gcv-s');S.forEach(function(x,i){var li=d.createElement('li');li.innerHTML='<b>0'+(i+1)+'</b><strong></strong><i></i>';li.querySelector('strong').textContent=x[2];ol.appendChild(li)});
  var v=sec.querySelector('video');v.src=url;
  det.parentNode.insertBefore(sec,det);det.style.display='none';
  var lis=[].slice.call(ol.children);
  lis.forEach(function(li,i){li.addEventListener('click',function(){v.currentTime=S[i][0]+.05;v.play()})});
  var b=sec.querySelector('.gcv-snd');b.addEventListener('click',function(){v.muted=!v.muted;b.innerHTML=v.muted?MUTE:SND;b.setAttribute('aria-label',v.muted?'Ativar som':'Desativar som');if(v.paused)v.play()});
  function loop(){var t=v.currentTime||0,D=v.duration||22.5;lis.forEach(function(li,i){var a=S[i][0],z=Math.min(S[i][1],D),on=t>=a&&t<z;li.classList.toggle('on',on);if(on)li.querySelector('i').style.setProperty('--p',Math.min(100,(t-a)/(z-a)*100).toFixed(1)+'%')});if(!v.paused)requestAnimationFrame(loop)}
  v.addEventListener('play',function(){requestAnimationFrame(loop)});v.addEventListener('seeked',function(){requestAnimationFrame(loop)});
  if('IntersectionObserver' in w){new IntersectionObserver(function(e){if(e[0].isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()},{threshold:.35}).observe(sec)}else v.play();
  });
}
build();var n=0,t=setInterval(function(){n++;build();if(n>8||d.querySelector('.gcv'))clearInterval(t)},700);
})();
