# FRANCO — Digital Studio

Sitio web corporativo de **FRANCO — Digital Studio**, páginas web, tiendas online y sistemas a medida para negocios de Paraguay.

---

## Objetivo

Una plataforma moderna, rápida y escalable que transmita profesionalismo y confianza, y funcione como la principal herramienta comercial del estudio.

---

## Tecnologías

- HTML5
- CSS3 (sin frameworks — se eliminó Bootstrap en la Fase 3)
- JavaScript ES6+ (vanilla)
- Iconos: SVG en línea (sprite propio, sin fuente de iconos)
- Tipografías auto-alojadas (Inter y Space Grotesk vía @fontsource-variable; Playfair Display vía @fontsource, solo en la presentación de Celler; sin Google Fonts)
- esbuild (bundle + minificación de CSS y JS)
- Node.js (próximamente — backend)
- PostgreSQL (próximamente)

---

## Estructura

```
frontend/
  index.html
  css/          Fuentes CSS (parciales, importadas por style.css)
  js/           Fuentes JS (index.js es el punto de entrada del bundle)
  dist/         Bundle generado (app.min.css / app.min.js) — versionado
  assets/       Imágenes: img/ (foto, logo, favicon), proyectos/ (capturas), logos/
docs/           Documentación
docs/legacy/    Notas y planificación previa
build.mjs       Script de build (esbuild)
```

## Desarrollo

```bash
npm install
npm run build      # genera frontend/dist/
npm run watch      # reconstruye al guardar
npm run serve      # sirve frontend/ en http://localhost:4321
npm run dev        # watch + serve en paralelo
npm run og         # regenera assets/og-image.jpg (imagen para compartir en redes)
```

`index.html` carga `dist/app.min.css` y `dist/app.min.js`, así que **después de
tocar cualquier archivo de `css/` o `js/` hay que correr `npm run build`**
(o dejar `npm run watch` corriendo).

---

## Contacto

- Email: soporte@francodigitalstudio.com
- WhatsApp: +595 992 085 275
- Instagram: @franco_digitalstudios · TikTok: @franco_digitalstudio · Facebook: /francodigitalstudio

---

## Estado del proyecto

🟢 En desarrollo — v0.4 (diseño definitivo, ver `AVANCES.md`)

- Fase 0 ✅ Control de versiones e higiene
- Fase 1 ✅ Marca y contenido
- Fase 2 ✅ SEO + accesibilidad
- Fase 3 ✅ Rendimiento (sin Bootstrap, bundle esbuild, iconos SVG)
- Fase 4 ✅ Sección "Cómo trabajamos", footer, config de deploy (ver `DEPLOY.md`)
- Fase 5 ⬜ Backend, formulario, panel admin
