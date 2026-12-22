/* Respuesta al clic: ondas en botones, retícula del fondo y cada tipo de elemento.
   Viene del mockup definitivo. */
/* Clic: una onda dentro del botón y un anillo de luz en el fondo, desde el punto tocado. */
(function(){
var H=document.documentElement,doc=document,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var RIP=".btn, #contacto button[aria-pressed], .pv-ctrl button, .cover-play span";
var ANY='a[href], button, select, [data-play], label';
doc.addEventListener("pointerdown",function(e){
 if(reduce||H.classList.contains("fx-off")||e.button>0)return;
 var hit=e.target.closest(ANY);if(!hit||e.target.closest(".brand"))return;
 var isWa=!!e.target.closest(".btn-wa");
 /* onda dentro del botón */
 var el=e.target.closest(RIP);
 if(el){
  if(getComputedStyle(el).position==="static")el.style.position="relative";
  el.style.overflow="hidden";el.classList.add("fx-has-rip");
  var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=doc.createElement("span");
  s.className="fx-rip";s.style.width=s.style.height=d+"px";
  s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";
  el.appendChild(s);s.addEventListener("animationend",function(){s.remove();});
 }
 /* anillo en el fondo */
 var bg=doc.getElementById("fx-bg");if(!bg)return;
 var g=doc.createElement("div");g.className="bg-ring"+(isWa?" is-wa":"");
 g.style.setProperty("--x",e.clientX+"px");g.style.setProperty("--y",e.clientY+"px");
 bg.appendChild(g);g.addEventListener("animationend",function(){g.remove();});
},{passive:true});
})();

/* Clic fuera de botones y enlaces: una onda recorre la retícula de puntos del fondo. */
(function(){
var H=document.documentElement,doc=document,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,last=0;
doc.addEventListener("pointerdown",function(e){
 if(reduce||H.classList.contains("fx-off")||e.button>0)return;
 if(e.target.closest('a[href], button, select, input, textarea, label, [data-play], [role="button"], .pv, .portrait, .cmp, header, .fx-card, .roi, .intl-strip, dl > div, .site > main > section:nth-of-type(2) p > span:first-child'))return;
 var now=Date.now();if(now-last<180)return;last=now;
 var bg=doc.getElementById("fx-bg");if(!bg)return;
 var w=doc.createElement("div");w.className="bg-wave";
 var d=doc.createElement("div");d.className="bg-dot";
 [w,d].forEach(function(el){el.style.setProperty("--x",e.clientX+"px");el.style.setProperty("--y",e.clientY+"px");bg.appendChild(el);
  el.addEventListener("animationend",function(){el.remove();});});
},{passive:true});
})();

/* Cada tipo de elemento responde al clic a su manera: menú, logo, tarjetas, preguntas y cifras. */
(function(){
var H=document.documentElement,doc=document,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var CARD='.fx-card, .roi, .intl-strip';
function off(){return reduce||H.classList.contains("fx-off");}
function pt(e,el){var r=el.getBoundingClientRect();
 if(!e.detail&&!e.clientX)return {x:r.width/2,y:r.height/2,r:r};return {x:e.clientX-r.left,y:e.clientY-r.top,r:r};}
function add(parent,cls,vars){var n=doc.createElement("span");n.className=cls;n.setAttribute("aria-hidden","true");
 for(var k in vars)n.style.setProperty(k,vars[k]);parent.appendChild(n);n.addEventListener("animationend",function(){n.remove();});return n;}
function replay(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
 el.addEventListener("animationend",function f(){el.classList.remove(cls);el.removeEventListener("animationend",f);});}
function relative(el){if(getComputedStyle(el).position==="static")el.style.position="relative";}

doc.addEventListener("click",function(e){
 if(off())return;
 /* menú de arriba */
 var nav=e.target.closest("header nav a");
 if(nav){var hd=doc.querySelector("header"),hr=hd.getBoundingClientRect(),lr=nav.getBoundingClientRect();
  var x=(lr.left+lr.width/2-hr.left)+"px";add(hd,"nav-glow",{"--x":x});add(hd,"nav-line",{"--x":x});replay(nav,"nav-hit");return;}
 /* logo */
 var logo=e.target.closest('header a[href="#inicio"]');
 if(logo){var im=logo.querySelector("img");if(im)replay(im,"logo-hit");return;}
 /* preguntas frecuentes */
 var fq=e.target.closest("dl > div");
 if(fq&&!e.target.closest("a,button")){relative(fq);add(fq,"fx-faq-tint",{});add(fq,"fx-faq",{});replay(fq,"faq-hit");return;}
 /* cifras de la franja de confianza */
 var st=e.target.closest(".site > main > section:nth-of-type(2) p > span:first-child");
 if(st){replay(st,"stat-hit");return;}
 /* tarjetas (si no se tocó un botón dentro) */
 var card=e.target.closest(CARD);
 if(card&&!e.target.closest(".btn, button, [data-play], .cover-play, input, textarea, select")){
  relative(card);var p=pt(e,card);
  var ang=Math.atan2(p.x-p.r.width/2,-(p.y-p.r.height/2))*180/Math.PI;
  add(card,"fx-cglow",{"--x":p.x+"px","--y":p.y+"px"});add(card,"fx-trace",{"--start":(ang-345)+"deg"});
  if(!card.matches(".roi, .intl-strip"))replay(card,"fx-press");
 }
});
})();
