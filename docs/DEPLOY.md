# Despliegue

El sitio es estático. Se publica la carpeta `frontend/` después de correr el build
(`npm run build`, que genera `frontend/dist/` y los WebP).

Ya hay configuración lista para las tres plataformas gratuitas más comunes.
Elegí una:

---

## Opción A — Cloudflare Pages (recomendada si el dominio está en Cloudflare)

1. Subí el repositorio a GitHub (o GitLab).
2. En el panel de Cloudflare → **Workers & Pages** → **Create application** → **Pages** →
   **Connect to Git** → elegí el repo.
3. Configuración de build:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `frontend`
4. Deploy. Cloudflare lee `frontend/_headers` automáticamente.
5. **Custom domains** → agregá `francodigitalstudio.com` y `www.francodigitalstudio.com`.

---

## Opción B — Netlify

1. Repo en GitHub/GitLab.
2. Netlify → **Add new site** → **Import an existing project** → elegí el repo.
3. Netlify detecta `netlify.toml` (build `npm run build`, publish `frontend`). Deploy.
4. **Domain settings** → agregá el dominio y seguí las instrucciones de DNS.
5. `frontend/_headers` se aplica solo.

Alternativa sin Git: `npm run build` y arrastrá la carpeta `frontend/` a
<https://app.netlify.com/drop>.

---

## Opción C — Vercel

1. Repo en GitHub/GitLab.
2. Vercel → **Add New** → **Project** → importá el repo.
3. Vercel usa `vercel.json` (build `npm run build`, output `frontend`). Deploy.
4. **Settings → Domains** → agregá el dominio.

---

## Después de publicar

- Actualizá si hace falta las URLs absolutas que apuntan a `https://francodigitalstudio.com/`:
  - `frontend/index.html` (canonical, Open Graph, Twitter, JSON-LD)
  - `frontend/sitemap.xml`
  - `frontend/robots.txt`
- Corré **Lighthouse** (DevTools → Lighthouse) sobre la URL de producción y
  revisá Performance / SEO / Accesibilidad / Best Practices.
- Registrá el sitio en **Google Search Console** y enviá `sitemap.xml`.

---

## Analítica (Umami Cloud)

El sitio ya trae el script de Umami y el registro de clics a WhatsApp. Umami no
usa cookies, así que no hace falta banner de consentimiento. Para activarlo:

1. Creá una cuenta gratis en <https://cloud.umami.is>.
2. **Settings → Websites → Add website**: nombre «FRANCO — Digital Studio»,
   dominio `francodigitalstudio.com`.
3. Copiá el **Website ID** y pegalo en lugar de `PEGAR-ID-DE-UMAMI` en
   `frontend/index.html` y `frontend/404.html`.
4. Publicá. Desde localhost no se cuenta nada (`data-domains`), así que se prueba
   en producción: tocá un botón de WhatsApp y mirá **Events** en Umami.

### Qué se mide

Cada clic a WhatsApp manda el evento `whatsapp` con el dato `ubicacion`:

| Ubicación | Botón |
|---|---|
| `hero` | Botón verde del hero |
| `servicio-landing`, `servicio-corporativo`, `servicio-sistema`, `servicio-integracion`, `servicio-seo`, `servicio-publicacion` | «Consultar por este servicio» de cada servicio |
| `proceso` | Botón al final de Proceso |
| `proyecto-wicomm`, `proyecto-nova`, `proyecto-elite-gym`, `proyecto-restaurant` | «Quiero algo así» de cada proyecto |
| `nosotros` | Botón de Nosotros |
| `contacto-formulario` | Envío del formulario (también manda `tipo`: el tipo de proyecto elegido) |
| `contacto-telefono` | Número en «Otros canales» de Contacto |
| `footer-boton`, `footer-telefono` | Botón y número del footer |
| `boton-flotante` | Botón flotante |
| `pagina-404` | Botón de la página 404 |

En Umami: **Events → whatsapp → ubicacion** muestra cuántos clics tuvo cada botón.

Para un enlace nuevo a WhatsApp, agregale `data-wa="<ubicación>"`. Sin ese
atributo igual se cuenta, pero como `sin-etiqueta`.
