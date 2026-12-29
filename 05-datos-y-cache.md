# 5. Datos y caché

Tiempo: 45 minutos de lectura y 2 horas de práctica.

Aquí es donde más cambió Next.js. Casi todo tutorial anterior a la versión 16 explica otro modelo.

## Qué es

**Obtener datos** es leerlos de una base de datos, de un archivo o de otra API para mostrarlos.
En Next.js se hace dentro de un componente de servidor, con `async` y `await`.

**La caché** es guardar un resultado para no repetir el trabajo en la siguiente visita.

## Ejemplo mínimo: leer datos

```tsx
// app/blog/page.tsx
export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}
```

El componente es `async`. Espera los datos y después dibuja. No hace falta `useEffect` ni estado.
También puedes consultar una base de datos directamente: el código no sale del servidor.

## La regla actual de la caché

La documentación lo dice así: las peticiones con `fetch` **no se guardan en caché por defecto**.

Los proyectos nuevos traen activado **Cache Components** (`cacheComponents: true` en `next.config.ts`).
Con eso, Next.js intenta preparar por adelantado todo lo que puede de cada página.
Y te obliga a decidir qué hacer con cada dato que tarda. Hay dos caminos.

| El dato… | Qué haces | Resultado |
|---|---|---|
| Es igual para todos y cambia poco | `'use cache'` | Se guarda y entra en la parte ya preparada de la página |
| Debe ser fresco en cada visita, o depende de la persona | `<Suspense>` | La página llega al instante con un texto de espera. El dato llega después |

Si no eliges, el servidor de desarrollo muestra un aviso que nombra la ruta y propone la solución. Léelo: es buena ayuda.

## Camino 1: guardar con 'use cache'

```ts
// lib/notas.ts
import { cacheLife, cacheTag } from 'next/cache'

export async function listarNotas() {
  'use cache'
  cacheLife('hours')
  cacheTag('notas')
  return leerArchivo()
}
```

- `'use cache'` va en la primera línea de la función. Guarda lo que devuelve.
- `cacheLife('hours')` dice cuánto dura. Hay perfiles: `seconds`, `minutes`, `hours`, `days`, `weeks`, `max`.
- `cacheTag('notas')` le pone una etiqueta, para poder invalidarla cuando cambien los datos (lección 6).

Los argumentos de la función forman parte de la clave: `buscar('a')` y `buscar('b')` se guardan por separado.

Dos límites. Lo que entra y sale de una función con `'use cache'` tiene que poder guardarse: textos, números, listas y objetos simples.
Y dentro no se leen `cookies()` ni `headers()`, porque cambian en cada visita.
Si los necesitas, léelos fuera y pasa el valor como argumento. Compruébalo en la página de `use cache` de la documentación.

También se puede poner `'use cache'` en un componente o en una página entera.

## Camino 2: esperar con Suspense

```tsx
import { Suspense } from 'react'

export default function Page() {
  return (
    <>
      <h1>Mi blog</h1>
      <Suspense fallback={<p>Cargando entradas…</p>}>
        <UltimasEntradas />
      </Suspense>
    </>
  )
}
```

`UltimasEntradas` es un componente `async` que lee datos sin caché.
El título y el texto «Cargando entradas…» se envían de inmediato. La lista llega cuando está lista.

Un archivo `loading.tsx` hace lo mismo para la página entera: Next.js la envuelve en un `<Suspense>` por ti.

## Varias lecturas: en fila o a la vez

Si una página necesita dos datos que no dependen uno del otro, no los esperes uno detrás del otro.

En fila, tarda lo que tarda la primera más lo que tarda la segunda:

```tsx
const notas = await listarNotas()
const etiquetas = await listarEtiquetas()
```

A la vez, tarda lo que tarda la más lenta:

```tsx
const [notas, etiquetas] = await Promise.all([listarNotas(), listarEtiquetas()])
```

Esperar en fila sin necesidad se llama **cascada**: cada lectura espera a la anterior. Con `Promise.all` empiezan juntas.

Otra salida es poner cada parte en su propio `<Suspense>`. Así cada una aparece cuando está lista,
y la más lenta no frena a las demás.

Y si una lectura falla, el `error.tsx` más cercano muestra el error sin tumbar el sitio entero.

<!-- capitulo -->

## Datos que solo existen al llegar la visita

Algunas cosas no se pueden preparar por adelantado, porque dependen de quién visita:

- `cookies()` y `headers()`;
- `searchParams`;
- `params` de una ruta dinámica.

Todas se leen con `await` y dentro de `<Suspense>`. Mira `ejercicios/app/notas/[id]/page.tsx`.

Un ejemplo: el tema claro u oscuro que la persona eligió, guardado en una cookie.

```tsx
import { cookies } from 'next/headers'

async function Tema() {
  const tema = (await cookies()).get('tema')?.value ?? 'claro'
  return <p>Tema elegido: {tema}</p>
}
```

`Tema` se usa dentro de un `<Suspense>`. El resto de la página ya está preparado y sale enseguida.
Solo este trozo espera a la visita, porque cada persona tiene su propia cookie.

Piensa en la página como un formulario impreso con huecos: lo impreso se prepara antes,
y los huecos se rellenan con los datos de cada visita.

Cuidado: nunca guardes con `'use cache'` normal algo que es distinto para cada persona. Otra persona podría verlo.
Hay variantes para esos casos, como `'use cache: private'`. Compruébalo en la documentación antes de usarlas.

## Si tu proyecto no tiene Cache Components

Los proyectos creados antes, o con esa opción en «no», usan el modelo anterior.
Ahí las reglas son otras. Mira primero `next.config.ts`.
Si no dice `cacheComponents: true`, lee la guía «Caching and Revalidating (Previous Model)» de la documentación y no mezcles consejos.

## Pídeselo al agente

> Lee las guías de caché y de obtención de datos en node_modules/next/dist/docs/.
> Mira next.config.ts y dime si Cache Components está activado.
> Después: crea lib/notas.ts con una función listarNotas() que lea datos/notas.json, guardada en caché una hora
> y con la etiqueta «notas». Cambia app/notas/page.tsx para mostrar esa lista.
> Cambia app/notas/[id]/page.tsx para mostrar la nota pedida, leyendo params dentro de Suspense.
> No instales ninguna base de datos.

## Revisa lo que hizo

- ¿Los datos se leen en un componente de servidor? Si usó `useEffect` con `fetch`, pídele el motivo.
- ¿Cada lectura lenta tiene `'use cache'` o está dentro de `<Suspense>`?
- ¿Usó `export const revalidate` o `export const dynamic`? Son del modelo anterior. Pregúntale si valen con Cache Components.
- ¿Lo guardado en caché es igual para todas las personas?
- ¿Hay avisos en la terminal o en la pantalla de desarrollo? Cero avisos antes de seguir.
- Ejecuta `npm run build`. Lee lo que informa de cada ruta. Anótalo.

## Práctica

1. De memoria: escribe los dos caminos y cuándo se usa cada uno.
2. Copia `ejercicios/datos/notas.json` y `ejercicios/lib/notas.ts`. Léelos línea por línea.
3. Haz el pedido al agente. Compara con `ejercicios/app/notas/page.tsx`.
4. Experimento: cambia a mano un título en `notas.json` y recarga `/notas`. ¿Cambió? Explica por qué. En desarrollo la caché puede comportarse distinto que en producción: pruébalo también con `npm run build` y `npm run start`.
5. Quita el `<Suspense>` de la ruta dinámica. Lee el aviso. Vuelve a ponerlo.

## Listo cuando…

- Explicas la diferencia entre `'use cache'` y `<Suspense>` con un ejemplo de cada uno.
- Sabes mirar en `next.config.ts` qué modelo de caché usa un proyecto.
- Lees un aviso del servidor de desarrollo y aplicas la solución que propone.

Siguiente: [6. Server Actions y formularios](06-acciones-y-formularios.md)
