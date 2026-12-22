/* Visor del inicio: mazo de proyectos con pestañas.
   Viene del mockup definitivo. */
(function(){
var proof=document.querySelector("[data-proof]");if(!proof)return;
var tabs=[].slice.call(proof.querySelectorAll('[role="tab"]'));
var cards=[].slice.call(proof.querySelectorAll(".proof-card"));
var stack=proof.querySelector('[role="tabpanel"]');
var info=proof.querySelector(".proof-info");
var DATA=[
 {tag:"Cliente real · Tienda online",pending:false,desc:"Tienda de ropa importada para bebés y niños: catálogo con talles y stock, y pedido directo por WhatsApp.",link:"Ver la tienda →",href:"https://lunita-store.netlify.app/",ext:true},
 {tag:"En uso en Grupo Underdog",pending:false,desc:"Bares y restaurantes: pedido por QR, comandas que se imprimen solas, cobro con vuelto y caja del turno.",link:"Ver presentación ▶",play:"celler"},
 {tag:"Producto propio · en producción en Wicomm",pending:false,desc:"Revisión del Libro de Compras IVA para estudios contables: une cada fila con la foto de su factura.",link:"Ver presentación ▶",play:"valida"},
 {tag:"En producción · Wicomm SA",pending:false,desc:"Debida diligencia contra listas de sanciones, personas expuestas y prensa, con auditoría que nadie puede borrar.",link:"Ver presentación ▶",play:"lexdata"}];
var INTERVAL=5000,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var current=0,timer=null,autoplay=!reduce,hovering=false,visible=true;
proof.style.setProperty("--proof-interval",INTERVAL+"ms");
function posOf(c,top){return (c-top+cards.length)%cards.length;}
function setInfo(i){
 var d=DATA[i],tag=info.querySelector('[data-info="tag"]'),desc=info.querySelector('[data-info="desc"]'),a=info.querySelector('[data-info="link"]');
 var T=function(x){return window.__tr?window.__tr(x):x;};var apply=function(){tag.textContent=T(d.tag);tag.classList.toggle("is-pending",d.pending);desc.textContent=T(d.desc);a.textContent=T(d.link);a.href=d.href||"#proyectos";if(d.play){a.setAttribute("data-play",d.play);}else{a.removeAttribute("data-play");}if(d.ext){a.target="_blank";a.rel="noopener";}else{a.removeAttribute("target");a.removeAttribute("rel");}info.classList.remove("is-swapping");};
 if(reduce){apply();return;}
 info.classList.add("is-swapping");setTimeout(apply,220);
}
function select(index,dir){
 var target=(index+cards.length)%cards.length;if(target===current)return;
 cards.forEach(function(card,i){
  var from=posOf(i,current),to=posOf(i,target);
  card.classList.remove("is-to-back","is-to-top");
  if(!reduce){
   if(dir>0&&to>from){void card.offsetWidth;card.classList.add("is-to-back");}
   else if(dir<0&&to<from){void card.offsetWidth;card.classList.add("is-to-top");}
  }
  card.dataset.pos=String(to);
  if(to===0)card.removeAttribute("aria-hidden");else card.setAttribute("aria-hidden","true");
 });
 current=target;
 tabs.forEach(function(t,i){var a=i===current;t.setAttribute("aria-selected",String(a));t.tabIndex=a?0:-1;});
 stack.setAttribute("aria-labelledby",tabs[current].id);
 setInfo(current);
}
cards.forEach(function(c){c.addEventListener("animationend",function(){c.classList.remove("is-to-back","is-to-top");});});
function stop(){clearInterval(timer);timer=null;proof.classList.add("is-paused");}
function start(){
 if(!autoplay||hovering||!visible||document.hidden||timer)return;
 proof.classList.remove("is-paused");proof.classList.add("is-restarting");void proof.offsetWidth;proof.classList.remove("is-restarting");
 timer=setInterval(function(){select(current+1,1);},INTERVAL);
}
function takeControl(){autoplay=false;stop();proof.classList.add("is-manual");}
tabs.forEach(function(t,i){t.addEventListener("click",function(){takeControl();select(i,i<current?-1:1);});});
/* Deslizar en celular; tocar pasa al siguiente */
var sx=null,swiped=false;
stack.addEventListener("pointerdown",function(e){sx=e.clientX;swiped=false;});
stack.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){swiped=true;takeControl();select(current+(dx<0?1:-1),dx<0?1:-1);}});
stack.addEventListener("click",function(){if(swiped){swiped=false;return;}takeControl();select(current+1,1);});
proof.querySelector('[role="tablist"]').addEventListener("keydown",function(e){
 var keys={ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:tabs.length-1};
 if(!(e.key in keys))return;e.preventDefault();takeControl();
 select(keys[e.key],(e.key==="ArrowLeft"||e.key==="Home")?-1:1);tabs[current].focus();
});
/* Inclinación 3D que sigue al mouse */
if(!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 proof.addEventListener("pointermove",function(e){var r=stack.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stack.style.setProperty("--tx",(x*8).toFixed(2)+"deg");stack.style.setProperty("--ty",(-y*8).toFixed(2)+"deg");});
 proof.addEventListener("pointerleave",function(){stack.style.setProperty("--tx","0deg");stack.style.setProperty("--ty","0deg");});
}
proof.addEventListener("mouseenter",function(){hovering=true;stop();});
proof.addEventListener("mouseleave",function(){hovering=false;start();});
proof.addEventListener("focusin",stop);
proof.addEventListener("focusout",function(e){if(!proof.contains(e.relatedTarget))start();});
document.addEventListener("visibilitychange",function(){document.hidden?stop():start();});
new IntersectionObserver(function(en){visible=en[0].isIntersecting;visible?start():stop();}).observe(proof);
/* Entrada: las tarjetas se reparten como cartas */
if(reduce){proof.classList.remove("is-dealing");proof.classList.add("is-manual");}
else{cards.forEach(function(c,i){c.style.transitionDelay=(350+(cards.length-1-i)*120)+"ms";});
 requestAnimationFrame(function(){requestAnimationFrame(function(){proof.classList.remove("is-dealing");setTimeout(function(){cards.forEach(function(c){c.style.transitionDelay="";});},1400);});});}
})();
