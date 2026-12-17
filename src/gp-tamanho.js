(function(){
if(window.__gpTam)return;window.__gpTam=1;
var d=document,ML=window.GPX_STAR_ML||10;
var st=d.createElement('style');st.id='gpx-tam-css';
st.textContent=[
'.gp-decant-grid{padding-top:10px!important;overflow:visible!important}',
'.gp-decant-card.gpx-has-star{position:relative!important;overflow:visible!important}',
'.gpx-star{position:absolute;top:-10px;left:50%;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;background:#8D4A35;color:#fff;font:600 8.5px/1 Montserrat,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:5px 9px 5px 8px;border-radius:20px;box-shadow:0 0 0 3px #fff;pointer-events:none}',
'.gpx-star i{font-style:normal;color:#E9C98B;font-size:10px;line-height:1;display:inline-block;animation:gpxTw 2.8s ease-in-out infinite}',
'@keyframes gpxTw{0%,70%,100%{transform:scale(1) rotate(0)}80%{transform:scale(1.35) rotate(18deg)}90%{transform:scale(.95) rotate(-6deg)}}',
'@media(max-width:575px){.gpx-star{font-size:7.5px;letter-spacing:.08em;padding:4px 7px}}'
].join('');
d.head.appendChild(st);
function run(){
 d.querySelectorAll('.gp-decant-grid').forEach(function(g){
  if(g.querySelector('.gpx-star'))return;
  var cards=g.querySelectorAll('.gp-decant-card');if(cards.length<2)return;
  [].some.call(cards,function(c){
   var m=(c.textContent||'').match(/(\d+)\s*ml/i);
   if(m&&+m[1]===ML){c.classList.add('gpx-has-star');var s=d.createElement('span');s.className='gpx-star';s.innerHTML='<i>★</i>Mais comprado';c.appendChild(s);return true}
  });
 });
}
run();var n=0,iv=setInterval(function(){n++;run();if(n>=12)clearInterval(iv)},600);
d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.gp-decant-card,.js-variant-button'))setTimeout(run,150)},true);
})();
