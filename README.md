# Obra.do

Guía dominicana de construcción en HTML, CSS y JavaScript, sin dependencias ni servidor de aplicación. La lista de trabajo se guarda solo en el navegador; el ejemplo de presupuesto y recepción no envía datos. No coloques expedientes reales ni datos privados en el repositorio.

## Cloudflare Pages desde GitHub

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

Si el proyecto existente usa `exit 0` y salida `.`, seguirá funcionando: los archivos públicos permanecen en la raíz. Para migrar manualmente, cambia **Build command** y **Build output directory** juntos a los valores de la tabla y lanza un despliegue; no hace falta crear otro proyecto ni cambiar DNS.

## Prueba rápida

- `node scripts/build.cjs` desde la raíz genera `dist` con solo `index.html`, `404.html` y `_headers`; GitHub Actions usa el mismo comando.
- `node tests.cjs` desde la raíz: enlaces internos, persistencia y reinicio, totales, validación y decisiones de recepción.
- En el sitio publicado, marca una tarea y recarga. El ejemplo inicial muestra RD$100,000 presupuestados, RD$60,000 certificados y RD$45,000 pagados. Prueba los tres estados de la ficha y abre una ruta inexistente: debe mostrarse la página 404.
- Para una comprobación HTTP, `curl -I "$BASE_URL/"` (200 y `X-Content-Type-Options: nosniff`) y `curl -I "$BASE_URL/no-existe"` (404). Usa la URL asignada a tu despliegue.

[Documentación de HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Integración Git](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/)
