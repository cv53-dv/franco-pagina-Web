# DESIGN SYSTEM

> **Desde el 22/12/2026 el sitio usa el diseño del mockup definitivo**
> (`mockup-rediseno-franco.html`). Los colores y tipografías de abajo siguen
> valiendo; los componentes ahora están en `frontend/css/` con un archivo por
> parte de la página (ver `AVANCES.md`). Las menciones a archivos como
> `hero-proof.css` son del diseño anterior.

## Filosofía

FRANCO — Digital Studio combina minimalismo, tecnología y elegancia.

La inspiración visual está basada en:

- 70% Vercel
- 20% Apple
- 10% Stripe

---

## Principios

- Menos es más.
- Cada elemento debe tener un propósito.
- Priorizar la experiencia del usuario.
- Diseño limpio y profesional.
- Animaciones sutiles.
- Alto rendimiento.
- Accesibilidad.
- Escalabilidad.

### Reglas de la página

- **Un solo elemento llamativo:** las ventanas de navegador con proyectos reales del hero
  (`css/hero-proof.css`). El resto de la página se mantiene sobrio.
- **Regla de color de los botones:**
  - **Azul (`.btn-primary`)** para las llamadas a la acción dentro de las secciones,
    incluidas las que abren WhatsApp (servicio abierto, «Quiero algo así», Nosotros,
    formulario de Contacto).
  - **Verde WhatsApp (#25D366)** solo en los puntos de salida directa a WhatsApp:
    el botón flotante, el hero, el cierre de Proceso y el footer (`.btn-whatsapp`,
    `.footer-cta`). Nunca como decoración.
- **Los números solo marcan secuencias reales** (las etapas de "Cómo trabajamos").
  Los servicios no van numerados.
- **Texto en sentence case** ("Iniciar proyecto", no "Iniciar Proyecto") y en segunda persona con "tú".

### Encabezado de sección compartido

Servicios, Proceso, Portafolio, Nosotros y Contacto usan el mismo encabezado en dos
columnas (`css/sections.css`):

- **Izquierda:** etiqueta pequeña en mayúsculas (`.section-eyebrow`), el título con
  **una sola palabra** en degradado azul (`.title-accent`) y una descripción opcional.
- **Derecha:** tres beneficios con ícono (`.header-benefits` / `.header-benefit` /
  `.icon-tile`), separados por divisores. No repetir el mismo beneficio en dos secciones.

| Clase | Qué es |
|---|---|
| `.split-header` | Encabezado en dos columnas |
| `.section-eyebrow` | Etiqueta pequeña sobre el título |
| `.title-accent` | Palabra del título en degradado azul |
| `.header-benefits` / `.header-benefit` | Lista de tres beneficios |
| `.icon-tile` | Cuadro con ícono |
| `.detail-label` | Etiqueta de columna en mayúsculas |
| `.estimate` | Tiempo estimado |

### Tarjeta de contenido

El contenido principal de cada sección va en una tarjeta con borde azul suave, fondo en
degradado y columnas separadas por divisores (el mismo estilo que el servicio abierto).

### Movimiento

- El hero tiene su animación de entrada propia.
- Las demás secciones aparecen en cascada al hacer scroll o al navegar desde el menú
  (`js/enter.js`, `css/enter.css`). Los contadores de Nosotros suben al hacerse visibles
  (`js/counter.js`).
- Con `prefers-reduced-motion` todo aparece sin animar.

---

## Colores

Background Principal

#050816

Background Secundario

#0B1120

Color Primario

#2563FF

Accent

#60A5FA

Verde WhatsApp (ver regla de color de los botones)

#25D366

Texto Principal

#FFFFFF

Texto Secundario

#A1A1AA

---

## Tipografía

- Títulos: Space Grotesk (variable, auto-alojada)
- Texto: Inter (variable, auto-alojada)
