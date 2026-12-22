/* Tabla comparativa interactiva.
   Viene del mockup definitivo. */
/* 05: la fila bajo el puntero se resalta, una caja de luz se desliza a la celda de FRANCO y el resto se atenúa. */
(function(){
var w=document.querySelector(".cmp");if(!w)return;
var H=document.documentElement,t=w.querySelector("table"),rows=[].slice.call(t.querySelectorAll("tbody tr"));
var row=document.createElement("div"),cell=document.createElement("div"),scan=document.createElement("div");
row.className="cmp-row";cell.className="cmp-cell";scan.className="cmp-scan";[row,cell,scan].forEach(function(n){n.setAttribute("aria-hidden","true");w.appendChild(n);});
rows.forEach(function(r){var c=r.lastElementChild;if(c&&!c.querySelector(".cmp-ok")){var o=document.createElement("span");o.className="cmp-ok";o.setAttribute("aria-hidden","true");o.textContent="✓";c.insertBefore(o,c.firstChild);}});
var cur=null;
function place(r){
 var wr=w.getBoundingClientRect(),rr=r.getBoundingClientRect(),c=r.lastElementChild.getBoundingClientRect();
 var y=rr.top-wr.top+w.scrollTop,x=c.left-wr.left+w.scrollLeft;
 row.style.width=t.offsetWidth+"px";row.style.height=rr.height+"px";row.style.transform="translateY("+y+"px)";
 cell.style.width=(c.width-12)+"px";cell.style.height=(rr.height-10)+"px";cell.style.transform="translate("+(x+6)+"px,"+(y+5)+"px)";
}
function on(r){if(r===cur)return;if(cur)cur.classList.remove("on");cur=r;if(!r){w.classList.remove("is-hover");return;}
 r.classList.add("on");place(r);w.classList.add("is-hover");}
w.addEventListener("pointermove",function(e){var r=e.target.closest("tbody tr");if(r&&rows.indexOf(r)>-1)on(r);});
w.addEventListener("pointerleave",function(){on(null);});
w.addEventListener("click",function(e){var r=e.target.closest("tbody tr");if(!r)return;on(r);
 r.classList.remove("tap");void r.offsetWidth;r.classList.add("tap");setTimeout(function(){r.classList.remove("tap");},650);});
addEventListener("resize",function(){if(cur)place(cur);});
/* al entrar en pantalla: una luz baja una vez por la columna de FRANCO */
function scanSetup(){var th=t.querySelector("thead th:last-child"),wr=w.getBoundingClientRect(),r=th.getBoundingClientRect();
 scan.style.left=(r.left-wr.left+w.scrollLeft)+"px";scan.style.width=r.width+"px";w.style.setProperty("--h",t.offsetHeight+"px");}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();scanSetup();if(!H.classList.contains("fx-off"))w.classList.add("scan");}},{threshold:.5});io.observe(w);}
if("IntersectionObserver" in window){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){io2.disconnect();setTimeout(function(){w.classList.add("ready");},1800);}},{threshold:.2});io2.observe(w);}
})();
