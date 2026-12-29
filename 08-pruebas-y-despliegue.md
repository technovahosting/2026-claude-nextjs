# 8. Pruebas y despliegue

Tiempo: 45 minutos de lectura y 2 horas de práctica.

## Parte A: pruebas

### Qué es

Una **prueba** es un programa pequeño que comprueba que otro hace lo que debe.
Cuando un agente escribe el código, las pruebas son tu red: te dicen si el último cambio rompió algo.

Este curso usa **Vitest**, una de las herramientas que documenta Next.js.

### Instalarlo

Esta es la orden de la guía oficial. Compruébala allí antes de ejecutarla, porque los paquetes cambian:

```
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom vite-tsconfig-paths @types/node@24
```

La guía pide Node.js 24.15 o posterior para estas versiones.

Qué hace cada paquete: `vitest` ejecuta las pruebas; `@vitejs/plugin-react` le enseña a leer JSX;
`jsdom` imita un navegador dentro de Node.js; los dos de `@testing-library` dibujan componentes y buscan lo que se ve;
`vite-tsconfig-paths` entiende el alias `@/`; y `@types/node` trae los tipos de Node.js para TypeScript.
`-D` los instala solo para desarrollo: no van en la aplicación publicada.

Después:

1. Copia `ejercicios/vitest.config.mts` a la raíz de tu proyecto.
2. En `package.json`, dentro de `"scripts"`, agrega `"test": "vitest"`.
3. Ejecuta `npm run test`. Se queda vigilando: al guardar un archivo, repite las pruebas.

Las pruebas van en la carpeta `__tests__/` o junto al archivo que prueban, con `.test.ts` o `.test.tsx` en el nombre.
Vitest las encuentra solas.

### Ejemplo mínimo

```ts
// __tests__/validar.test.ts
import { expect, test } from 'vitest'
import { validarNota } from '../lib/validar'

test('rechaza un título corto', () => {
  const { errores } = validarNota('ab', 'Texto')
  expect(errores.titulo).toBeDefined()
})
```

Se lee así: «espero que `errores.titulo` exista».

Casi todas las pruebas siguen tres pasos: **preparar**, **actuar** y **comprobar**.
En la de arriba, preparar es elegir los datos, actuar es llamar a `validarNota` y comprobar es el `expect`.

Las comprobaciones más usadas:

| Escribes | Comprueba que… |
|---|---|
| `expect(x).toBe(3)` | `x` es exactamente 3 |
| `expect(lista).toEqual(['a'])` | tiene el mismo contenido, aunque sea otro objeto |
| `expect(x).toBeDefined()` | `x` existe |
| `expect(x).toBeUndefined()` | `x` no existe |

### Una prueba de componente

`ejercicios/__tests__/contador.test.tsx` dibuja el contador, busca el botón y le hace clic:

```tsx
render(<Contador paso={2} />)
fireEvent.click(screen.getByRole('button', { name: 'Sumar 2' }))
expect(screen.getByText('2 clic')).toBeDefined()
```

Busca los elementos como lo haría una persona: por su texto o por lo que son, un botón.
No por clases de CSS, que cambian cada vez que alguien toca el diseño.

### Qué probar y con qué

| Qué | Cómo | Ejemplo |
|---|---|---|
| Funciones sin Next.js (validar, calcular) | Prueba directa. Lo más fácil y lo más útil | `__tests__/validar.test.ts` |
| Componentes de cliente | Se dibujan, se hace clic, se mira el resultado | `__tests__/contador.test.tsx` |
| Componentes de servidor `async` | Vitest todavía no los admite, según la guía | Pruebas de extremo a extremo |
| El recorrido completo | Un navegador automático. Mira las guías de pruebas de la documentación | No se cubre aquí |

Consecuencia práctica: **saca la lógica a funciones simples** en `lib/`. Lo que no depende de Next.js se prueba en segundos.

### Las pruebas y el agente

Una prueba vale si falla cuando el código está mal. Por eso, cuando el agente escriba una prueba nueva,
rompe a propósito el código y mira que falle. Si sigue pasando, no comprueba nada.

Y vigila la trampa más común: ante una prueba que falla, un agente puede cambiar la prueba en vez de arreglar el código.
Pídele siempre que te explique la causa antes de tocar nada.

<!-- capitulo -->

## Parte B: despliegue

### Qué es

**Desplegar** es poner la aplicación en un servidor para que otras personas la usen.

Antes de desplegar, siempre:

```
npm run lint
npm run test
npm run build
```

Si `npm run build` falla en tu equipo, fallará en el servidor.

### Desarrollo y producción no son iguales

| | Desarrollo: `npm run dev` | Producción: `npm run build` y `npm run start` |
|---|---|---|
| Páginas | Se preparan cuando las pides | Se preparan antes, optimizadas |
| Errores | Aparecen en una ventana sobre la página | Van a la terminal; la persona ve una página de error |
| Velocidad | Más lento | Rápido |
| Caché | Puede comportarse distinto | La de verdad |

Por eso, antes de publicar, usa la aplicación un rato en modo producción en tu propio equipo.

### Las opciones

| Opción | Qué admite | Para quién |
|---|---|---|
| Servidor de Node.js | Todo | Tienes un servidor propio |
| Contenedor de Docker | Todo | Quieres el mismo paquete en cualquier servidor o nube |
| Exportación estática | Limitado: nada que necesite servidor | Sitios solo de contenido |
| Plataformas con adaptador | Depende de la plataforma | No quieres administrar servidores |

### Opción propia 1: Node.js

En el servidor, con el código ya copiado:

```
npm ci
npm run build
npm run start
```

`npm run start` arranca el servidor de producción. La documentación recomienda poner delante un proxy inverso, como nginx,
y no exponer Next.js directamente a internet. Necesitas además algo que mantenga el proceso encendido y lo reinicie si se cae.

### Opción propia 2: Docker

Un **Dockerfile** es la receta para construir una imagen con tu aplicación dentro.
En `ejercicios/Dockerfile` hay una versión corta y fácil de leer. Se usa así:

```
docker build -t mi-app .
docker run -p 3000:3000 mi-app
```

La [plantilla oficial](https://github.com/vercel/next.js/tree/canary/examples/with-docker) usa la opción `output: "standalone"`.
Para producción, parte de esa.

El Dockerfile del curso no se probó: constrúyelo y revísalo con el agente.

### Plataformas

Hay plataformas que construyen y publican el proyecto cada vez que subes cambios a git.
Vercel es la empresa que hace Next.js. Otras plataformas funcionan mediante **adaptadores**.
Antes de elegir, mira en la documentación qué funciones admite cada una.

### Lo que cambia al salir de tu equipo

- **Variables de entorno.** `.env.local` no se sube. Configura cada variable en el servidor o en la plataforma.
- **Las `NEXT_PUBLIC_` se fijan al construir.** Si cambian, hay que volver a construir.
- **El disco puede no conservarse.** En contenedores y plataformas, lo que escribes en archivos puede perderse al reiniciar. El `datos/notas.json` del curso solo sirve para practicar: usa una base de datos.
- **Varias copias del servidor.** La caché vive en la memoria y el disco de cada copia. Con más de una, hay que configurar una caché compartida. Mira la guía de alojamiento propio.
- **Actualizaciones de seguridad.** Next.js publica correcciones de seguridad con frecuencia. Actualiza con `npx next upgrade` y vuelve a desplegar.
- **Registros.** En el servidor no tienes la terminal delante. Lo que escribe `console.log` en el servidor va a los registros del proceso o de la plataforma. Aprende dónde mirarlos antes de necesitarlos.
- **HTTPS.** Publica siempre con HTTPS. El proxy inverso o la plataforma se encargan del certificado.

<!-- capitulo -->

## Pídeselo al agente

> Lee la guía de pruebas con Vitest en node_modules/next/dist/docs/. Dime qué paquetes hay que instalar y espera mi permiso.
> Después escribe pruebas para lib/validar.ts: un caso correcto, título corto, texto vacío y un valor que no es texto.
> Ejecuta las pruebas y pégame la salida completa. Si alguna falla, no cambies la prueba para que pase: explícame la causa.

Y para el despliegue:

> Lee la guía de despliegue y la de alojamiento propio en node_modules/next/dist/docs/.
> Revisa el Dockerfile de este proyecto contra la plantilla oficial with-docker.
> Dime qué le falta para producción. No lo cambies todavía.

## Revisa lo que hizo

- ¿Pidió permiso antes de instalar?
- ¿Las pruebas comprueban algo de verdad? Rompe a propósito `validar.ts`: alguna prueba debe fallar. Si ninguna falla, no sirven.
- ¿Pegó la salida real de las pruebas, o solo dijo «todas pasan»? Ejecútalas tú.
- ¿Cambió una prueba para que pasara, en vez de arreglar el código?
- En el Dockerfile: ¿hay `.dockerignore` con `node_modules` y `.next`? ¿Algún secreto copiado dentro de la imagen?
- ¿`npm run build` termina sin errores?

## Práctica

1. De memoria: las tres órdenes que se ejecutan antes de desplegar.
2. Instala Vitest y copia las dos pruebas de `ejercicios/__tests__/`. Hazlas pasar.
3. Escribe **tú** una prueba nueva para la regla que agregaste en la lección 6.
4. Ejecuta `npm run build` y `npm run start`. Usa la aplicación en modo producción. Anota una diferencia con el modo desarrollo.
5. Si tienes Docker: construye la imagen y ábrela en el navegador. Si no, lee el Dockerfile y explica cada línea en voz alta.

## Proyecto final

Semana 5. Tres horas y media. Elige uno:

- **Lista de tareas**: crear, marcar como hecha, borrar.
- **Agenda de contactos**: lista, detalle, alta con validación.
- **Catálogo**: productos con página de detalle y un route handler que los entrega en JSON.

Condiciones:

- al menos tres rutas, una de ellas dinámica;
- un layout con menú;
- un componente de cliente con estado;
- datos leídos en el servidor, con `'use cache'` o `<Suspense>` según corresponda;
- un formulario con Server Action y validación en el servidor;
- tres pruebas que pasen;
- `npm run build` sin errores.

Trabaja con el agente, un pedido pequeño cada vez. Revisa cada cambio con la lista de su lección.

Un orden que funciona:

1. Crea el proyecto y escribe tu `CLAUDE.md` (lección 2).
2. Arma las rutas y el layout con datos fijos escritos en el código (lección 3).
3. Agrega el componente de cliente (lección 4).
4. Mueve los datos a `lib/` y léelos con caché o con `<Suspense>` (lección 5).
5. Agrega el formulario con su acción y su validación (lección 6).
6. Escribe las pruebas de la validación (lección 8).
7. Termina con los estilos y con `npm run build` (lecciones 7 y 8).

Haz un commit al terminar cada paso. Si algo se rompe, vuelves con git al último punto bueno, sin perder el día.

## Listo cuando…

- Tienes pruebas que fallan cuando rompes el código y pasan cuando lo arreglas.
- Construyes y sirves la aplicación en modo producción.
- Explicas dos formas de desplegar por tu cuenta y qué cambia al salir de tu equipo.

Vuelve a [Progreso](progreso.md) y marca lo que terminaste.
