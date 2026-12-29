# 3. App Router: páginas y layouts

Tiempo: 45 minutos de lectura y 2 horas de práctica.

## Qué es

El **App Router** es la forma en que Next.js decide qué mostrar en cada dirección.
La regla es simple: **las carpetas dentro de `app/` son las rutas**.

| Archivo | Dirección |
|---|---|
| `app/page.tsx` | `/` |
| `app/notas/page.tsx` | `/notas` |
| `app/notas/nueva/page.tsx` | `/notas/nueva` |
| `app/notas/[id]/page.tsx` | `/notas/a1`, `/notas/42`, la que sea |

Una carpeta solo es una ruta visible si tiene un archivo `page.tsx`.

## Archivos con nombre especial

| Archivo | Para qué sirve |
|---|---|
| `page.tsx` | Lo que se ve en esa ruta |
| `layout.tsx` | Marco que envuelve esa ruta y las de sus subcarpetas |
| `loading.tsx` | Lo que se muestra mientras la página carga |
| `error.tsx` | Lo que se muestra si algo falla |
| `not-found.tsx` | Lo que se muestra si no existe |
| `route.ts` | Responde datos en vez de una página (lección 7) |

Cada uno exporta un componente con `export default`.

`error.tsx` tiene que ser un componente de cliente: su primera línea es `'use client'`. Lo entenderás en la lección 4.

## Ejemplo mínimo

Una página:

```tsx
// app/page.tsx
export default function Page() {
  return <h1>Hola, Next.js</h1>
}
```

El layout raíz. Es obligatorio y lleva las etiquetas `<html>` y `<body>`:

```tsx
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
```

`children` es la página que toca mostrar. El layout la recibe como prop y decide dónde ponerla.

## Layouts anidados

Una subcarpeta puede tener su propio `layout.tsx`. Envuelve solo las páginas de esa carpeta.

```tsx
// app/notas/layout.tsx
export default function LayoutNotas({
  children,
}: {
  children: React.ReactNode
}) {
  return <section>{children}</section>
}
```

Al pasar de una página a otra dentro del mismo layout, el layout no se vuelve a dibujar. Solo cambia `children`.

## Enlaces

Para ir de una página a otra se usa `<Link>`, no `<a>`:

```tsx
import Link from 'next/link'

<Link href="/notas">Ver las notas</Link>
```

Con `<Link>` el cambio de página es rápido: no se recarga todo el sitio.
Para enlaces a otros sitios, sigue usando `<a>`.

`<Link>` además adelanta trabajo. En producción, cuando un enlace aparece en pantalla,
Next.js empieza a traer esa página antes del clic. Por eso la navegación se siente instantánea.

## Carpetas que no son rutas

No todo lo que hay en `app/` se puede abrir como dirección. Solo `page.tsx` y `route.ts` hacen pública una ruta.
Puedes dejar otros archivos al lado, como un componente o una función, y nadie podrá abrirlos desde el navegador.

Hay dos formas de ordenar carpetas sin cambiar las direcciones:

| Carpeta | Qué hace | Ejemplo |
|---|---|---|
| `(nombre)` | Grupo: ordena. El nombre no aparece en la dirección | `app/(tienda)/carrito/page.tsx` responde en `/carrito` |
| `_nombre` | Privada: Next.js nunca la convierte en ruta | `app/_componentes/boton.tsx` |

Los grupos sirven también para dar un layout distinto a una parte del sitio, por ejemplo a un panel de administración.

## El título de cada página

El texto de la pestaña del navegador se define exportando `metadata` desde un `page.tsx` o un `layout.tsx`:

```tsx
export const metadata = {
  title: 'Mis notas',
  description: 'Notas cortas para no olvidar nada',
}
```

Lo que pongas en el layout raíz vale para todo el sitio. Una página puede cambiarlo con su propio `metadata`.

Un error típico al empezar: crear `app/notas/notas.tsx` y esperar que responda en `/notas`.
No responde. El archivo tiene que llamarse `page.tsx`.

<!-- capitulo -->

## Rutas dinámicas

Una carpeta entre corchetes captura un trozo de la dirección. `app/notas/[id]/page.tsx` responde a `/notas/a1`.

El valor llega en la prop `params`. **Es una promesa**: hay que esperarla con `await`.

```tsx
// app/notas/[id]/page.tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <h1>Nota {id}</h1>
}
```

En tutoriales viejos verás `params.id` sin `await`. Así era antes. Hoy es una promesa.

Con la caché actual activada, `params` es un dato que solo se conoce al llegar la visita.
Next.js pide leerlo dentro de `<Suspense>` para que el resto de la página se envíe de inmediato.
Si no lo haces, el servidor de desarrollo muestra un aviso con la solución.
Mira cómo queda en `ejercicios/app/notas/[id]/page.tsx`. Se explica en la lección 5.

Lo que va después del signo `?` en la dirección (`/notas?orden=fecha`) llega en otra prop, `searchParams`.
También es una promesa.

¿Y si piden una nota que no existe, como `/notas/no-hay`? Hay dos formas de responder.
La de los ejercicios muestra un mensaje dentro de la página. La otra es llamar a `notFound()`, de `next/navigation`:
Next.js deja de dibujar la página y muestra el `not-found.tsx` más cercano.

```tsx
import { notFound } from 'next/navigation'

const nota = await buscarNota(id)
if (!nota) notFound()
```

Existen también carpetas que capturan varios trozos a la vez: `app/docs/[...partes]/page.tsx` responde a `/docs/a`,
a `/docs/a/b` y a más niveles. `partes` llega como una lista de textos. Se usa poco: empieza siempre por `[id]`.

## Pídeselo al agente

> Lee la guía de layouts y páginas en node_modules/next/dist/docs/.
> Después: 1) en app/layout.tsx agrega un menú con enlaces a «/», «/notas» y «/notas/nueva», usando Link.
> 2) Crea app/notas/page.tsx con un título «Notas» y una lista fija de dos notas escritas en el mismo archivo.
> 3) Crea app/notas/[id]/page.tsx que muestre el id recibido.
> No instales nada. No agregues estilos todavía. Dime qué archivos creaste y cuáles cambiaste.

## Revisa lo que hizo

- ¿Los archivos están en la carpeta correcta y se llaman `page.tsx` y `layout.tsx`?
- ¿Usó `<Link>` de `next/link` para los enlaces internos?
- ¿Lee `params` con `await`? Si escribió `params.id` directo, es código antiguo.
- ¿El layout raíz conserva `<html>`, `<body>` y la línea que importa `globals.css`?
- Abre las tres direcciones. Abre también `/notas/cualquier-cosa`. ¿Hay avisos en la pantalla o en la terminal?

## Práctica

1. Antes de pedir nada, dibuja en papel el árbol de carpetas para estas rutas: `/`, `/notas`, `/notas/nueva`, `/notas/[id]`, `/acerca`.
2. Crea `/acerca` **a mano**, sin el agente.
3. Haz el pedido de arriba y pasa la lista de revisión.
4. Agrega `app/notas/loading.tsx` con un texto «Cargando…». Todavía no se verá: no hay nada lento. Volverás a él en la lección 5.
5. Compara tus archivos con `ejercicios/app/layout.tsx` y `ejercicios/app/page.tsx`.

## Listo cuando…

- Dada una dirección, dices qué archivo la atiende. Y al revés.
- Explicas qué es `children` en un layout.
- Creas una ruta dinámica y lees su parámetro con `await`.

Siguiente: [4. Servidor y cliente](04-servidor-y-cliente.md)
