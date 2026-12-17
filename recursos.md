# Recursos

Documentación oficial. Todos los enlaces se abrieron en diciembre de 2026, salvo los que dicen lo contrario.

Regla del curso: **si un tutorial y la documentación no coinciden, gana la documentación.**

## Next.js

| Tema | Enlace | Lección |
|---|---|---|
| Instalación y `create-next-app` | [nextjs.org/docs/app/getting-started/installation](https://nextjs.org/docs/app/getting-started/installation) | 2 |
| Layouts y páginas | [nextjs.org/docs/app/getting-started/layouts-and-pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) | 3 |
| Componentes de servidor y de cliente | [nextjs.org/docs/app/getting-started/server-and-client-components](https://nextjs.org/docs/app/getting-started/server-and-client-components) | 4 |
| Obtener datos | [nextjs.org/docs/app/getting-started/fetching-data](https://nextjs.org/docs/app/getting-started/fetching-data) | 5 |
| Caché | [nextjs.org/docs/app/getting-started/caching](https://nextjs.org/docs/app/getting-started/caching) | 5 |
| Revalidar | [nextjs.org/docs/app/getting-started/revalidating](https://nextjs.org/docs/app/getting-started/revalidating) | 5 y 6 |
| Cambiar datos (Server Functions) | [nextjs.org/docs/app/getting-started/mutating-data](https://nextjs.org/docs/app/getting-started/mutating-data) | 6 |
| Formularios | [nextjs.org/docs/app/guides/forms](https://nextjs.org/docs/app/guides/forms) | 6 |
| Route handlers | [nextjs.org/docs/app/getting-started/route-handlers](https://nextjs.org/docs/app/getting-started/route-handlers) | 7 |
| CSS y Tailwind | [nextjs.org/docs/app/getting-started/css](https://nextjs.org/docs/app/getting-started/css) | 7 |
| Autenticación | [nextjs.org/docs/app/guides/authentication](https://nextjs.org/docs/app/guides/authentication) | 7 |
| Pruebas con Vitest | [nextjs.org/docs/app/guides/testing/vitest](https://nextjs.org/docs/app/guides/testing/vitest) | 8 |
| Desplegar | [nextjs.org/docs/app/getting-started/deploying](https://nextjs.org/docs/app/getting-started/deploying) | 8 |
| Alojamiento propio | [nextjs.org/docs/app/guides/self-hosting](https://nextjs.org/docs/app/guides/self-hosting) | 8 |
| Trabajar con agentes de IA | [nextjs.org/docs/app/guides/ai-agents](https://nextjs.org/docs/app/guides/ai-agents) | 2 |
| Novedades y versiones | [nextjs.org/blog](https://nextjs.org/blog) | 1 |
| Next.js 16.5 | [nextjs.org/blog/next-16-5](https://nextjs.org/blog/next-16-5) | 1 |

La documentación está en inglés. Si te cuesta, pídele al agente que te resuma una página en español
y que te diga qué página fue.

Dentro de tu proyecto hay una copia de la documentación de tu versión exacta: `node_modules/next/dist/docs/`.
Es la que debe leer el agente.

## React

| Tema | Enlace |
|---|---|
| Inicio rápido, con editor en la página | [react.dev/learn](https://react.dev/learn) |
| Versiones | [react.dev/versions](https://react.dev/versions) |
| `useState` | [react.dev/reference/react/useState](https://react.dev/reference/react/useState) |
| `useActionState` | [react.dev/reference/react/useActionState](https://react.dev/reference/react/useActionState) |
| `<Suspense>` | [react.dev/reference/react/Suspense](https://react.dev/reference/react/Suspense) |
| Server Functions | [react.dev/reference/rsc/server-functions](https://react.dev/reference/rsc/server-functions) |

Las cuatro últimas direcciones son las que enlaza la documentación de Next.js. No se abrieron una por una al escribir el curso.

## Herramientas

Estas direcciones son las páginas principales de cada herramienta. No se revisó su contenido al escribir el curso.

| Herramienta | Enlace |
|---|---|
| Claude Code | [code.claude.com/docs](https://code.claude.com/docs) |
| Node.js | [nodejs.org](https://nodejs.org/) |
| Tailwind CSS | [tailwindcss.com/docs](https://tailwindcss.com/docs) |
| Vitest | [vitest.dev](https://vitest.dev/) |
| Docker | [docs.docker.com](https://docs.docker.com/) |
| Plantilla oficial de Next.js con Docker | [github.com/vercel/next.js, ejemplo with-docker](https://github.com/vercel/next.js/tree/canary/examples/with-docker) |
| TypeScript | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) |
| Referencia de JavaScript y de la web | [developer.mozilla.org](https://developer.mozilla.org/es/) |

## Datos comprobados para este curso

| Dato | Valor en diciembre de 2026 | Dónde |
|---|---|---|
| Versión estable de Next.js | 16.5, del 2 de diciembre de 2026 | Blog de Next.js |
| Versión de React | 19.3 | react.dev/versions |
| Node.js mínimo | 20.9 | Página de instalación |
| Orden de creación | `npx create-next-app@latest mi-app --yes` | Página de instalación |
| Empaquetador por defecto | Turbopack | Página de instalación |
| `fetch` en caché por defecto | No | Página de obtención de datos |
| Cache Components en proyectos nuevos | Activado con las opciones recomendadas | Páginas de instalación y de caché |
| `params` y `searchParams` | Son promesas | Página de layouts y páginas |
| `updateTag` | Solo en Server Actions | Página de revalidación |

Si alguno ya no coincide con lo que ves en la documentación, la documentación tiene razón: el curso quedó atrás.
