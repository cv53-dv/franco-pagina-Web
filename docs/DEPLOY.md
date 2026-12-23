# Despliegue

El sitio es estático. Se publica la carpeta `frontend/` después de correr el build
(`npm run build`, que genera `frontend/dist/` y los WebP).

Ya hay configuración lista para las tres plataformas gratuitas más comunes.
Elegí una:

---

## Publicación actual: Cloudflare Workers (23/12/2026)

El sitio quedó publicado como **Worker** (`franco-pagina-web`), conectado al repo:
cada push a `main` corre `npm run build` y después `npx wrangler deploy`.

- Configuración: `wrangler.jsonc` (publica `frontend/` y usa `404.html` para
  las direcciones que no existen). `frontend/.assetsignore` deja afuera `css/`,
  `js/` y los `.map`. `frontend/_headers` se aplica igual que en Pages.
- Dirección de prueba: `https://franco-pagina-web.cv5358821.workers.dev`.
- Dominio: en el Worker → **Settings → Domains & Routes → Add → Custom domain** →
  `francodigitalstudio.com`. Para `www`, igual que abajo: registro DNS con proxy +
  Redirect Rule «Redirect from WWW to root».
- Si un build falla, sigue publicada la versión anterior.

## Opción A — Cloudflare Pages (alternativa)

El dominio `francodigitalstudio.com` se compró en Cloudflare el 23/12/2026.
El hosting de Pages es gratis para este sitio porque es 100% estático.

### 1. Crear el proyecto

1. Panel de Cloudflare → **Workers & Pages** → **Create** (o **Create application**).
2. Elegí **Pages** (no Workers). Si el asistente abre Workers, buscá el enlace
   «¿Querés usar Pages?» / *Looking to deploy Pages?*.
3. **Connect to Git** → autorizá a Cloudflare en GitHub **solo para el repo
   `franco-pagina-Web`** → elegí el repo y la rama `main`.
4. Configuración de build:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `frontend`
   - La versión de Node sale de `.node-version` (24). No hace falta `NODE_VERSION`.
5. **Save and Deploy**. Queda publicado en `<proyecto>.pages.dev`: revisalo ahí
   antes de conectar el dominio. Cloudflare lee `frontend/_headers` solo.

Desde ahí, cada `git push` a `main` vuelve a publicar el sitio.

### 2. Conectar el dominio

1. En el proyecto → **Custom domains** → **Set up a custom domain** →
   `francodigitalstudio.com` (sin www). Como el dominio está en la misma cuenta,
   Cloudflare crea el registro DNS y el certificado https solo.
2. **www → sin www:** no agregues `www` como dominio del proyecto. En cambio:
   - **DNS → Records → Add record:** tipo `CNAME`, nombre `www`, destino
     `francodigitalstudio.com`, **Proxied** (nube naranja).
   - **Rules → Redirect Rules → Create rule → plantilla «Redirect from WWW to root»**,
     con código **301** y conservando la ruta.

### 3. Correo `soporte@`

**Email → Email Routing → Get started**: dirección `soporte`, destino tu correo
personal (hay que confirmarlo desde el mail que manda Cloudflare). Cloudflare
agrega los registros MX solo. Solo reenvía: para responder *como* `soporte@`
hace falta una casilla real (Google Workspace, Zoho, etc.).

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
| `hero` | Botón verde del inicio |
| `precios-videollamada` | «Agendar una videollamada» (clientes fuera de Paraguay) en Precios |
| `presentacion` | «Quiero un sistema así» dentro de las presentaciones de sistemas |
| `sobre-mi` | Botón de Sobre mí |
| `contacto-formulario` | Envío del formulario (también manda `tipo`: el tipo de proyecto elegido) |
| `contacto-videollamada` | «Agendar videollamada» en Contacto |
| `contacto-datos` | Número de WhatsApp en Contacto |
| `footer` | Botón del pie de página |
| `pagina-404` | Botón de la página 404 |

En Umami: **Events → whatsapp → ubicacion** muestra cuántos clics tuvo cada botón.

Para un enlace nuevo a WhatsApp, agregale `data-ubicacion="<ubicación>"`. Sin ese
atributo igual se cuenta, pero como `sin-etiqueta`. No uses `data-wa` para esto:
ese atributo elige el mensaje prellenado según la región (`js/idioma-region.js`).
