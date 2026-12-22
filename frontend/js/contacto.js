/* Formulario de Contacto: arma el mensaje de WhatsApp. No guarda datos.
   Viene del mockup definitivo. */
(function(){
  var sets=document.querySelectorAll('#contacto fieldset');
  sets.forEach(function(fs){
    fs.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(){
        fs.querySelectorAll('button').forEach(function(o){o.setAttribute('aria-pressed','false');o.style.background='transparent';o.style.borderColor='#334155';o.style.color='#D4D4D8';});
        b.setAttribute('aria-pressed','true');b.style.background='#2563FF';b.style.borderColor='#2563FF';b.style.color='#fff';
      });
    });
  });
  var form=document.querySelector('#contacto form');
  form.querySelector('button:not([aria-pressed])').addEventListener('click',function(){
    var nombre=form.querySelector('input').value.trim();
    var pick=function(i){var b=sets[i].querySelector('button[aria-pressed="true"]');return b?b.textContent.trim():'';};
    var idea=form.querySelector('textarea').value.trim();
    var en=window.__region&&window.__region().lang==='en',rg=window.__region?window.__region().region:'py';
    var t=en?('Hi Carlos'+(nombre?", I'm "+nombre:'')+'. I\'m interested in: '+pick(0)+'.'):('Hola Carlos'+(nombre?', soy '+nombre:'')+'. Me interesa: '+pick(0)+'.');
    if(pick(1)) t+=en?('\nI\'d like to start: '+pick(1).toLowerCase()+'.'):('\nMe gustaría empezar: '+pick(1).toLowerCase()+'.');
    if(idea) t+=(en?'\nMy idea: ':'\nMi idea: ')+idea;
    if(rg!=='py') t+=en?'\n(I\'m outside Paraguay.)':'\n(Escribo desde fuera de Paraguay.)';
    // Analítica (Umami, sin cookies): solo el tipo de proyecto, nunca el nombre ni la idea
    try{if(window.umami&&typeof window.umami.track==='function')window.umami.track('contacto-formulario',{tipo:pick(0)});}catch(e){}
    window.open('https://wa.me/595992085275?text='+encodeURIComponent(t),'_blank');
  });
})();
