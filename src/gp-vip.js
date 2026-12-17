/* gp-vip3 — faixa terracota no topo do rodapé: raspadinha do Grupo VIP + etiqueta de envio (rastreio) */
(function(){
if(document.getElementById('gpv'))return;
var gpf=document.querySelector('.gpf');var inn=gpf&&gpf.querySelector('.gpf-in');if(!inn)return;
var VB='0 0 525 758',PD='M242.0 752.9C205.3 750.4 172.0 742.4 142.5 729.0C73.1 697.3 26.7 637.1 10.4 557.7C-2.6 494.0 5.3 423.9 31.4 370.5C46.8 339.1 69.7 310.5 95.0 290.8C149.4 248.7 220.8 230.7 300.0 239.1C309.9 240.1 313.2 240.1 323.5 238.7C339.2 236.5 345.9 234.7 354.6 230.5C363.1 226.3 369.4 220.0 371.0 213.8C372.5 208.5 371.7 200.9 369.2 196.7C362.9 185.9 340.5 182.3 298.5 185.4C221.1 191.1 190.9 189.1 167.0 176.9C138.4 162.4 127.0 134.6 132.5 92.8C136.8 59.8 153.0 35.4 180.3 20.6C216.8 0.9 281.9 -1.8 317.6 14.9C346.9 28.7 362.6 51.0 366.0 83.6C368.2 104.8 364.1 124.7 354.7 138.8C352.0 142.8 349.9 146.2 350.1 146.3C350.3 146.4 353.6 148.1 357.5 150.0C376.6 159.5 387.8 180.4 386.8 205.0C386.5 213.2 386.0 215.5 383.2 221.5C378.9 230.6 372.4 236.7 360.8 242.5C355.8 245.0 351.2 247.0 350.4 247.0C346.6 247.0 350.0 248.8 359.9 252.2C410.1 269.3 454.2 304.1 481.7 348.3C488.3 359.1 499.4 381.9 503.8 394.0C510.8 413.2 516.7 439.1 519.1 461.0C520.7 475.8 520.7 514.2 519.1 529.0C514.5 572.6 500.4 613.7 479.0 645.9C469.0 661.0 463.1 668.2 450.7 680.9C407.8 724.6 352.1 748.2 281.0 753.0C264.9 754.1 258.8 754.1 242.0 752.9ZM298.4 737.4C301.5 736.7 301.1 737.4 320.7 695.0C343.0 646.7 355.1 611.2 358.9 583.0C360.8 569.1 361.3 550.9 360.0 544.1C357.9 532.4 351.0 523.0 341.2 518.0C331.7 513.3 323.2 512.0 301.6 512.0C280.2 512.0 278.0 512.3 241.0 518.8C206.0 525.0 194.3 526.3 175.7 525.8C155.7 525.2 148.9 523.4 141.2 516.5C134.2 510.2 132.6 505.8 133.2 493.3C133.7 480.9 136.0 475.9 153.0 449.0C168.4 424.6 177.6 406.8 182.3 392.0C190.3 367.0 190.0 349.6 181.5 323.0C176.4 307.1 175.6 295.6 179.2 287.8C180.7 284.6 184.2 279.8 187.6 276.4C197.3 266.7 206.9 262.0 229.5 255.9L240.5 252.9L232.5 253.5C228.1 253.8 218.0 255.4 210.0 257.0C120.0 275.2 69.0 337.2 55.3 444.8C52.7 464.6 52.7 527.5 55.3 547.5C61.4 595.9 73.8 631.6 95.4 663.5C103.4 675.4 124.6 696.6 136.5 704.6C163.3 722.7 190.8 732.6 228.0 737.5C238.9 739.0 292.4 738.9 298.4 737.4ZM337.1 729.1C368.0 719.6 388.8 707.2 410.6 685.5C425.2 670.9 434.8 657.6 444.3 638.5C458.0 611.1 466.8 577.4 470.5 538.5C472.5 517.1 472.5 474.3 470.4 452.9C461.7 360.9 423.6 298.6 358.7 269.8C330.3 257.3 292.9 250.2 269.6 252.9C248.4 255.4 223.5 262.1 210.6 268.8C202.4 273.1 193.9 280.6 190.3 286.8C188.2 290.3 187.6 293.0 187.2 298.9C186.8 305.7 187.2 307.5 190.4 316.0C197.8 336.0 199.2 342.3 199.7 358.5C200.3 376.2 198.9 386.1 193.5 402.6C189.9 413.6 180.7 433.7 173.3 446.5C171.1 450.4 166.4 458.4 163.0 464.5C152.9 482.1 149.8 488.9 149.3 495.2C148.8 500.5 148.9 501.1 151.7 503.8C158.8 510.9 178.0 510.3 220.5 501.4C254.8 494.3 272.9 491.1 288.5 489.5C326.4 485.4 351.0 490.9 366.9 506.9C374.9 514.9 379.3 522.9 382.7 535.7C384.9 544.1 385.3 547.6 385.3 560.5C385.5 598.6 371.4 642.4 336.9 711.3C331.5 722.2 327.0 731.3 327.0 731.6C327.0 732.2 327.1 732.2 337.1 729.1ZM338.3 138.0C347.8 126.9 352.3 112.7 352.2 94.0C352.2 54.8 330.8 29.8 289.8 20.8C275.3 17.6 242.2 17.6 225.0 20.8C190.6 27.1 167.8 40.8 155.7 62.7C150.8 71.4 148.5 78.4 147.0 88.9C144.7 104.5 147.6 116.4 155.7 124.1C161.9 130.0 163.9 131.2 173.0 134.3C186.1 138.7 196.1 139.5 232.0 139.0C284.2 138.2 315.4 138.7 324.5 140.3C328.9 141.1 333.0 141.8 333.7 141.9C334.3 141.9 336.4 140.2 338.3 138.0Z';
var WA='5511923521264';
var VIP=window.GPX_VIP_URL||('https://wa.me/'+WA+'?text='+encodeURIComponent('Oi, Gabi! Raspei o convite e quero entrar no Grupo VIP ✨'));
var mp=[].filter.call(gpf.querySelectorAll('a'),function(a){return /meus pedidos/i.test(a.textContent)})[0];
var PED=mp?mp.getAttribute('href'):'/account/';
var BOT='<svg viewBox="'+VB+'" aria-hidden="true"><path fill-rule="evenodd" d="'+PD+'"/></svg>';
var WAI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>';
var ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
var Q='#gpv ';
var css=''
+Q+'{position:relative;max-width:1240px;margin:0 auto 54px;padding:30px;border-radius:26px;background:linear-gradient(180deg,#F5EBE3 0,#F0E3D9 100%);border:1px solid #EADBCF;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;font-family:Montserrat,sans-serif;color:#3A332D;text-align:left;overflow:hidden}'
+Q+'*{box-sizing:border-box}'
+'#gpv:before{content:"";position:absolute;right:-60px;top:-90px;width:300px;height:300px;border-radius:50%;border:1px solid rgba(141,74,53,.08);pointer-events:none}'
+Q+'.gpv-col{position:relative;z-index:1;display:flex;flex-direction:column;min-width:0}'+Q+'.gpv-cd{flex:1;display:flex;filter:drop-shadow(0 8px 16px rgba(110,56,38,.08))}'+Q+'.gpv-cd>div{flex:1}'
+Q+'.gpv-eb{display:flex;align-items:center;gap:8px;font-size:10.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:#8D4A35;margin:0 0 12px}'
+Q+'.gpv-eb:after{content:"";flex:1;height:1px;background:rgba(141,74,53,.18)}'
/* raspadinha */
+Q+'.gpv-tk{position:relative;flex:1;min-height:218px;border-radius:18px;background:#fff;overflow:hidden;-webkit-mask:radial-gradient(circle 11px at 0 50%,transparent 10.5px,#000 11px) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 50%,transparent 10.5px,#000 11px) right/51% 100% no-repeat;mask:radial-gradient(circle 11px at 0 50%,transparent 10.5px,#000 11px) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 50%,transparent 10.5px,#000 11px) right/51% 100% no-repeat;}'
+Q+'.gpv-rv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px 30px}'
+Q+'.gpv-rv small{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#B8893B}'
+Q+'.gpv-rv strong{display:block;font:italic 400 32px/1.1 "Playfair Display",Georgia,serif;color:#8D4A35;margin:6px 0 6px}'
+Q+'.gpv-rv p{font-size:12.5px;line-height:1.5;color:#6B5E54;margin:0 0 14px;max-width:300px}'
+Q+'.gpv-cta{display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 24px;border-radius:40px;background:#8D4A35;color:#fff!important;font:600 11px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important;transition:background .25s,transform .2s}'
+Q+'.gpv-cta:hover{background:#6E3826}'
+Q+'.gpv-cta svg{width:17px;height:17px;fill:#fff}'
+Q+'.gpv-cv{position:absolute;inset:0;width:100%;height:100%;z-index:2;cursor:grab;touch-action:pan-y;transition:opacity .7s ease}'
+Q+'.gpv-cv.gone{opacity:0;pointer-events:none}'
+Q+'.gpv-hand{position:absolute;z-index:4;left:50%;bottom:30px;width:26px;height:26px;margin-left:-13px;pointer-events:none;animation:gpvH 2.4s ease-in-out infinite;transition:opacity .3s}'
+Q+'.gpv-hand svg{width:26px;height:26px;fill:#fff;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}'
+'@keyframes gpvH{0%,100%{transform:translateX(-60px) rotate(-8deg)}50%{transform:translateX(60px) rotate(8deg)}}'
+Q+'.gpv-tk.on .gpv-hand{opacity:0}'
+Q+'.gpv-sp{position:absolute;z-index:5;color:#D9B36A;font-size:14px;opacity:0;pointer-events:none}'
+Q+'.gpv-tk.done .gpv-sp{animation:gpvS 1.2s ease-out forwards}'
+'@keyframes gpvS{0%{opacity:0;transform:scale(.3)}30%{opacity:1}100%{opacity:0;transform:translateY(-22px) scale(1.2)}}'
/* rastreio */
+Q+'.gpv-lb{position:relative;flex:1;min-height:218px;border-radius:18px;background:#fff;-webkit-mask:radial-gradient(circle 11px at 0 50%,transparent 10.5px,#000 11px) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 50%,transparent 10.5px,#000 11px) right/51% 100% no-repeat;mask:radial-gradient(circle 11px at 0 50%,transparent 10.5px,#000 11px) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% 50%,transparent 10.5px,#000 11px) right/51% 100% no-repeat;padding:24px 30px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}'
+Q+'.gpv-ic{width:38px;height:38px;border-radius:50%;background:#F6EDE6;display:flex;align-items:center;justify-content:center;margin-bottom:8px}'
+Q+'.gpv-ic svg{width:19px;height:19px;fill:none;stroke:#8D4A35;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}'
+Q+'.gpv-ic.hop svg{animation:gpvJ .9s cubic-bezier(.3,1.5,.5,1)}'
+'@keyframes gpvJ{0%{transform:none}30%{transform:translate(4px,-7px) rotate(8deg)}60%{transform:translate(10px,0)}61%{transform:translate(-10px,0);opacity:0}100%{transform:none;opacity:1}}'
+Q+'.gpv-lb small{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#B8893B}'
+Q+'.gpv-lb strong{display:block;font:italic 400 28px/1.15 "Playfair Display",Georgia,serif;color:#8D4A35;margin:5px 0 16px}'
+Q+'.gpv-f{width:100%;max-width:420px;display:flex;gap:6px;padding:5px;border:1px solid #E7D8CC;border-radius:40px;background:#FBF7F3;transition:border-color .25s}'
+Q+'.gpv-f:focus-within{border-color:#C9A08C}'
+Q+'input.gpv-in{flex:1 1 auto;min-width:0;height:40px;padding:0 6px 0 16px;border:0!important;background:transparent!important;box-shadow:none!important;outline:0;font:400 13.5px Montserrat,sans-serif;color:#3A332D;letter-spacing:.04em;margin:0;border-radius:0}'
+Q+'input.gpv-in::placeholder{color:#A99A8E;letter-spacing:0}'
+Q+'.gpv-tag{align-self:center;font-size:10px;font-weight:600;color:#8D4A35;white-space:nowrap;opacity:0;transition:opacity .25s;padding-right:4px}'
+Q+'.gpv-tag.sh{opacity:1}'
+Q+'.gpv-go{flex:0 0 auto;height:40px;padding:0 22px;border-radius:40px;border:0;background:#8D4A35;color:#fff;font:600 11px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:background .25s}'
+Q+'.gpv-go:hover{background:#6E3826}'
+Q+'.gpv-msg{font-size:11.5px;color:#8D4A35;margin:8px 0 0;min-height:16px}'
+Q+'.gpv-msg.err{color:#B4473F}'
+Q+'.gpv-mini{font-size:11px;margin:2px 0 0;display:flex;gap:14px;flex-wrap:wrap;justify-content:center}'
+Q+'.gpv-mini a{color:#8D4A35!important;text-decoration:none!important;border-bottom:1px solid rgba(141,74,53,.3)}'
+'@media(max-width:991px){'+Q+'{grid-template-columns:1fr;gap:22px}}'
+'@media(max-width:600px){'
+'#gpv{margin:-4px 0 30px;padding:0;background:none;border:0;border-radius:0;gap:12px}'
+'#gpv:before{display:none}'
+Q+'.gpv-eb{display:none}'
+Q+'.gpv-tk{min-height:178px;border-radius:16px}'
+Q+'.gpv-rv{padding:16px 24px}'
+Q+'.gpv-rv strong{font-size:25px;margin:4px 0}'
+Q+'.gpv-rv p{font-size:12px;margin-bottom:12px}'
+Q+'.gpv-cta{height:40px;padding:0 20px}'
+Q+'.gpv-hand{bottom:18px}'
+Q+'.gpv-lb{min-height:0;padding:18px 18px 14px;border-radius:16px}'
+Q+'.gpv-ic{display:none}'
+Q+'.gpv-lb small{font-size:9.5px}'
+Q+'.gpv-lb strong{font-size:22px;margin:4px 0 12px}'
+Q+'.gpv-go{padding:0 16px}'
+Q+'input.gpv-in{padding-left:12px;font-size:13px}'
+Q+'.gpv-msg{min-height:0;margin:6px 0 0}'
+Q+'.gpv-mini{margin-top:6px}'
+'}';
var st=document.createElement('style');st.id='gpv-css';st.textContent=css;document.head.appendChild(st);
var HAND='<svg viewBox="0 0 24 24"><path d="M9 11.2V4.8a1.6 1.6 0 0 1 3.2 0v5.4l.4-.1V8.6a1.6 1.6 0 0 1 3.2 0v1.9l.4-.1v-.8a1.6 1.6 0 0 1 3.2 0V15a7 7 0 0 1-7 7h-.6a6.4 6.4 0 0 1-5-2.4l-3-3.9a1.6 1.6 0 0 1 2.5-2z"/></svg>';
var box=document.createElement('div');box.id='gpv';
box.innerHTML=''
+'<div class="gpv-col"><span class="gpv-eb">Grupo VIP</span>'
 +'<div class="gpv-cd"><div class="gpv-tk"><div class="gpv-rv"><small>Convite liberado ✦</small><strong>Você é VIP da Gabi</strong><p>Reposições, lançamentos e ofertas chegam primeiro no grupo do WhatsApp.</p><a class="gpv-cta" href="'+VIP+'" target="_blank" rel="noopener">'+WAI+'Entrar no grupo</a></div>'
 +'<canvas class="gpv-cv" aria-label="Raspe para revelar o convite"></canvas><span class="gpv-hand">'+HAND+'</span>'
 +'<span class="gpv-sp" style="left:12%;top:18%">✦</span><span class="gpv-sp" style="right:14%;top:24%;animation-delay:.15s">✦</span><span class="gpv-sp" style="left:20%;bottom:16%;animation-delay:.3s;font-size:10px">✦</span><span class="gpv-sp" style="right:22%;bottom:20%;animation-delay:.45s;font-size:11px">✦</span>'
 +'</div></div></div>'
+'<div class="gpv-col"><span class="gpv-eb">Rastreio</span>'
 +'<div class="gpv-cd"><div class="gpv-lb"><span class="gpv-ic"><svg viewBox="0 0 24 24"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9M7.8 5.2l8.5 4.6"/></svg></span>'
 +'<small>Acompanhe sua entrega</small><strong>Onde está o meu perfume?</strong>'
 +'<form class="gpv-f" novalidate><input class="gpv-in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30" placeholder="Código de rastreio" aria-label="Código de rastreio"><span class="gpv-tag"></span><button class="gpv-go" type="submit">Rastrear</button></form>'
 +'<p class="gpv-msg"></p>'
 +'<p class="gpv-mini"><a href="'+PED+'">Meus pedidos</a><a href="/rastreio/">Como rastrear</a><a href="https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Quero ajuda com o rastreio do meu pedido.')+'" target="_blank" rel="noopener">Falar com a Gabi</a></p>'
+'</div></div></div>';
gpf.insertBefore(box,inn);
/* ---- raspadinha ---- */
var tk=box.querySelector('.gpv-tk'),cv=tk.querySelector('.gpv-cv'),cx=cv.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2),W=0,H=0,done=false,down=false,last=null,moves=0;
var botImg=new Image();botImg.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+VB+'"><path fill="#8D4A35" fill-opacity=".16" fill-rule="evenodd" d="'+PD+'"/></svg>');
function paint(){if(done)return;var r=tk.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.globalCompositeOperation='source-over';
 var g=cx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#E9CF9A');g.addColorStop(.35,'#D2AC66');g.addColorStop(.55,'#F1DDB0');g.addColorStop(.8,'#C99E55');g.addColorStop(1,'#DDBB7A');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 /* frasquinhos de fundo */
 if(botImg.complete){for(var y=-10;y<H;y+=46){for(var x=((y/46)%2?14:-8);x<W;x+=46){try{cx.drawImage(botImg,x,y,20,29)}catch(e){}}}}
 cx.fillStyle='#8D4A35';cx.textAlign='center';cx.textBaseline='middle';
 cx.font='600 11px Montserrat, sans-serif';try{cx.letterSpacing='4px'}catch(e){}
 cx.fillText('GRUPO VIP DA GABI',W/2,H/2-34);
 cx.font='italic 400 30px "Playfair Display", Georgia, serif';try{cx.letterSpacing='0px'}catch(e){}
 cx.fillText('Raspe aqui',W/2,H/2);
 cx.font='500 12px Montserrat, sans-serif';cx.fillStyle='#6E3826';
 cx.fillText('e libere o seu convite ✦',W/2,H/2+30);}
botImg.onload=paint;
function pos(e){var r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
function scr(a,b){cx.globalCompositeOperation='destination-out';cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=38;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();cx.beginPath();cx.arc(b.x,b.y,19,0,7);cx.fill()}
function pct(){var d=cx.getImageData(0,0,cv.width,cv.height).data,t=0,c=0,s=4*24;for(var i=3;i<d.length;i+=s){t++;if(d[i]<30)c++}return c/t}
function finish(){if(done)return;done=true;cv.classList.add('gone');tk.classList.add('done');setTimeout(function(){cv.style.display='none'},750)}
cv.addEventListener('pointerdown',function(e){down=true;tk.classList.add('on');last=pos(e);scr(last,last);try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',function(e){if(!down)return;var p=pos(e);scr(last,p);last=p;if(++moves%8===0&&pct()>.42)finish()});
function up(){if(!down)return;down=false;if(pct()>.42)finish()}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up);
paint();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(!tk.classList.contains('on'))paint()});
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(!tk.classList.contains('on'))paint()},200)});
/* ---- etiqueta / rastreio ---- */
var lb=box.querySelector('.gpv-lb'),f=lb.querySelector('.gpv-f'),ci=f.querySelector('.gpv-in'),tag=f.querySelector('.gpv-tag'),msg=lb.querySelector('.gpv-msg'),ic=lb.querySelector('.gpv-ic');
function clean(v){return (v||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase()}
function kind(c){if(/^[A-Z]{2}\d{9}[A-Z]{2}$/.test(c))return 'Correios ✓';if(/^\d{14}$/.test(c))return 'Jadlog ✓';if(c.length>=10)return '✓';return ''}
ci.addEventListener('input',function(){var k=kind(clean(ci.value));tag.textContent=k;tag.classList.toggle('sh',!!k);msg.textContent='';msg.className='gpv-msg'});
f.addEventListener('submit',function(e){e.preventDefault();var c=clean(ci.value);
 if(c.length<6){msg.className='gpv-msg err';msg.textContent='Digite o código que você recebeu quando o pedido foi postado.';ci.focus();return}
 window.open('https://www.melhorrastreio.com.br/rastreio/'+encodeURIComponent(c),'_blank','noopener');
 ic.classList.remove('hop');void ic.offsetWidth;ic.classList.add('hop');
 msg.className='gpv-msg';msg.textContent='Abrimos o rastreio em outra aba ✦';
});
})();
