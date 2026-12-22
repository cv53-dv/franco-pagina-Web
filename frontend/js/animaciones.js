/* Animaciones: aparición al hacer scroll, menú activo, botones, tarjetas y contadores.
   Viene del mockup definitivo. */
/* Animaciones: aparición al hacer scroll, menú activo, botones, tarjetas y contadores. */
(function(){
var H=document.documentElement,doc=document;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var on=true;/* para apagar todo el movimiento: agregar la clase fx-off a <html> */
H.classList.add("fx");
function $$(s,r){return [].slice.call((r||doc).querySelectorAll(s)).filter(function(el){return !el.closest(".pv");});}
function animated(){return on&&!reduce;}

/* 1. Barra de progreso y menú fijo */
var bar=doc.createElement("div");bar.id="fx-progress";bar.setAttribute("aria-hidden","true");doc.body.appendChild(bar);
var header=doc.querySelector("header"),ticking=false;
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;
 var max=H.scrollHeight-H.clientHeight,y=H.scrollTop||doc.body.scrollTop;
 bar.style.transform="scaleX("+(max>0?Math.min(1,y/max):0)+")";if(header)header.classList.toggle("is-scrolled",y>8);});}
addEventListener("scroll",onScroll,{passive:true});onScroll();

/* 2. Marcar elementos */
$$('section p[style*="letter-spacing: 0.12em"]').forEach(function(p){p.classList.add("kicker");});
$$(".hero-copy > *").forEach(function(el,i){el.classList.add("hero-rv");el.style.setProperty("--i",i);});

var groups=[
 '#servicios a[style*="border-radius: 20px"]','section article','#proceso ol > li','section figure',
 'table thead tr','table tbody tr','dl > div','.intl-strip','.roi','#contacto form','#contacto aside > div'
];
groups.forEach(function(sel){
 var byParent=new Map();
 $$(sel).forEach(function(el){if(el.closest("#inicio")||el.closest(".rv")||el.querySelector(".rv"))return;
  var p=el.parentElement,n=byParent.get(p)||0;byParent.set(p,n+1);el.classList.add("rv");el.style.setProperty("--i",Math.min(n,6));});
});
/* Bloques sueltos: títulos de sección y lo que queda sin marcar */
$$("section h2").forEach(function(h){if(h.closest("#inicio")||h.closest("#contacto"))return;var g=h.parentElement;
 if(!g.querySelector(".rv")&&!g.closest(".rv")){g.classList.add("rv");return;}
 [].forEach.call(g.children,function(c){if(!c.classList.contains("rv")&&!c.querySelector(".rv")&&!c.closest(".rv"))c.classList.add("rv");});});
var trust=doc.querySelector("#inicio")&&doc.querySelector("#inicio").nextElementSibling;
if(trust&&trust.firstElementChild)trust.firstElementChild.classList.add("rv");
$$("section > div > div, section > div > p").forEach(function(el){
 if(el.closest("#inicio")||el.classList.contains("rv")||el.closest(".rv")||el.querySelector(".rv"))return;
 if(el.getBoundingClientRect().height<8)return;el.classList.add("rv");});

/* Tarjetas y botones */
$$('#servicios a[style*="border-radius: 20px"], section article, #proceso ol > li, section figure[style*="border"]').forEach(function(el){el.classList.add("fx-card");});
$$('#servicios a[style*="border-radius: 20px"] > span:last-child').forEach(function(s){s.classList.add("fx-arrow");s.style.display="inline-block";});
$$("a[style], button[style]").forEach(function(el){
 if(el.closest("header nav")||el.hasAttribute("aria-pressed")||el.closest("dl"))return;
 var st=el.getAttribute("style")||"";if(!/padding/.test(st)||!/border-radius/.test(st))return;if(/border-radius: 20px/.test(st))return;
 el.classList.add("fx-btn");
 if(/25D366/i.test(st)){el.style.setProperty("--glow","rgba(37,211,102,.55)");el.classList.add("fx-shine");}
 else if(!/background:\s*#|background:\s*rgb|background:\s*linear/.test(st))el.classList.add("is-ghost");
});


/* 3. Aparición al entrar en pantalla */
function show(el){el.classList.add("in");if(el.classList.contains("fx-card"))setTimeout(function(){el.classList.add("settled");},1100);}
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);show(e.target);}});},{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
function watch(){$$(".rv").forEach(function(el){if(!animated()||!io){show(el);}else io.observe(el);});}
watch();

/* 4. Menú: sección activa y llegada */
var navLinks=$$('header nav a[href^="#"]');
var MAP={servicios:"servicios",precios:"precios",mantenimiento:"precios",sistemas:"proyectos",proyectos:"proyectos",proceso:"proceso",preguntas:"preguntas"};
function setActive(id){navLinks.forEach(function(a){var act=a.getAttribute("href")==="#"+id;a.classList.toggle("is-active",act);if(act)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");});}
if("IntersectionObserver" in window){
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setActive(MAP[e.target.id]||"");});},{rootMargin:"-45% 0px -50% 0px"});
 $$("section[id]").forEach(function(s){spy.observe(s);});
}
doc.addEventListener("click",function(e){
 var a=e.target.closest('a[href^="#"]');if(!a||a.hasAttribute("data-play"))return;
 var t=doc.querySelector(a.getAttribute("href"));if(!t)return;var k=t.querySelector(".kicker");if(!k||!animated())return;
 var fire=function(){k.classList.remove("arrive");void k.offsetWidth;k.classList.add("arrive");};
 if("onscrollend" in window){var f=function(){removeEventListener("scrollend",f);fire();};addEventListener("scrollend",f);setTimeout(function(){removeEventListener("scrollend",f);},2500);}
 else setTimeout(fire,700);
});

/* 5. Contadores de la franja de confianza */
if(trust){$$("span",trust).forEach(function(s){var m=/^\+(\d+)$/.exec(s.textContent.trim());if(!m)return;var end=+m[1];
 var run=function(){if(!animated())return;var t0=null;(function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/900);s.textContent="+"+Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);})(performance.now());};
 if(io){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();run();}},{threshold:.6});o.observe(s);}});}

/* 6. Cambio de región o idioma */
doc.addEventListener("regionchange",function(){if(!animated())return;H.classList.remove("fx-swap");void H.offsetWidth;H.classList.add("fx-swap");setTimeout(function(){H.classList.remove("fx-swap");},420);});

})();
