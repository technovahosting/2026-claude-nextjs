# 4. Servidor y cliente

Tiempo: 45 minutos de lectura y 2 horas de práctica.

Esta es la idea más importante del curso. Léela despacio.

## Qué es

En Next.js hay dos clases de componentes.

**Componente de servidor.** Se ejecuta en el servidor. Al navegador le llega el resultado ya dibujado.
Su código no viaja al navegador. Es la clase **por defecto**: todo componente lo es si no dices otra cosa.

**Componente de cliente.** Su código también se envía al navegador, y ahí responde a clics y teclas.
Se marca escribiendo `'use client'` en la primera línea del archivo.

## Cuándo usar cada uno

Usa un componente de **servidor** cuando necesites:

- leer datos de una base de datos o de una API;
- usar claves y contraseñas sin que lleguen al navegador;
- enviar menos JavaScript, para que la página cargue rápido.

Usa un componente de **cliente** cuando necesites:

- estado y eventos: `useState`, `onClick`, `onChange`;
- efectos: `useEffect`;
- cosas que solo existen en el navegador: `localStorage`, `window`.

Regla práctica: **empieza en el servidor**. Pasa al cliente solo la pieza pequeña que necesita interacción.

## Ejemplo mínimo

Un componente de cliente:

```tsx
// app/ui/contador.tsx
'use client'

import { useState } from 'react'

export default function Contador() {
  const [cuenta, setCuenta] = useState(0)

  return (
    <button onClick={() => setCuenta(cuenta + 1)}>
      Clics: {cuenta}
    </button>
  )
}
```

Una página de servidor que lo usa:

```tsx
// app/page.tsx
import Contador from './ui/contador'

export default function Page() {
  return (
    <main>
      <h1>Inicio</h1>
      <Contador />
    </main>
  )
}
```

El título se dibuja en el servidor. Solo el botón lleva JavaScript al navegador.

## La frontera

`'use client'` marca una **frontera**. Todo lo que ese archivo importa pasa también al lado del cliente.
Por eso se pone lo más abajo posible: en el botón, no en la página entera.

Tres reglas que evitan casi todos los errores:

1. **Las props que cruzan la frontera deben poder enviarse.** Textos, números, listas y objetos simples, sí. Una conexión a la base de datos, no.
2. **Un componente de servidor puede pasarse a uno de cliente como `children`.** Se dibuja en el servidor y llega ya hecho.
3. **Lo secreto se queda en el servidor.** Si un archivo con una clave se importa desde un componente de cliente, la clave puede acabar en el navegador.

Para la tercera regla existe el paquete `server-only`. Se escribe `import 'server-only'` en el archivo que nunca debe llegar al cliente.
Si alguien lo importa desde un componente de cliente, la construcción falla con un error claro.

<!-- capitulo -->

## Variables de entorno

Las claves se guardan en un archivo `.env.local`, que no se sube a git.

- Una variable normal solo existe en el servidor.
- Una variable que empieza con `NEXT_PUBLIC_` se copia dentro del JavaScript del navegador al construir.

Nunca pongas un secreto en una variable `NEXT_PUBLIC_`.

## Errores típicos

| Síntoma | Causa probable |
|---|---|
| Error al usar `useState` u `onClick` | Falta `'use client'` en ese archivo |
| Toda la página es de cliente | `'use client'` puesto en `page.tsx` «para que funcione» |
| Error al pasar una función como prop | Se intentó cruzar la frontera con algo que no se puede enviar |
| `window is not defined` | Código de navegador ejecutado en el servidor |

## Pídeselo al agente

> En la página de inicio quiero un botón «Me gusta» que cuente los clics.
> Crea el componente en app/ui/me-gusta.tsx como componente de cliente y úsalo en app/page.tsx.
> La página debe seguir siendo un componente de servidor.
> Al terminar, dime qué archivos son de cliente y por qué.

## Revisa lo que hizo

- ¿`'use client'` está solo en el archivo del botón, y en la primera línea?
- ¿`app/page.tsx` **no** tiene `'use client'`?
- ¿Agregó `'use client'` a archivos que no usan estado ni eventos? Pídele que lo quite.
- ¿Algún componente de cliente importa algo con claves o acceso a datos?
- Abre las herramientas del navegador, pestaña de red, y recarga. El título ya viene en el HTML.

## Práctica

1. Sin mirar, haz dos columnas en papel: «servidor» y «cliente». Coloca: leer la base de datos, `useState`, una clave de API, `onClick`, `localStorage`, un título fijo.
2. Copia `ejercicios/app/ui/contador.tsx` a tu proyecto y úsalo en la página de inicio.
3. Quítale la línea `'use client'`. Lee el error completo. Vuelve a ponerla.
4. Haz el pedido al agente y pasa la lista de revisión.
5. Mueve `'use client'` a `app/page.tsx` y mira que «funciona». Explica por qué es mala idea. Deshazlo.

## Listo cuando…

- Ante un componente, dices si debe ser de servidor o de cliente, y por qué.
- Explicas qué pasa con lo que importa un archivo que tiene `'use client'`.
- Reconoces el error de `useState` sin `'use client'` y lo arreglas sin ayuda.

Siguiente: [5. Datos y caché](05-datos-y-cache.md)
