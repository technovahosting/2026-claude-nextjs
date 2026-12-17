# Chuleta

Lo esencial en una página. Para Next.js 16.5 con las opciones recomendadas.

## Órdenes

| Orden | Para qué |
|---|---|
| `npx create-next-app@latest mi-app --yes` | Crear un proyecto |
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Construir para producción |
| `npm run start` | Servir lo construido |
| `npm run lint` | Revisar el código |
| `npm run test` | Pruebas (después de instalar Vitest) |
| `npx next upgrade` | Actualizar Next.js |

## Archivos de app/

| Archivo | Qué es |
|---|---|
| `app/page.tsx` | Página de `/` |
| `app/notas/page.tsx` | Página de `/notas` |
| `app/notas/[id]/page.tsx` | Página de `/notas/lo-que-sea` |
| `layout.tsx` | Marco de esa carpeta y sus subcarpetas |
| `loading.tsx` | Texto de espera de esa ruta |
| `error.tsx` | Pantalla de error de esa ruta |
| `route.ts` | Responde datos. No convive con `page.tsx` en la misma carpeta |

## React en seis líneas

```tsx
function Saludo({ nombre }: { nombre: string }) {   // componente con una prop
  const [veces, setVeces] = useState(0)             // estado
  return <button onClick={() => setVeces(veces + 1)}>{nombre}: {veces}</button>
}
{lista.map((x) => <li key={x.id}>{x.titulo}</li>)}  // lista con key
{hay && <p>Solo si hay</p>}                         // condición
```

## ¿Servidor o cliente?

| Necesito… | Va en… |
|---|---|
| Leer datos, usar claves, enviar menos JavaScript | Servidor (por defecto) |
| `useState`, `onClick`, `useEffect`, `localStorage` | Cliente: `'use client'` en la primera línea |

`'use client'` lo más abajo posible. Lo secreto nunca cruza al cliente.

## Página y layout

```tsx
export default function Page() {
  return <h1>Hola</h1>
}
```

```tsx
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>
}
```

```tsx
import Link from 'next/link'
<Link href="/notas">Notas</Link>
```

## Ruta dinámica

```tsx
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <h1>{id}</h1>
}
```

`params` y `searchParams` son promesas. Se leen con `await`, dentro de `<Suspense>`.

## Datos

```tsx
export default async function Page() {
  const datos = await leer()
  return <p>{datos.titulo}</p>
}
```

| El dato… | Se usa |
|---|---|
| Es igual para todos y cambia poco | `'use cache'` |
| Debe ser fresco o depende de la persona | `<Suspense fallback={…}>` |

```ts
import { cacheLife, cacheTag } from 'next/cache'

export async function listar() {
  'use cache'
  cacheLife('hours')
  cacheTag('notas')
  return leerArchivo()
}
```

## Server Action

```ts
'use server'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function crear(estadoPrevio, formData: FormData) {
  // 1. comprobar permiso  2. validar  3. guardar
  updateTag('notas')
  redirect('/notas')
}
```

```tsx
'use client'
const [estado, accion, pendiente] = useActionState(crear, estadoInicial)
<form action={accion}>…</form>
```

| Después de guardar | Efecto | Dónde |
|---|---|---|
| `updateTag('notas')` | Caduca ya | Solo Server Actions |
| `revalidateTag('notas', 'max')` | Sirve la copia vieja mientras renueva | Acciones y route handlers |

## Route handler

```ts
// app/api/notas/route.ts
export async function GET() {
  return Response.json(await listar())
}

export async function POST(request: Request) {
  const cuerpo = await request.json()
  return Response.json(cuerpo, { status: 201 })
}
```

## Pedido al agente

1. Qué quiero, en una frase.
2. Dónde: archivo o ruta.
3. Límites: qué no tocar, qué no instalar.
4. Cómo sabré que está bien.

Siempre: «lee antes la guía en `node_modules/next/dist/docs/` y dime cuál leíste».

## Revisión rápida de lo que hizo el agente

- [ ] `git diff`: solo tocó lo pedido
- [ ] Dijo qué documentación leyó
- [ ] `'use client'` solo donde hay estado o eventos
- [ ] `params` y `searchParams` con `await`
- [ ] Cada dato lento: `'use cache'` o `<Suspense>`
- [ ] Nada personal guardado en caché compartida
- [ ] Validación y permisos dentro de la acción o del handler
- [ ] Sin secretos en variables `NEXT_PUBLIC_`
- [ ] No instaló nada sin permiso
- [ ] `npm run lint`, `npm run test` y `npm run build` sin errores
- [ ] Entiendo cada línea que quedó

## Señales de código antiguo

| Si ves… | Es de… |
|---|---|
| Carpeta `pages/`, `getServerSideProps`, `getStaticProps` | El enrutador anterior (Pages Router) |
| `params.id` sin `await` | Versiones anteriores: hoy `params` es una promesa |
| `export const revalidate`, `export const dynamic` | El modelo de caché anterior |
| `revalidateTag('x')` con un solo argumento | Posiblemente una versión anterior: la documentación actual lo muestra con `'max'` |
| Componentes con `class … extends` | React antiguo |

Ante cualquiera de estas, pídele al agente que lo compare con la documentación de tu versión.
