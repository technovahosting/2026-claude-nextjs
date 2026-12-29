# 2. Crear el proyecto con el agente

Tiempo: 45 minutos de lectura y 2 horas de práctica.

## Qué es

`create-next-app` es el programa oficial que crea un proyecto de Next.js listo para usar.
Se ejecuta una vez. Descarga lo necesario y deja una carpeta con todo configurado.

## Qué necesitas

- **Node.js** 20.9 o posterior. Compruébalo con `node --version`. Para las pruebas de la lección 8 conviene la versión 24.
- **Un editor de código.**
- **Claude Code.** Cómo instalarlo está en [su documentación](https://code.claude.com/docs).

## Ejemplo mínimo

Abre la terminal en la carpeta del curso y ejecuta:

```
mkdir practica
cd practica
npx create-next-app@latest mi-app --yes
cd mi-app
npm run dev
```

Abre `http://localhost:3000` en el navegador. Esa es tu primera página.

`--yes` acepta las opciones recomendadas sin preguntar. Según la documentación, hoy son estas:

| Opción | Valor | Qué significa |
|---|---|---|
| TypeScript | sí | Archivos `.ts` y `.tsx` |
| Revisión de código | ESLint | Avisa de errores comunes: `npm run lint` |
| Tailwind CSS | sí | Estilos con clases cortas (lección 7) |
| Carpeta `src/` | no | La carpeta `app/` queda en la raíz |
| App Router | sí | El sistema de rutas de este curso |
| Cache Components | sí | El modelo de caché actual (lección 5) |
| Alias de importación | `@/*` | `@/lib/notas` significa «desde la raíz del proyecto» |
| `AGENTS.md` | sí | Instrucciones para agentes de IA |

Si ejecutas la orden sin `--yes`, pregunta cada cosa. Para este curso, usa las recomendadas.

## Qué carpetas quedan

| Archivo o carpeta | Qué es |
|---|---|
| `app/` | Tus páginas. Cada carpeta es una ruta (lección 3) |
| `app/layout.tsx` | El marco común de todas las páginas |
| `app/page.tsx` | La página de inicio |
| `app/globals.css` | Estilos generales |
| `public/` | Imágenes y archivos que se sirven tal cual |
| `package.json` | Nombre del proyecto, dependencias y órdenes |
| `next.config.ts` | Configuración de Next.js |
| `AGENTS.md` | Reglas para el agente |
| `node_modules/` | Dependencias descargadas. No se edita ni se sube a git |
| `.next/` | Archivos generados. No se edita ni se sube a git |

Hay dos archivos más que conviene conocer. `package-lock.json` anota la versión exacta de cada dependencia:
se sube a git, para que todos instalen lo mismo. `.gitignore` es la lista de lo que git no debe subir,
como `node_modules/`, `.next/` y las variables de entorno locales (lección 4).

## Las órdenes de todos los días

| Orden | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo. Recarga solo al guardar |
| `npm run build` | Construye la versión de producción. Avisa de errores que en desarrollo no ves |
| `npm run start` | Sirve lo construido |
| `npm run lint` | Revisa el código |
| `npx next upgrade` | Actualiza Next.js |

Para detener el servidor: `Ctrl + C` en la terminal.

`npm run dev` y `npm run build` no hacen lo mismo. En desarrollo, Next.js prepara cada página cuando la pides
y muestra los errores sobre la misma página. `build` prepara todo de una vez, optimizado, y revisa los tipos de TypeScript.
Por eso un proyecto que «funciona» en desarrollo puede fallar al construir.

Si el puerto 3000 está ocupado, `npm run dev` usa otro y lo dice en la terminal. Abre la dirección que imprime.

<!-- capitulo -->

## Qué dice AGENTS.md

El archivo que crea `create-next-app` le dice al agente, en resumen:

- esta versión de Next.js puede ser distinta de la que recuerdas;
- antes de escribir código, lee la guía que corresponda en `node_modules/next/dist/docs/`;
- respeta los avisos de funciones obsoletas.

Esto importa mucho. Un modelo de lenguaje aprendió con código de hace meses o años.
Sin esa regla, escribe Next.js antiguo con total seguridad.

Claude Code lee sus instrucciones de un archivo `CLAUDE.md`. Abre el proyecto y mira si existe.
Si no existe, crea uno que remita a `AGENTS.md` y añade tus propias reglas. Por ejemplo:

```
@AGENTS.md

- Responde en español.
- Cambios pequeños: un archivo o una función por pedido.
- Antes de usar una API de Next.js, léela en node_modules/next/dist/docs/ y dime qué archivo leíste.
- No instales dependencias sin preguntarme.
- Después de cada cambio, ejecuta npm run lint.
```

La primera línea importa el otro archivo. Compruébalo en la documentación de Claude Code, por si cambió la forma.

## Cómo pedirle algo al agente

Un buen pedido tiene cuatro partes:

1. **Qué quieres**, en una frase.
2. **Dónde**: el archivo o la ruta.
3. **Límites**: qué no debe tocar.
4. **Cómo sabrás que está bien**: lo que debe verse o pasar.

Mal pedido: «Hazme una página de contacto bonita».

Buen pedido: «Crea la ruta `/contacto` con un título y un párrafo. Solo `app/contacto/page.tsx`.
No instales nada. Debe verse en `http://localhost:3000/contacto`».

Dos costumbres más que ahorran tiempo:

- **Un pedido, un cambio.** Si pides cinco cosas a la vez, el agente toca muchos archivos y no sabrás cuál rompió algo. Pide una, revísala y sigue.
- **Si algo falla, pega el error exacto.** «No funciona» no le dice nada. Copia el mensaje de la terminal o del navegador, y di qué esperabas y qué pasó.

Si el agente se equivoca dos veces en lo mismo, para. Pregúntale qué documentación leyó,
o empieza una conversación nueva con un pedido más pequeño.

Y recuerda: el agente escribe rápido, pero quien decide qué código se queda eres tú.

## Pídeselo al agente

Abre Claude Code dentro de `practica/mi-app` y escribe:

> Lee AGENTS.md. Después explícame, archivo por archivo, qué hay en la raíz de este proyecto y en la carpeta app/.
> Una línea por archivo. No cambies nada.

Y después:

> Cambia app/page.tsx para que muestre solo un título «Mis notas» y un párrafo de bienvenida.
> Quita lo que sobre. No toques otros archivos. Dime qué guía de node_modules/next/dist/docs/ consultaste.

## Revisa lo que hizo

- ¿Cambió solo el archivo que pediste? Míralo con `git status` y `git diff`.
- ¿Dijo qué documentación leyó? Si no, pregúntaselo.
- ¿La página se ve en el navegador sin errores? Mira también la terminal donde corre `npm run dev`.
- ¿Entiendes cada línea que quedó? Si no, pídele que te la explique. No aceptes lo que no entiendes.

## Práctica

1. Crea el proyecto y ábrelo en el navegador.
2. Cambia a mano un texto de `app/page.tsx`. Guarda. Mira cómo se actualiza solo.
3. Rompe algo a propósito: borra una etiqueta de cierre. Lee el error. Arréglalo.
4. Haz los dos pedidos al agente y pasa la lista de revisión.
5. Ejecuta `npm run build`. Lee lo que imprime. Guarda el resultado en tus notas.

## Listo cuando…

- Creas un proyecto y lo arrancas sin mirar la lección.
- Dices para qué sirven `app/`, `public/`, `package.json` y `AGENTS.md`.
- Hiciste un pedido con las cuatro partes y revisaste el cambio con `git diff`.

Siguiente: [3. App Router: páginas y layouts](03-app-router.md)
