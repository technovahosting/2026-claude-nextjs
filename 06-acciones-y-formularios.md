# 6. Server Actions y formularios

Tiempo: 45 minutos de lectura y 2 horas de práctica.

## Qué es

Una **Server Function** es una función asíncrona que se ejecuta en el servidor y que el navegador puede llamar.
Cuando se usa para guardar o cambiar datos, por ejemplo desde un formulario, se le llama **Server Action**.

Se marca con `'use server'`. No tienes que crear una dirección ni escribir `fetch`: Next.js hace la llamada por ti.

## Ejemplo mínimo

La acción, en su propio archivo:

```ts
// app/notas/acciones.ts
'use server'

export async function crearNota(formData: FormData) {
  const titulo = formData.get('titulo')
  // validar, guardar, invalidar la caché
}
```

El formulario la recibe en `action`:

```tsx
import { crearNota } from './acciones'

export default function Formulario() {
  return (
    <form action={crearNota}>
      <input type="text" name="titulo" />
      <button type="submit">Guardar</button>
    </form>
  )
}
```

La función recibe un objeto `FormData`. Cada campo se lee por su atributo `name`.

`'use server'` al inicio del archivo convierte todas sus funciones exportadas en Server Functions.

## La regla de seguridad

Una Server Function se puede llamar con una petición directa, sin pasar por tu formulario.
La documentación lo advierte: **comprueba siempre la identidad y los permisos dentro de cada Server Function**.

Trátala como una puerta a la calle:

1. **Valida todo lo que llega.** El atributo `required` del navegador se salta en un segundo.
2. **Comprueba quién llama** y si tiene permiso, dentro de la función.
3. **No confíes en campos ocultos** para decidir el dueño o el precio.

## Validar y mostrar errores

Para devolver errores al formulario se usa el hook `useActionState`, en un componente de cliente:

```tsx
'use client'

import { useActionState } from 'react'
import { crearNotaAccion } from '../acciones'

const estadoInicial = { mensaje: '' }

export default function Formulario() {
  const [estado, accion, pendiente] = useActionState(crearNotaAccion, estadoInicial)

  return (
    <form action={accion}>
      <input type="text" name="titulo" />
      <p aria-live="polite">{estado.mensaje}</p>
      <button disabled={pendiente}>Guardar</button>
    </form>
  )
}
```

Devuelve tres cosas:

- `estado`: lo último que devolvió la acción;
- `accion`: lo que se pone en `<form action>`;
- `pendiente`: `true` mientras el servidor trabaja.

Al usar `useActionState`, **la acción recibe un parámetro más, al principio**: el estado anterior.

```ts
export async function crearNotaAccion(estadoPrevio, formData: FormData) {
  // …
  return { mensaje: 'El título es obligatorio.' }
}
```

La documentación valida con la biblioteca **zod**. En los ejercicios se valida con una función propia,
`lib/validar.ts`, para no instalar nada y poder leerla entera. En un proyecto real, una biblioteca ahorra errores.

## Después de guardar

Si la lista de notas está en caché, hay que avisar que cambió. Tres funciones, todas de `next/cache`:

| Función | Qué hace | Dónde se puede usar |
|---|---|---|
| `updateTag('notas')` | Caduca la etiqueta ya. La persona ve su cambio de inmediato | Solo en Server Actions |
| `revalidateTag('notas', 'max')` | Marca la etiqueta como vieja. Se sirve la copia anterior mientras se prepara la nueva | Server Actions y route handlers |
| `revalidatePath('/notas')` | Invalida lo guardado de una ruta | Compruébalo en la documentación |

La documentación recomienda las etiquetas antes que las rutas.

Para llevar a la persona a otra página: `redirect('/notas')`, de `next/navigation`.
Va **al final**: nada de lo que siga a `redirect` se ejecuta.

```ts
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

// … después de guardar:
updateTag('notas')
redirect('/notas')
```

## Funciona aunque JavaScript no haya cargado

Un formulario con una Server Action dentro de un componente de servidor se envía aunque el JavaScript de la página
todavía no haya llegado. El navegador lo manda como un formulario de toda la vida.
Cuando JavaScript ya está listo, Next.js lo envía sin recargar la página.

## Errores comunes con acciones

- **Falta el `name`.** Un campo sin atributo `name` no llega en el `FormData`: `formData.get` devuelve `null`.
- **`redirect` dentro de `try`.** `redirect` funciona lanzando un error especial. Si está dentro de un `try … catch`, el `catch` lo atrapa y la redirección no ocurre. Ponlo después del bloque.
- **Devolver algo que no se puede enviar.** Lo que devuelve la acción viaja al navegador. Devuelve textos, números y objetos simples.
- **Confiar en el botón desactivado.** Evita el doble clic de una persona, pero no frena a quien llama directo. La validación sigue en el servidor.

<!-- capitulo -->

## El ejemplo completo

Está en tres archivos de `ejercicios/`:

- `lib/validar.ts`: comprueba título y texto. No usa Next.js.
- `app/notas/acciones.ts`: valida, guarda, invalida y redirige.
- `app/notas/nueva/formulario.tsx`: muestra los errores y el estado «Guardando…».

Esto es lo que pasa, paso a paso, cuando alguien escribe una nota y pulsa «Guardar»:

1. El navegador envía el formulario a la acción. `pendiente` pasa a `true` y el botón dice «Guardando…».
2. En el servidor, `crearNotaAccion` recibe el estado anterior y el `FormData`.
3. Llama a `validarNota`. Si hay errores, devuelve un estado con los mensajes y con lo que la persona escribió.
4. El formulario recibe ese estado. Muestra cada error junto a su campo y vuelve a rellenar los campos con `defaultValue`. No se pierde nada.
5. Si no hay errores, la acción guarda la nota con `crearNota`.
6. `updateTag('notas')` caduca la lista guardada en caché.
7. `redirect('/notas')` lleva a la lista, que ya muestra la nota nueva.

Fíjate en el reparto: `validar.ts` decide qué es válido, la acción decide qué hacer y el formulario solo muestra.
Cada archivo tiene un trabajo. Por eso la validación se puede probar sola, sin Next.js, como verás en la lección 8.

## Pídeselo al agente

> Lee la guía de Server Actions y la de formularios en node_modules/next/dist/docs/.
> Crea la ruta /notas/nueva con un formulario de título y texto.
> La acción va en app/notas/acciones.ts. Debe validar en el servidor: título de 3 a 60 letras, texto obligatorio de hasta 500.
> Si hay errores, se muestran junto a cada campo y no se pierde lo escrito.
> Si todo está bien: guarda con crearNota(), invalida la etiqueta «notas» y redirige a /notas.
> Usa useActionState. No instales bibliotecas. Pon la validación en lib/validar.ts, sin importar nada de Next.js.

## Revisa lo que hizo

- ¿La validación está **en el servidor**? Bórrale `required` al campo y envía vacío: debe salir el error.
- ¿El archivo de acciones empieza con `'use server'`?
- ¿La acción tiene el estado anterior como primer parámetro?
- ¿Invalida la caché **antes** de `redirect`?
- ¿Hay un comentario o una comprobación sobre quién puede crear notas? Todavía no hay usuarios: debe quedar anotado como pendiente.
- ¿El botón se desactiva mientras se envía?
- Crea una nota. ¿Aparece en `/notas` sin recargar a mano?

## Práctica

1. De memoria: escribe los tres pasos de una acción (validar, guardar, invalidar) y qué función se usa en el tercero.
2. Copia `lib/validar.ts` y léelo. Agrégale una regla: el título no puede ser solo números.
3. Haz el pedido al agente y pasa la lista de revisión.
4. Ataca tu formulario: envía vacío, envía mil letras, envía dos veces seguidas.
5. Cambia `updateTag` por `revalidateTag('notas', 'max')`. Crea una nota. ¿Qué diferencia notas al volver a la lista?

## Listo cuando…

- Explicas por qué una Server Action necesita validar aunque el formulario ya lo haga.
- Escribes un formulario con `useActionState` que muestra errores.
- Dices cuándo usar `updateTag` y cuándo `revalidateTag`.

Siguiente: [7. Route handlers, estilos y acceso](07-rutas-estilos-acceso.md)
