/* Foto 3D de Sobre mí: se inclina hacia el puntero.
   Viene del mockup definitivo. */
/* Foto 3D: se inclina hacia el puntero cuando se acerca y la luz azul sigue su posición. */
(function(){
var H=document.documentElement,fig=document.querySelector(".portrait");if(!fig)return;
var card=fig.querySelector(".pt-card");
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
var tx=.5,ty=.35,tk=0,x=.5,y=.35,k=0,raf=0;
function off(){return H.classList.contains("fx-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;}
addEventListener("pointermove",function(e){
 var r=card.getBoundingClientRect();
 var dx=Math.max(r.left-e.clientX,0,e.clientX-r.right),dy=Math.max(r.top-e.clientY,0,e.clientY-r.bottom);
 var dist=Math.hypot(dx,dy);
 if(dist>320||off()){tk=0;tx=.5;ty=.35;}
 else{tk=Math.max(0,1-dist/260);tx=Math.min(1.4,Math.max(-.4,(e.clientX-r.left)/r.width));ty=Math.min(1.4,Math.max(-.4,(e.clientY-r.top)/r.height));}
 if(!raf)raf=requestAnimationFrame(loop);
},{passive:true});
function loop(){
 x+=(tx-x)*.12;y+=(ty-y)*.12;k+=(tk-k)*.1;
 var s=fig.style,cx=Math.min(1,Math.max(0,x)),cy=Math.min(1,Math.max(0,y));
 s.setProperty("--px",cx.toFixed(4));s.setProperty("--py",cy.toFixed(4));s.setProperty("--k",k.toFixed(4));
 /* luz sobre la persona: el punto relativo a su caja (centrada y un 13% más alta que la tarjeta) */
 s.setProperty("--sx",((cx-.5)*1.4+.5).toFixed(4));s.setProperty("--sy",((cy*1+.13)/1.13).toFixed(4));
 card.style.setProperty("--ry",((x-.5)*16*k).toFixed(3)+"deg");card.style.setProperty("--rx",(-(y-.5)*12*k).toFixed(3)+"deg");
 raf=(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(tk-k)>.002)?requestAnimationFrame(loop):0;
}
})();

(function(){
var c=document.querySelector(".pt-card");if(!c)return;
document.querySelector(".portrait").addEventListener("click",function(){
 c.classList.remove("is-pop");void c.offsetWidth;c.classList.add("is-pop");
 clearTimeout(c._p);c._p=setTimeout(function(){c.classList.remove("is-pop");},950);
});
})();
