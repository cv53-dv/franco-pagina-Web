/* Menú móvil, etiquetas de la tabla en celular y botones de redes.
   Viene del mockup definitivo. */
/* Menú móvil, etiquetas de la tabla en celular y efecto de los botones de redes. */
(function(){
var doc=document,hd=doc.querySelector("header"),btn=doc.querySelector(".hdr-burger"),menu=doc.getElementById("hdr-menu");
var T=function(x){return window.__tr?window.__tr(x):x;};
function setOpen(o){if(!hd)return;hd.classList.toggle("menu-open",o);btn.setAttribute("aria-expanded",String(o));btn.setAttribute("aria-label",T(o?"Cerrar menú":"Abrir menú"));}
if(btn&&menu){
 btn.addEventListener("click",function(e){e.stopPropagation();setOpen(!hd.classList.contains("menu-open"));});
 menu.addEventListener("click",function(e){if(e.target.closest("a[href^='#']"))setOpen(false);});
 doc.addEventListener("click",function(e){if(hd.classList.contains("menu-open")&&!e.target.closest("header"))setOpen(false);});
 doc.addEventListener("keydown",function(e){if(e.key==="Escape"&&hd.classList.contains("menu-open")){setOpen(false);btn.focus();}});
 addEventListener("resize",function(){if(innerWidth>=900)setOpen(false);});
}
/* tabla: cada celda lleva el nombre de su columna, para la vista de tarjetas en celular */
function labels(){var t=doc.querySelector(".cmp table");if(!t)return;var hs=[].map.call(t.querySelectorAll("thead th"),function(h){return h.textContent.trim();});
 [].forEach.call(t.querySelectorAll("tbody tr"),function(r){[].forEach.call(r.children,function(c,i){if(c.tagName==="TD")c.setAttribute("data-label",hs[i]||"");});});
 var lp=doc.querySelector(".hdr-menu .loc-pick");if(lp)lp.setAttribute("data-label",T("Idioma"));}
labels();doc.addEventListener("regionchange",labels);
/* redes: pequeño rebote del ícono y un anillo del color de cada red */
doc.addEventListener("click",function(e){
 var s=e.target.closest(".soc, .soc-wide");if(!s)return;var ic=s.classList.contains("soc")?s:s.querySelector(".soc");
 if(s.hasAttribute("data-pending")){e.preventDefault();}
 if(!ic||doc.documentElement.classList.contains("fx-off"))return;
 ic.classList.remove("is-tap");void ic.offsetWidth;ic.classList.add("is-tap");setTimeout(function(){ic.classList.remove("is-tap");},650);
});
})();
