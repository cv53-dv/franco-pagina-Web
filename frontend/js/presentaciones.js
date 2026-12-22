/* Presentaciones de 1 minuto de Celler, Valida y LexData.
   Viene del mockup definitivo. */
(function(){
var WA="https://wa.me/595992085275?text=";
function L(x){return window.__tr?window.__tr(x):x;}
var IMG={"c02": "assets/proyectos/celler.webp", "c03": "assets/proyectos/c03.webp", "c04": "assets/proyectos/c04.webp", "c05": "assets/proyectos/c05.webp", "c06": "assets/proyectos/c06.webp", "c07": "assets/proyectos/c07.webp", "v01": "assets/proyectos/valida.webp", "v02": "assets/proyectos/v02.webp", "v03": "assets/proyectos/v03.webp", "v04": "assets/proyectos/v04.webp", "v05": "assets/proyectos/v05.webp", "v06": "assets/proyectos/v06.webp", "l01": "assets/proyectos/lexdata.webp", "l02": "assets/proyectos/l02.webp", "l03": "assets/proyectos/l03.webp", "l04": "assets/proyectos/l04.webp", "l05": "assets/proyectos/l05.webp", "l06": "assets/proyectos/l06.webp", "l07": "assets/proyectos/l07.webp"};
function shot(k,label,hl){
  var cx=hl[0]+hl[2]/2,cy=hl[1]+hl[3]/2;
  return '<div class="shot a" style="--d:.1s"><div class="shot-bar"><i></i><i></i><i></i><span>'+L(label)+'</span></div>'+
    '<div class="shot-view"><div class="shot-zoom" style="transform-origin:'+cx+'% '+cy+'%"><img src="'+IMG[k]+'" alt="'+L("Captura")+': '+L(label)+'">'+
    '<span class="hl" style="left:'+hl[0]+'%;top:'+hl[1]+'%;width:'+hl[2]+'%;height:'+hl[3]+'%"></span></div></div></div>';
}
function phone(k,label){
  return '<div class="phone-shot a" style="--d:.1s"><img src="'+IMG[k]+'" alt="'+L("Captura en celular")+': '+L(label)+'"></div>';
}
function rows(items){
  var h='<div style="display:flex;flex-direction:column;gap:10px;width:min(92%,460px)">';
  items.forEach(function(it,i){h+='<div class="row a" style="--d:'+(0.15+i*0.2)+'s">'+L(it[0])+(it[1]?' <em>'+L(it[1])+'</em>':'')+'</div>';});
  return h+'</div>';
}
function cover(kind){
  if(kind==='celler') return '<div class="a" style="display:flex;flex-direction:column;align-items:center;gap:14px;color:#F5C518"><svg width="90" height="90" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M12 60V28a20 20 0 0 1 40 0v32"/><path d="M24 26h16l-2 12a6 6 0 0 1-12 0z"/><path d="M32 44v8M27 52h10"/></svg><span style="font-family:Playfair Display,serif;font-size:clamp(28px,4vw,52px);letter-spacing:.2em;font-weight:700">CELLER</span><span style="font-size:13px;letter-spacing:.16em;color:#d6cfc0;text-transform:uppercase">'+L('Mesa · Cocina · Caja')+'</span></div>';
  if(kind==='valida') return '<div class="a" style="display:flex;flex-direction:column;align-items:center;gap:12px;color:#1E3A8A"><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m8.5 14 2.5 2.5 4.5-5"/></svg><span style="font-family:Space Grotesk,sans-serif;font-size:clamp(28px,4vw,52px);font-weight:700;letter-spacing:.14em">VALIDA</span><span style="font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)">'+L('Importar · Vincular · Verificar · Exportar')+'</span></div>';
  return '<div class="a" style="display:flex;flex-direction:column;align-items:center;gap:12px;color:#3B4C93"><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="10" r="3"/><path d="M7.5 16.5a5 5 0 0 1 9 0"/></svg><span style="font-family:Space Grotesk,sans-serif;font-size:clamp(28px,4vw,52px);font-weight:700;letter-spacing:.06em">LexData</span><span style="font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)">'+L('Debida diligencia · KYC / AML')+'</span></div>';
}
function cta(name,msg,live){
  var b='<a class="btn btn-wa" data-ubicacion="presentacion" target="_blank" rel="noopener" href="'+WA+encodeURIComponent(msg)+'">'+L('Quiero un sistema así')+'</a>';
  if(live) b+='<a class="btn btn-ghost" target="_blank" rel="noopener" href="'+live+'">'+L('Ver')+' '+name+' '+L('en vivo ↗')+'</a>';
  var note=L(live?'El acceso en vivo pide usuario: es el sistema real que usa el cliente.':'Si quieres verlo funcionando, te lo muestro en una videollamada.');
  return {step:L("Tu negocio"),t:L("¿Quieres un sistema así para tu negocio?"),c:L("Lo adapto a cómo trabajas tú. Me cuentas tu idea por WhatsApp y te paso una propuesta por escrito."),
    v:'<div class="a" style="display:flex;flex-direction:column;gap:14px;align-items:flex-start;max-width:440px"><div class="btns">'+b+'</div><p style="margin:0;font-size:14px;color:var(--muted)">'+note+'</p></div>',end:true};
}
var SHOWS;function makeShows(){var SHOWS={
celler:{name:"Celler",client:"En uso en Grupo Underdog",live:"https://celler.wicomm.com.py/login.html",
 theme:{"--bg":"#110e14","--surface":"#1a1620","--surface2":"#211c28","--border":"#332c3b","--accent":"#F5C518","--onaccent":"#1a1408","--text":"#f5f0e6","--muted":"#b9b0bf","--head":"'Playfair Display',serif","--ring":"rgba(245,197,24,.45)"},
 scenes:[
  {step:"Celler · en uso en Grupo Underdog",t:"La mesa, la cocina y la caja, conectadas",c:"Sistema web para bares y restaurantes. Funciona desde el celular, la tablet o la PC, sin instalar nada.",v:cover('celler'),plain:true},
  {step:"Paso 1",t:"El cliente pide desde la mesa",c:"Escanea el QR de su mesa, ve la carta con fotos y precios y envía su pedido. No necesita crear una cuenta.",v:phone('c07','Carta por QR')},
  {step:"Paso 2",t:"El salón, en vivo",c:"El mozo ve qué mesas están ocupadas, cuánto llevan, quién pidió la cuenta y qué pedido del QR falta confirmar.",v:shot('c02','Salón',[50,15,12,16])},
  {step:"Paso 3",t:"Pedidos con fotos, en segundos",c:"Se toca la foto, se agregan notas como «sin cebolla» y se envía. Las pizzas se pueden pedir mitad y mitad.",v:shot('c03','Tomar pedido',[77.5,10,22,86])},
  {step:"Paso 4",t:"La comanda sale sola",c:"Cada pedido confirmado se imprime en la cocina, y el mozo marca cada plato al entregarlo.",v:shot('c04','Comandas',[59,16,27,7])},
  {step:"Paso 5",t:"Cobro con vuelto calculado",c:"Efectivo con billetes rápidos, tarjeta o transferencia, y cuentas separadas por persona.",v:shot('c05','Cobro',[36,54,28,11])},
  {step:"Paso 6",t:"La caja cierra cuadrada",c:"Al terminar el turno, el sistema dice cuánto efectivo tiene que haber y guarda el informe.",v:shot('c06','Caja del turno',[37,25,14,14])},
  {step:"Control",t:"Nada se borra, todo queda registrado",c:"Cada persona entra con su usuario. Las anulaciones las aprueba la caja y quedan en una auditoría que no se puede modificar.",
   v:rows([["Permisos por rol","mozo, cajero, administrador"],["Anulaciones con aprobación","de la caja, en tiempo real"],["Auditoría","quién, cuándo y por qué"],["Stock","baja solo con cada venta"]]),plain:true},
  null]},
valida:{name:"Valida",client:"Producto propio · en producción en Wicomm SA",live:null,
 theme:{"--bg":"#eef2f9","--surface":"#ffffff","--surface2":"#f7f9fd","--border":"#d9e1ef","--accent":"#1E3A8A","--onaccent":"#ffffff","--text":"#0f1b3d","--muted":"#4b5675","--head":"'Space Grotesk',sans-serif","--ring":"rgba(30,58,138,.35)"},
 scenes:[
  {step:"Valida · producto propio",t:"Revisión del Libro de Compras IVA",c:"Para estudios contables: cada fila del libro, unida a la foto de su factura y revisada en un solo lugar. En producción en Wicomm SA.",v:cover('valida'),plain:true},
  {step:"El problema",t:"Planillas por un lado, fotos por el otro",c:"El cliente manda el libro en Excel y las facturas por correo o WhatsApp. Buscar cada foto y anotar diferencias a mano lleva horas.",
   v:rows([["libro_compras.xlsx","llegó por correo"],["Fotos de facturas","llegaron por WhatsApp"],["Planilla de diferencias","¿quién revisó qué?"]]),plain:true},
  {step:"Panel",t:"Todo el estudio de un vistazo",c:"Cuántos clientes, expedientes y comprobantes hay, cuánto falta revisar y qué hizo el equipo hoy.",v:shot('v01','Panel general',[62,41,36,32])},
  {step:"Paso 1",t:"Importas el Libro de Compras",c:"Subes el CSV o Excel del cliente. El sistema reconoce las columnas, calcula el IVA si falta y avisa de las filas con problemas.",v:shot('v02','Libro de Compras',[23,35,73,30])},
  {step:"Paso 2",t:"Subes las facturas en lote",c:"Carpetas enteras de fotos o PDF, o fotos sacadas directo desde el celular.",v:shot('v03','Importar imágenes',[21,29,77,34])},
  {step:"Paso 3",t:"Lee el QR y te sugiere la fila",c:"El sistema lee el QR de la factura electrónica y te propone a qué fila del libro corresponde. La vinculas en un clic.",v:shot('v04','Vinculación',[75,14,23,8])},
  {step:"Paso 4",t:"Verificas lado a lado",c:"La factura y los datos del libro se ven juntos. Apruebas u observas, y pasa solo al siguiente pendiente.",v:shot('v05','Verificación',[22,85,28,9])},
  {step:"Paso 5",t:"Entregas el Excel revisado",c:"Un Excel por expediente con lo verificado, listo para entregar, y el registro de quién revisó cada comprobante.",v:shot('v06','Exportación',[85,20,13,8])},
  null]},
lexdata:{name:"LexData",client:"En producción en Wicomm SA",live:"https://lexdata.wicomm.com.py/app/ingresar",
 theme:{"--bg":"#f3f4f8","--surface":"#ffffff","--surface2":"#f8f9fc","--border":"#e0e3ec","--accent":"#3B4C93","--onaccent":"#ffffff","--text":"#141a2e","--muted":"#525a70","--head":"'Space Grotesk',sans-serif","--ring":"rgba(59,76,147,.35)"},
 scenes:[
  {step:"LexData · en producción en Wicomm SA",t:"Debida diligencia y prevención de lavado",c:"Para empresas obligadas ante la SEPRELAD: controla a cada cliente contra listas de sanciones, personas expuestas y prensa, y deja documentado quién revisó qué.",v:cover('lexdata'),plain:true},
  {step:"El problema",t:"Buscar a cada cliente a mano, en cada lista",c:"ONU, OFAC, Reino Unido, Unión Europea, TSJE y los diarios. Cada vez que cambian, otra vez. Y ante un inspector, hay que poder demostrarlo.",
   v:rows([["Listas de sanciones","ONU, OFAC, Reino Unido, UE"],["Personas expuestas","cargos electos del TSJE"],["Prensa","medios paraguayos e internacionales"]]),plain:true},
  {step:"Bandeja",t:"Los casos pendientes, ordenados",c:"Gravedad, responsable y tiempo de espera de cada caso. Los que llevan demasiado tiempo se marcan en rojo.",v:shot('l01','Cumplimiento',[19.5,26,78,12])},
  {step:"Ficha del cliente",t:"El riesgo, explicado en palabras simples",c:"La ficha dice por qué el cliente tiene ese nivel de riesgo y qué hallazgos están vigentes.",v:shot('l02','Ficha del cliente',[21,52,75,13])},
  {step:"Revisión",t:"Compara lado a lado. Decide una persona.",c:"Cada posible coincidencia muestra el dato del cliente junto al de la lista. Nadie queda marcado solo por llamarse igual.",v:shot('l03','Caso y hallazgo',[23,46,49,28])},
  {step:"Alta",t:"Alta guiada, con lo que falta a la vista",c:"Ficha según el tipo de cliente y el rubro, con documentos, declaraciones juradas y un panel de lo pendiente.",v:shot('l04','Alta con debida diligencia',[66.5,64,22,22])},
  {step:"Enlace al cliente",t:"El cliente completa su ficha desde el celular",c:"Recibe un enlace de un solo uso y carga sus datos y documentos, sin usuario ni contraseña.",v:phone('l07','Enlace al cliente')},
  {step:"Listas",t:"Listas siempre al día",c:"Se actualizan solas todos los días, y se ve la versión vigente de cada una.",v:shot('l05','Estado de las listas',[19.5,22,78,6])},
  {step:"Auditoría",t:"Un registro que nadie puede borrar",c:"Cada consulta, revisión y decisión queda registrada y se puede exportar para mostrarla en una inspección.",v:shot('l06','Auditoría',[19.5,13,36,9])},
  null]}
};
Object.keys(SHOWS).forEach(function(k){var s=SHOWS[k];var en=window.__region&&window.__region().lang==="en";s.scenes[s.scenes.length-1]=cta(s.name,en?"Hi Carlos, I watched the "+s.name+" walkthrough on your site and I'm interested in a system like this.":"Hola Carlos, vi la presentación de "+s.name+" en tu web y me interesa un sistema así.",s.live);});
return SHOWS;}
SHOWS=makeShows();

var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var DUR=6500,pv,show,idx=0,elapsed=0,playing=false,last=0,raf=0,lastFocus=null;
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild;}
var ICON={play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',pause:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',prev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',next:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'};
function build(id){
  show=SHOWS[id];
  var segs="",scenes="";
  show.scenes.forEach(function(s,i){
    var isShot=!s.plain&&!s.end;
    segs+='<button type="button" class="pv-seg" aria-label="'+L("Ir a la parte")+' '+(i+1)+': '+L(s.t).replace(/"/g,"")+'"><span><i></i></span></button>';
    scenes+='<section class="pv-scene'+(isShot?' pv-scene--shot':'')+'" aria-hidden="true"><div class="pv-copy"><span class="pv-step">'+L(s.step)+'</span><h3>'+L(s.t)+'</h3><p>'+L(s.c)+'</p></div><div class="pv-visual">'+s.v+'</div>'+(isShot?'<span class="pv-demo">'+L('Pantalla real · datos de ejemplo')+'</span>':'')+'</section>';
  });
  var liveLink=show.live?'<a class="pv-live" target="_blank" rel="noopener" href="'+show.live+'">'+L('Ver en vivo ↗')+'</a>':'';
  pv=el('<div class="pv" role="dialog" aria-modal="true" aria-labelledby="pv-title"><div class="pv-box">'+
   '<div class="pv-head"><div><h2 id="pv-title">'+show.name+'</h2><p>'+L('Presentación')+' · '+L(show.client)+'</p></div><div class="pv-head-actions">'+liveLink+'<button type="button" class="pv-x" aria-label="'+L('Cerrar presentación')+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></div>'+
   '<div class="pv-stage" aria-live="polite">'+scenes+'</div>'+
   '<div class="pv-ctrl"><button type="button" class="pv-prev" aria-label="'+L('Anterior')+'">'+ICON.prev+'</button><button type="button" class="pv-play" aria-label="'+L('Pausar')+'">'+ICON.pause+'</button><div class="pv-segs">'+segs+'</div><button type="button" class="pv-next" aria-label="'+L('Siguiente')+'">'+ICON.next+'</button></div>'+
   '<p class="pv-cap">'+L('Toca la pantalla para pausar · Usa ← → para moverte')+'</p></div></div>');
  Object.keys(show.theme).forEach(function(k){pv.querySelector(".pv-stage").style.setProperty(k,show.theme[k]);});
  document.body.appendChild(pv);
  pv.querySelector(".pv-x").addEventListener("click",close);
  pv.addEventListener("click",function(e){if(e.target===pv)close();});
  pv.querySelector(".pv-prev").addEventListener("click",function(){go(idx-1);});
  pv.querySelector(".pv-next").addEventListener("click",function(){go(idx+1);});
  pv.querySelector(".pv-play").addEventListener("click",toggle);
  pv.querySelector(".pv-stage").addEventListener("click",function(e){if(e.target.closest("a"))return;toggle();});
  [].forEach.call(pv.querySelectorAll(".pv-seg"),function(b,i){b.addEventListener("click",function(){go(i);});});
  pv.addEventListener("keydown",onKey);
}
function paint(){
  [].forEach.call(pv.querySelectorAll(".pv-seg i"),function(s,i){s.style.width=i<idx?"100%":i>idx?"0":Math.min(100,elapsed/DUR*100)+"%";});
}
function go(i){
  var sc=pv.querySelectorAll(".pv-scene");
  i=Math.max(0,Math.min(sc.length-1,i));idx=i;elapsed=0;
  [].forEach.call(sc,function(s,k){s.classList.remove("is-on");s.setAttribute("aria-hidden",k===i?"false":"true");});
  void sc[i].offsetWidth;sc[i].classList.add("is-on");
  if(show.scenes[i].end){setPlaying(false);elapsed=DUR;}
  paint();
}
function setPlaying(p){
  playing=p;var b=pv.querySelector(".pv-play");b.innerHTML=p?ICON.pause:ICON.play;b.setAttribute("aria-label",L(p?"Pausar":"Reproducir"));
  pv.querySelector(".pv-stage").classList.toggle("is-paused",!p);
  if(p){last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
}
function toggle(){if(!playing&&show.scenes[idx].end)go(0);setPlaying(!playing);}
function tick(t){
  if(!playing||!pv)return;elapsed+=t-last;last=t;
  if(elapsed>=DUR){go(idx+1);if(!playing)return;}
  paint();raf=requestAnimationFrame(tick);
}
function onKey(e){
  if(e.key==="Escape"){close();}
  else if(e.key==="ArrowRight"){go(idx+1);}
  else if(e.key==="ArrowLeft"){go(idx-1);}
  else if(e.key===" "&&e.target.tagName!=="BUTTON"&&e.target.tagName!=="A"){e.preventDefault();toggle();}
  else if(e.key==="Tab"){var f=[].filter.call(pv.querySelectorAll("button,a[href]"),function(x){return !x.closest('[aria-hidden="true"]');});var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
}
function open(id){
  SHOWS=makeShows();if(!SHOWS[id])return;lastFocus=document.activeElement;build(id);
  document.documentElement.style.overflow="hidden";
  requestAnimationFrame(function(){pv.classList.add("is-open");});
  go(0);setPlaying(!reduce);pv.querySelector(".pv-x").focus();
}
function close(){
  if(!pv)return;playing=false;cancelAnimationFrame(raf);pv.remove();pv=null;
  document.documentElement.style.overflow="";if(lastFocus)lastFocus.focus();
}
document.addEventListener("click",function(e){var t=e.target.closest("[data-play]");if(!t)return;e.preventDefault();e.stopPropagation();open(t.getAttribute("data-play"));});
window.openPresentacion=open;
})();
