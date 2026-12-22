/* Fondo que cambia de luz según la sección y sigue al puntero.
   Viene del mockup definitivo. */
/* Fondo que acompaña la navegación: cambia de luz según la sección y sigue al puntero. */
(function(){
var H=document.documentElement,doc=document;
var bg=doc.createElement("div");bg.id="fx-bg";bg.setAttribute("aria-hidden","true");
bg.innerHTML='<div class="bg-orb o1"></div><div class="bg-orb o2"></div><div class="bg-grid"></div><div class="bg-spot"></div>';
doc.body.insertBefore(bg,doc.body.firstChild);
var o1=bg.querySelector(".o1"),o2=bg.querySelector(".o2"),grid=bg.querySelector(".bg-grid"),spot=bg.querySelector(".bg-spot");
var C={blue:"37,99,255",sky:"14,165,233",indigo:"99,102,241",green:"37,211,102",amber:"251,191,36",light:"96,165,250"};
/* [x1,y1,color1,alpha1, x2,y2,color2,alpha2] en vw/vh, en el orden de las secciones */
var P={
 inicio:[15,12,"blue",.34,85,70,"light",.14], confianza:[25,30,"blue",.26,85,80,"light",.12],
 servicios:[80,25,"blue",.24,10,80,"indigo",.18], precios:[50,12,"blue",.28,92,88,"amber",.07],
 mantenimiento:[10,40,"blue",.24,88,82,"green",.10], sistemas:[86,28,"sky",.20,14,86,"blue",.18],
 comparativa:[50,55,"indigo",.20,92,10,"blue",.14], proyectos:[18,20,"indigo",.24,82,82,"sky",.15],
 proceso:[76,20,"blue",.24,18,86,"sky",.13], testimonios:[30,30,"indigo",.20,86,76,"blue",.13],
 perfil:[82,40,"blue",.22,10,12,"light",.11], preguntas:[50,84,"blue",.18,10,20,"indigo",.12],
 contacto:[22,62,"green",.2,85,28,"blue",.22]
};
var ORDER=["inicio","confianza","servicios","precios","mantenimiento","sistemas","comparativa","proyectos","proceso","testimonios","perfil","preguntas","contacto"];
var secs=[].slice.call(doc.querySelectorAll(".site > main > section"));
function apply(k){var p=P[k];if(!p)return;
 o1.style.transform="translate("+p[0]+"vw,"+p[1]+"vh)";o1.style.color="rgba("+C[p[2]]+","+p[3]+")";
 o2.style.transform="translate("+p[4]+"vw,"+p[5]+"vh)";o2.style.color="rgba("+C[p[6]]+","+p[7]+")";
 bg.dataset.sec=k;}
apply("inicio");
if("IntersectionObserver" in window){
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)apply(e.target.dataset.bg);});},{rootMargin:"-45% 0px -50% 0px"});
 secs.forEach(function(s,i){s.dataset.bg=ORDER[i]||"inicio";spy.observe(s);});
}
/* Puntero: luz suave y retícula que aparece alrededor (solo con mouse) */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 var tx=-999,ty=-999,x=-999,y=-999,raf=0,idle;
 function loop(){x+=(tx-x)*.14;y+=(ty-y)*.14;
  spot.style.transform="translate3d("+x+"px,"+y+"px,0)";grid.style.setProperty("--mx",x+"px");grid.style.setProperty("--my",y+"px");
  raf=(Math.abs(tx-x)+Math.abs(ty-y)>.4)?requestAnimationFrame(loop):0;}
 addEventListener("pointermove",function(e){if(H.classList.contains("fx-off"))return;tx=e.clientX;ty=e.clientY;
  if(x<-900){x=tx;y=ty;}bg.classList.add("has-pointer");if(!raf)raf=requestAnimationFrame(loop);
  clearTimeout(idle);idle=setTimeout(function(){bg.classList.remove("has-pointer");},2500);},{passive:true});
 doc.addEventListener("pointerleave",function(){bg.classList.remove("has-pointer");});
}
})();
