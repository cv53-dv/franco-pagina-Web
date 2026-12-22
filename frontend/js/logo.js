/* Logo: entrada, brillo al pasar el mouse y agua en la F al hacer clic.
   Viene del mockup definitivo. */
/* Logo: entrada al cargar, brillo al pasar el mouse y el pie de página que se abre desde el centro. */
(function(){
var b=document.querySelector(".brand");
if(b){
 var shine=function(){b.classList.remove("is-shine");void b.offsetWidth;b.classList.add("is-shine");};
 b.addEventListener("mouseenter",shine);b.addEventListener("focus",shine);
 b.addEventListener("animationend",function(e){if(e.animationName==="fxGlint")b.classList.remove("is-shine");});
}
var f=document.querySelector(".foot-logo");
if(f){if("IntersectionObserver" in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();f.classList.add("in");}},{threshold:.6});o.observe(f);}else f.classList.add("in");}
})();

/* Logo del menú y del pie: brillo al pasar el mouse, respuesta al clic. */
(function(){
var H=document.documentElement,doc=document;
function off(){return H.classList.contains("fx-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;}
function replay(el,cls,ms){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);clearTimeout(el["_t"+cls]);el["_t"+cls]=setTimeout(function(){el.classList.remove(cls);},ms);}
var f=doc.querySelector(".foot-logo");
if(f){
 f.addEventListener("mouseenter",function(){if(!off())replay(f,"is-shine",1200);});
 f.addEventListener("click",function(e){
  if(off())return;e.preventDefault();replay(f,"is-shine",1200);
  ["l","r"].forEach(function(k){var r=doc.createElement("span");r.className="foot-ring "+k;r.setAttribute("aria-hidden","true");f.appendChild(r);r.addEventListener("animationend",function(){r.remove();});});
  setTimeout(function(){var t=doc.getElementById("inicio");if(t)t.scrollIntoView({behavior:"smooth"});try{try{history.replaceState(null,"","#inicio");}catch(err){}}catch(err){}},380);
 });
}
})();

/* Clic en el logo del menú: agua que sube dentro de la F, ondas celestes. */
(function(){
var H=document.documentElement,b=document.querySelector(".brand");if(!b)return;
b.addEventListener("click",function(){
 if(H.classList.contains("fx-off")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 b.classList.remove("is-aqua");void b.offsetWidth;b.classList.add("is-aqua");
 clearTimeout(b._aq);b._aq=setTimeout(function(){b.classList.remove("is-aqua");},1000);
 var m=b.querySelector(".brand-mark");
 [0].forEach(function(dl){setTimeout(function(){var r=document.createElement("span");r.className="aqua-ring";r.setAttribute("aria-hidden","true");m.appendChild(r);r.addEventListener("animationend",function(){r.remove();});},dl);});
});
})();
