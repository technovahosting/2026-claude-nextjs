# Curso de Next.js con un agente de IA — guía para Claude

Curso en español para aprender Next.js (React, App Router) trabajando con un agente de IA (Claude Code).
Para personas que saben HTML y algo de JavaScript, pero no React moderno.

- Responder y escribir el contenido en español, con frases cortas y sin dar nada por sabido.
- **El repositorio es PÚBLICO.** No escribir datos personales, nombres de personas, correos, rutas del equipo,
  nombres de clientes ni claves en ningún archivo, ni en los mensajes de commit.

## Cómo está hecho

| Fuente | Qué es |
|---|---|
| `README.md`, `01-…md` a `08-…md` | Inicio y lecciones (Markdown) |
| `ruta.md`, `chuleta.md`, `recursos.md`, `progreso.md` | Plan semanal con la carga horaria, resumen, enlaces y casillas de avance |
| `ejercicios/` | Código de ejemplo que acompaña las lecciones. Es una aplicación mínima de notas, sin `package.json`: se copia sobre un proyecto creado con `create-next-app` |
| `ejercicios/README.md` | Guía de los ejercicios. Es el inicio de la página «Ejercicios» |
| `generar_html.py` | Plantilla, estilos y menú; une todo en `index.html` (un solo archivo generado: no se edita a mano) |
| `voz.js`, `narracion.js` | Narración guiada (atrás, pausa, adelante). Usa el audio grabado de `audio/` si existe y el texto no cambió; si no, la voz del navegador |
| `generar_audio.py`, `audio/` | Graba la narración con edge-tts (envía el texto de las lecciones a ese servicio) y avisa si un capítulo pasa de 6 minutos. `.cache-voz/` no se versiona |
| `capitulos.py`, `capitulos.js`, `examenes.json` | Capítulos de unos 5 minutos: cada lección se parte donde tenga `<!-- capitulo -->` (`leccion2`, `leccion2-2`…). Cada capítulo lleva arriba «Escuchar el capítulo» y «Música de fondo», y al final el examen de `examenes.json` (3 preguntas con `repaso`: título de la parte que lo explica). El siguiente capítulo no se abre hasta acertarlas todas. `capitulos.js` es el mismo archivo en todos los cursos |
| `musica.js`, `musica/` | Música opcional: pistas libres (CC BY 4.0, ver `musica/CREDITOS.md`), música generada o YouTube |
| `estudio.js` | Temporizador de estudio (botón «Estudiar»): bloques de 25, 30 o 45 minutos |
| `practica/` | Proyectos de quien estudia. No se versiona |

## Reglas

- Capítulos: unos 5 minutos narrados cada uno. Si uno baja de 4 minutos, ampliar la explicación; si pasa de 6 (lo avisan
  `generar_html.py` y `generar_audio.py`), agregar una marca `<!-- capitulo -->`
  antes de un `##` y escribir el examen del capítulo nuevo en `examenes.json`. Cada `repaso` debe ser el comienzo
  de un título de ese capítulo. Las preguntas salen solo del texto del capítulo. Probar en Chrome sin ventana:
  candado, repaso al fallar, desbloqueo y audio grabado.
- Después de cambiar un `.md` o un archivo de `ejercicios/`: `python generar_html.py` y subir también `index.html`
  (`pip install -r requirements.txt` la primera vez).
- Añadir una página: agregarla a `PAGINAS` en `generar_html.py`. Añadir un archivo de ejercicio: agregarlo a `EJERCICIOS`.
- La página viene de la misma plantilla que los otros cursos de la serie (mismos guiones; claves de guardado `nextjs` y `nextjs-…`).
  Probarla en celular, en modo oscuro y con Chrome sin ventana (`--headless=new --dump-dom` sobre `index.html`).
- Solo música con licencia libre en `musica/`.
- Estructura fija de cada lección: qué es, ejemplo mínimo, «pídeselo al agente», «revisa lo que hizo», práctica y «listo cuando…».
- Si cambia el tiempo de una lección, actualizar las tablas de carga horaria de `README.md` y de `ruta.md`. Deben sumar lo mismo.

## Reglas sobre el contenido técnico

- **No inventar API.** Antes de escribir o cambiar una API, una orden o un comportamiento de Next.js o de React,
  comprobarlo en nextjs.org/docs o en react.dev. Si no se puede confirmar, decirlo en el texto: «compruébalo en la documentación».
- Next.js cambia cada pocos meses. Al actualizar el curso, revisar primero la tabla «Datos comprobados» de `recursos.md`
  y la tabla de versiones de `README.md`.
- El curso está escrito para Next.js 16.5 con las opciones recomendadas de `create-next-app`: TypeScript, Tailwind,
  sin carpeta `src/`, alias `@/` y **Cache Components activado**. Los ejemplos de caché usan `'use cache'`, `cacheLife`,
  `cacheTag`, `updateTag` y `<Suspense>`, no el modelo anterior.
- El código de `ejercicios/` es material de estudio: corto, legible, comentado en español y sin dependencias extra.
  La validación es una función propia (`lib/validar.ts`) a propósito.
- En este repositorio no se ejecuta `npx create-next-app` ni `npm install`. Solo `ejercicios/lib/validar.ts` se probó
  (con Node.js). El resto de `ejercicios/` y el `Dockerfile` están pendientes de probar dentro de un proyecto real:
  cuando se prueben, quitar los avisos de `ejercicios/README.md`, de `README.md` y de la lección 8.
- Los ejercicios no tienen autenticación. Los comentarios lo dicen donde haría falta. No quitarlos.

## Perfil del estudiante (`perfil.js`)

`perfil.js` es el mismo archivo en todos los cursos (cuántica, Docker, Agentes, Laravel, Next.js, Rust e inglés).
La primera vez pregunta nombre, correo y trato (masculino, femenino o neutro) y lo guarda **solo en el
navegador** (`localStorage` "cursos-perfil", compartido por todos los cursos del sitio); no se envía a ningún lado.
`capitulos.js` lo usa para hablar al estudiante por su nombre ("¡Capítulo aprobado, David!") y para el botón
"Mi progreso" (resumen para copiar o enviar al correo o por WhatsApp). La narración grabada no dice el nombre:
es la misma para todos. Si se cambia `perfil.js`, copiarlo igual a todos los cursos.
