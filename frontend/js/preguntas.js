/* Preguntas frecuentes interactivas.
   Viene del mockup definitivo. */
/* Preguntas: la pregunta bajo el puntero queda en foco y un panel de luz se desliza hasta ella. */
(function(){
var d=document.querySelector(".faqx");if(!d)return;
var items=[].slice.call(d.children).filter(function(n){return n.tagName==="DIV";});
var hl=document.createElement("span");hl.className="faq-hl";hl.setAttribute("aria-hidden","true");d.appendChild(hl);
items.forEach(function(it,i){var n=document.createElement("span");n.className="faq-num";n.setAttribute("aria-hidden","true");n.textContent=(i<9?"0":"")+(i+1);it.appendChild(n);});
var cur=null;
function place(it){hl.style.height=it.offsetHeight+"px";hl.style.transform="translateY("+it.offsetTop+"px)";}
function on(it){if(it===cur)return;if(cur)cur.classList.remove("on");cur=it;if(!it){d.classList.remove("is-hover");return;}
 it.classList.add("on");place(it);d.classList.add("is-hover");}
d.addEventListener("pointermove",function(e){var it=e.target.closest(".faqx > div");if(it)on(it);});
d.addEventListener("pointerleave",function(){on(null);});
d.addEventListener("click",function(e){var it=e.target.closest(".faqx > div");if(it)on(it);});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(function(){d.classList.add("ready");},1800);}},{threshold:.15});io.observe(d);}else d.classList.add("ready");
addEventListener("resize",function(){if(cur)place(cur);});
document.addEventListener("regionchange",function(){if(cur)setTimeout(function(){place(cur);},50);});
})();
