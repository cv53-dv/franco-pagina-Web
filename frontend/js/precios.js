/* Precios que se encienden al aparecer y calculadora de inversión.
   Viene del mockup definitivo. */
(function(){
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function fmt(n){return window.__num?window.__num(Math.round(n)):Math.round(n).toLocaleString("es-PY");}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;var p=e.target;io.unobserve(p);
  setTimeout(function(){p.classList.add("is-live");
    var b=p.querySelector("[data-to]");if(!b||reduce)return;
    var from=+b.dataset.from,to=+b.dataset.to,t0=null;
    (function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1100);b.textContent=fmt(from+(to-from)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);})(performance.now());
  },250);
});},{threshold:.6});
[].forEach.call(document.querySelectorAll("[data-price]"),function(p){io.observe(p);});
var r=document.getElementById("roi-v");if(r){
  var out=document.getElementById("roi-out"),n=document.getElementById("roi-n"),w=document.getElementById("roi-w");
  var T=function(x){return window.__tr?window.__tr(x):x;};var upd=function(){var v=+r.value,web=window.__price?window.__price("web"):350000,k=Math.max(1,Math.ceil(web/v));out.textContent=window.__money?window.__money(v):"Gs. "+fmt(v);n.textContent=k;w.textContent=T(k===1?"cliente nuevo":"clientes nuevos");};
  r.addEventListener("input",upd);upd();
}
})();
