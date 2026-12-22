// Analítica con Umami (sin cookies): cuenta los clics a WhatsApp según el
// botón que se usó. Cada enlace a wa.me lleva data-ubicacion="<ubicación>"
// (data-wa no sirve para esto: elige el mensaje prellenado según la región).
// Umami se carga desde index.html; si no cargó (bloqueador, desarrollo
// local o ID sin configurar), estas funciones no hacen nada.

export function trackWhatsApp(ubicacion, extra = {}){

    try {

        if (window.umami && typeof window.umami.track === "function") {

            window.umami.track("whatsapp", { ubicacion, ...extra });

        }

    } catch (_) {
        // La analítica nunca debe romper el sitio
    }

}

function onLinkActivate(event){

    // Clic normal o clic con la rueda (abre en otra pestaña)
    if (event.type === "auxclick" && event.button !== 1) return;

    const link = event.target.closest && event.target.closest('a[href*="wa.me/"]');

    if (!link) return;

    trackWhatsApp(link.dataset.ubicacion || "sin-etiqueta");

}

document.addEventListener("click", onLinkActivate);

document.addEventListener("auxclick", onLinkActivate);
