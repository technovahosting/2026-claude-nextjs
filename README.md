# Curso: Next.js con un agente de IA

**Versión web, más cómoda de leer:** <https://technovahosting.github.io/2026-claude-nextjs/>

Curso práctico en español para aprender **Next.js** (React, App Router) trabajando junto a un
**agente de IA** (Claude Code). El agente escribe mucho del código. Tú aprendes a **pedir bien** y a **revisar bien**.

Es para ti si sabes HTML y algo de JavaScript, pero no React moderno.
No hace falta saber TypeScript: se explica lo mínimo cuando aparece.

## Leerlo como página

Abre `index.html` en el navegador. Tiene todas las lecciones, **narración guiada** (te lee la página en voz alta),
música de fondo opcional y un temporizador de estudio. Funciona sin internet.

Cada lección está partida en **capítulos de unos 4 minutos**. Cada capítulo se puede escuchar con voz grabada
y termina con un examen de 3 preguntas: el siguiente capítulo se abre al acertarlas todas. Si fallas, el botón
«Repasar» te lleva a la parte que lo explica.

## La idea en una frase

Next.js es un marco de trabajo para hacer sitios y aplicaciones web con React.
Las páginas se arman **en el servidor** y solo se envía al navegador el JavaScript que hace falta.

```
tú pides  →  el agente lee la documentación y escribe  →  tú revisas  →  tú pruebas  →  se guarda
   ↑ pedido claro y pequeño                              ↑ lista corta de comprobación
```

En cada lección hay cinco partes: **qué es**, **ejemplo mínimo**, **pídeselo al agente**,
**revisa lo que hizo** y **listo cuando…**

## Versiones que usa el curso

Comprobado en la documentación oficial en diciembre de 2026:

| Qué | Versión |
|---|---|
| Next.js | 16.5 (publicada el 2 de diciembre de 2026) |
| React | 19.3 |
| Node.js | 20.9 como mínimo para Next.js. Para las pruebas con Vitest, la documentación pide Node.js 24.15 o posterior |

Next.js cambia rápido. Si lees esto más adelante, mira primero la [página de instalación](https://nextjs.org/docs/app/getting-started/installation).

## Lecciones

| # | Lección | Qué aprendes | Leer | Practicar |
|---|---|---|---|---|
| 1 | [Por qué Next.js y lo justo de React](01-por-que-y-react.md) | Componentes, props, estado. Por qué aprenderlo ahora | 45 min | 2 h |
| 2 | [Crear el proyecto con el agente](02-crear-el-proyecto.md) | `create-next-app`, carpetas, `AGENTS.md`, cómo pedir | 45 min | 2 h |
| 3 | [App Router: páginas y layouts](03-app-router.md) | Carpetas que son rutas, `page`, `layout`, enlaces | 45 min | 2 h |
| 4 | [Servidor y cliente](04-servidor-y-cliente.md) | Qué corre dónde y cuándo usar `'use client'` | 45 min | 2 h |
| 5 | [Datos y caché](05-datos-y-cache.md) | Leer datos, `<Suspense>`, `'use cache'` | 45 min | 2 h |
| 6 | [Server Actions y formularios](06-acciones-y-formularios.md) | Guardar datos, validar, mostrar errores | 45 min | 2 h |
| 7 | [Route handlers, estilos y acceso](07-rutas-estilos-acceso.md) | Responder JSON, Tailwind, opciones de autenticación | 45 min | 2 h |
| 8 | [Pruebas y despliegue](08-pruebas-y-despliegue.md) | Vitest, Node.js, Docker y plataformas | 45 min | 2 h |

Además: [ruta semana a semana](ruta.md), [chuleta](chuleta.md), [ejercicios](ejercicios/README.md),
[recursos](recursos.md) y [progreso](progreso.md).

## Carga horaria

**Total: 28 horas en 5 semanas.** Unas 6 horas por semana, en sesiones de 30 a 45 minutos.

| Semana | Contenido | Leer | Practicar | Repasar | Total |
|---|---|---|---|---|---|
| 1 | Lecciones 1 y 2 | 1 h 30 | 4 h | 30 min | 6 h |
| 2 | Lecciones 3 y 4 | 1 h 30 | 4 h | 30 min | 6 h |
| 3 | Lecciones 5 y 6 | 1 h 30 | 4 h | 30 min | 6 h |
| 4 | Lecciones 7 y 8 | 1 h 30 | 4 h | 30 min | 6 h |
| 5 | Proyecto final | — | 3 h 30 | 30 min | 4 h |
| | **Total** | **6 h** | **19 h 30** | **2 h 30** | **28 h** |

Por qué está repartido así:

- **Más hacer que leer.** Siete de cada diez horas son de práctica. Leer da la sensación de saber. Escribir lo demuestra.
- **Sesiones cortas.** Entre 30 y 45 minutos, con una sola meta. Ocho o nueve por semana. Es mejor que una tarde entera.
- **Repaso sin mirar.** Al empezar cada sesión, cinco minutos: escribe de memoria lo de la sesión anterior. Después compara.
- **Espaciado.** Cada semana se vuelve a usar lo de las anteriores. El proyecto final lo junta todo.

Si ya conoces React, la semana 1 te toma la mitad. Si nunca usaste la terminal, súmale dos horas.
Son tiempos estimados: anota los tuyos en [progreso](progreso.md).

## Qué hay en el repositorio

| Carpeta o archivo | Qué es |
|---|---|
| `01-…md` a `08-…md` | Las lecciones |
| `ruta.md`, `chuleta.md`, `recursos.md`, `progreso.md` | Plan, resumen, enlaces y casillas de avance |
| `ejercicios/` | Código de ejemplo: páginas, datos, formulario, route handler, pruebas y Dockerfile |
| `practica/` | Aquí creas tus proyectos. No se sube al repositorio |
| `index.html` | La página con todo. Se genera con `python generar_html.py` |

## Empezar en 10 minutos

1. Comprueba que tienes Node.js: `node --version`. Debe decir 20.9 o más. Lo ideal es la versión 24.
2. Lee la [lección 1](01-por-que-y-react.md).
3. En la [lección 2](02-crear-el-proyecto.md) creas el proyecto y ves tu primera página.

## Estado

Primera versión (diciembre de 2026). Los datos de versiones y las API se comprobaron en la documentación oficial.
El código de `ejercicios/` todavía no se ejecutó dentro de un proyecto real: está indicado en su página.
