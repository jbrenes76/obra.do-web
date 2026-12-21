# Obra.do

Guía dominicana de construcción en HTML, CSS y JavaScript, sin dependencias ni servidor de aplicación. La lista de trabajo se guarda solo en el navegador; el ejemplo de presupuesto y recepción no envía datos. No coloques expedientes reales ni datos privados en el repositorio.

## Cloudflare Workers desde GitHub

El Worker estático está configurado en `wrangler.jsonc`, con nombre sugerido `obra-do-web` y archivos autorizados en `dist`. En el Worker existente, selecciona el repositorio y la rama `main`. Si el nombre del Worker existente difiere, usa su nombre real con `--name` en el comando de deploy. No se declaran rutas ni dominios personalizados en el repo: se conservan los que hayas configurado en el panel.

| Campo | Valor |
| --- | --- |
| Build command | dejar en blanco: `wrangler deploy` ejecuta el build del repo |
| Deploy command | `npx wrangler deploy` |
| Directorio raíz | por defecto |

[Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).

## Alternativa: Cloudflare Pages desde GitHub

Para una instalación nueva se recomienda publicar solo los archivos autorizados en `dist`, no la raíz completa.

En **Workers & Pages → Create application → Continue to Pages → Import an existing Git repository**, elige `jbrenes76/obra.do-web`. Si ya existe un proyecto Pages conectado a este repositorio, usa **Settings → Builds & deployments**; no crees otro.

| Campo | Valor |
| --- | --- |
| Nombre sugerido | `obra-do-web` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `node scripts/build.cjs` (pruebas y copia de archivos públicos) |
| Root directory | dejar por defecto (raíz del repositorio) |
| Build output directory | `dist` |
| Environment variables | ninguna |

Selecciona **Save and Deploy** (o redeploy del proyecto existente). Visita la URL que Cloudflare muestre en **Deployments**; no des por hecho el subdominio. Tras comprobar el despliegue, **Custom domains → Set up a domain** permite asociar `obra.do` en el proyecto correcto; confirma el estado **Active** antes de darlo por enlazado. No hace falta cambiar DNS para probar la URL de Pages. Los pushes a `main` originan despliegues de producción mientras esté activa la integración.

Las guías, plantillas y el sitemap se generan durante el build: servir la raíz directamente deja fuera esas rutas. Si Pages todavía apunta a la raíz, configura el comando de build y el directorio de salida de la tabla antes de desplegar.

## Prueba rápida

- `node scripts/build.cjs` desde la raíz genera `dist` con la portada, la guía de empresa, siete guías de obra, recursos descargables, sitemap, brandbook y la 404; GitHub Actions usa el mismo comando.
- `node tests.cjs` desde la raíz: enlaces internos, persistencia y reinicio, totales, validación y decisiones de recepción.
- En el sitio publicado, marca una tarea y recarga. El ejemplo inicial muestra RD$100,000 presupuestados, RD$60,000 certificados y RD$45,000 pagados. Prueba los tres estados de la ficha y abre una ruta inexistente: debe mostrarse la página 404.
- Para una comprobación HTTP, `curl -I "$BASE_URL/"` (200 y `X-Content-Type-Options: nosniff`) y `curl -I "$BASE_URL/no-existe"` (404). Usa la URL asignada a tu despliegue.

[Documentación de HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Integración Git](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Mantener la guía

Edita los procedimientos, ejemplos y enlaces oficiales en `scripts/guides.cjs`. Las guías se publican en `/etapas/`; los modelos descargables, en `/recursos/`. El brandbook vive en `/brandbook/`, sin enlace ni entrada en el sitemap. `dist/` es generado y no se versiona.

### Lab y Brandbook

Reservamos `/brandbook/` para la identidad del sitio y `/lab/` para probar herramientas antes de incorporarlas a las guías. Las dos rutas son públicas, sin enlaces desde la navegación ni entradas en el sitemap y con `noindex`. Usa solo ejemplos que se puedan publicar.

El primer experimento combina el procedimiento de presupuesto con un prompt breve que pide los datos faltantes. Para añadir otro, edita `scripts/lab.cjs` y usa `promptBlock` con un identificador único. El selector de `lab/prompt.js` trabaja con cada bloque de forma independiente. El texto se edita en el navegador y solo se comparte con el destino al abrir el enlace o al pegarlo en el chat. Evita datos sensibles en enlaces y en el portapapeles.

### Permisos por demarcación

El índice /permisos/ se genera desde scripts/permits.cjs. Agrega fichas por provincia o demarcación, municipio y tipo de obra, sin extender los requisitos de una jurisdicción a otra. Registra la fecha de consulta y el enlace primario de cada ficha; separa requisitos publicados, pasos orientativos y vacíos de información. Confirma montos, plazos y vigencia antes de publicarlos. Las casillas son para consulta o impresión y no se guardan.
