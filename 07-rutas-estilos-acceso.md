# 7. Route handlers, estilos y acceso

Tiempo: 45 minutos de lectura y 2 horas de práctica. Son tres temas cortos.

## Parte A: route handlers

### Qué es

Un **route handler** es una dirección que responde **datos**, no una página.
Sirve cuando otro programa necesita hablar con tu aplicación: una app móvil, otro servidor, un aviso de pagos.

Para tus propios formularios, usa Server Actions. Para que te llamen desde fuera, un route handler.

### Ejemplo mínimo

Es un archivo `route.ts` dentro de `app/`. Exporta una función por cada método HTTP.

```ts
// app/api/saludo/route.ts
export async function GET(request: Request) {
  return Response.json({ mensaje: 'Hola' })
}
```

Eso responde en `/api/saludo`.

- Métodos admitidos: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` y `OPTIONS`. Otro método recibe el código 405.
- En una misma carpeta **no puede haber** `route.ts` y `page.tsx`. Por eso se suelen poner bajo `app/api/`.
- No se guardan en caché por defecto. Con Cache Components, un `GET` sigue las mismas reglas que una página.
  `'use cache'` no va dentro del handler: va en una función aparte que el handler llama.
- En una ruta dinámica, los parámetros también son una promesa: `const { id } = await ctx.params`.

El ejemplo completo está en `ejercicios/app/api/notas/route.ts`: un `GET` que lista y un `POST` que valida y crea.

Igual que una Server Action, un route handler es una puerta a la calle: valida y comprueba permisos.

### Códigos de respuesta

El número que acompaña a cada respuesta le dice al otro programa qué pasó, sin tener que leer el texto:

| Código | Significa |
|---|---|
| 200 | Todo bien |
| 201 | Creado |
| 400 | Lo que enviaste está mal |
| 401 | No sé quién eres |
| 403 | Sé quién eres, pero no tienes permiso |
| 404 | No existe |
| 500 | Falló el servidor |

Se elige con la opción `status`: `Response.json(nota, { status: 201 })`. Si no la pones, es 200.

## Parte B: estilos con Tailwind

### Qué es

**Tailwind CSS** es una forma de dar estilo escribiendo clases cortas en el mismo JSX.
Cada clase hace una sola cosa. Los proyectos nuevos ya lo traen instalado.

### Ejemplo mínimo

```tsx
<button className="rounded border px-3 py-2 font-bold">
  Guardar
</button>
```

| Clase | Qué hace |
|---|---|
| `p-4`, `px-3`, `py-2` | Relleno: todo, horizontal, vertical |
| `m-4`, `mt-4`, `mx-auto` | Margen: todo, arriba, centrar |
| `flex`, `gap-4` | Elementos en fila, con separación |
| `text-2xl`, `font-bold` | Tamaño y grosor de letra |
| `rounded`, `border` | Esquinas redondas, borde |
| `md:flex` | Solo en pantallas medianas o más grandes |

Tailwind se carga en `app/globals.css` con la línea `@import 'tailwindcss';`, y ese archivo se importa en el layout raíz.
La instalación a mano cambió entre versiones: si la necesitas, sigue la guía de CSS de la documentación, no un tutorial antiguo.

Otras opciones que Next.js admite: CSS Modules (un archivo `.module.css` por componente), CSS global y Sass.

No memorices clases. Aprende veinte y busca el resto en [tailwindcss.com/docs](https://tailwindcss.com/docs).

### Tres ideas que evitan sorpresas

- **Primero el celular.** Una clase sin prefijo vale para todas las pantallas. `md:` la cambia desde las medianas en adelante. Diseña para la pantalla pequeña y después agrega lo de las grandes.
- **Estados con prefijo.** `hover:bg-gray-100` cambia el fondo al pasar el ratón. `dark:` aplica solo en modo oscuro.
- **No armes clases por partes.** Tailwind busca las clases completas escritas en tus archivos. Si construyes `'text-' + color + '-600'`, no la encuentra y no genera ese estilo. Escribe siempre la clase entera.

<!-- capitulo -->

## Parte C: autenticación, qué opciones hay

Este curso no construye un inicio de sesión. Te da el mapa para pedirlo bien y revisarlo.

### Tres palabras que no son lo mismo

| Palabra | Pregunta que responde |
|---|---|
| **Autenticación** | ¿Quién eres? |
| **Gestión de sesión** | ¿Sigues siendo tú en la siguiente visita? |
| **Autorización** | ¿Puedes hacer esto? |

### Las opciones

1. **Una biblioteca o servicio de autenticación.** Es lo recomendable. La guía oficial enumera varias. Entre ellas: Auth0, Better Auth, Clerk, NextAuth.js, Supabase y WorkOS. La lista cambia: mírala en la guía.
2. **Hacerlo a mano**, con una biblioteca de sesiones. La guía nombra `iron-session` y `jose`. Sirve para aprender. Para producción, solo si sabes bien lo que haces.

No guardes contraseñas en texto plano ni inventes tu propio cifrado.

### Cómo se recuerda la sesión

Después de entrar, el navegador guarda una **cookie**: un dato pequeño que envía en cada petición.
La guía oficial explica dos formas de usarla:

| Forma | Qué guarda la cookie | A tener en cuenta |
|---|---|---|
| Sin estado | La sesión entera, cifrada | Más simple. Cerrar una sesión antes de que caduque es difícil |
| En base de datos | Solo un identificador | Una consulta más, pero el servidor puede cerrar la sesión cuando quiera |

La cookie de sesión lleva tres opciones: `httpOnly`, para que el JavaScript de la página no pueda leerla;
`secure`, para que solo viaje por HTTPS; y `sameSite`, para que otros sitios no la envíen en tu nombre.

Las contraseñas no se guardan tal cual. Se guarda un **hash**: una huella que no se puede revertir,
hecha con un algoritmo lento pensado para eso, como bcrypt o Argon2.
Al entrar, se calcula la huella de lo que escribió la persona y se compara con la guardada.

### Dónde se comprueba

La guía oficial recomienda una **capa de acceso a datos**: un solo lugar con las funciones que leen y escriben datos,
y que comprueban la sesión antes de hacerlo. Así ninguna página se olvida.

Hay que comprobar en tres sitios:

- al leer datos en páginas y componentes de servidor;
- dentro de cada **Server Action**;
- dentro de cada **route handler**.

Existe además el archivo `proxy.ts`, que se ejecuta antes de atender cada petición.
En tutoriales anteriores a la versión 16 aparece con otro nombre: compruébalo en la documentación.
Sirve para redirigir rápido a quien no entró. **No es suficiente por sí solo**: la comprobación real va junto a los datos.

Qué responder cuando falla cada pregunta: si no hay sesión, se lleva a la persona a la página de entrada,
o el route handler responde 401. Si hay sesión pero no permiso, se responde 403 o se muestra un mensaje.
Y no se dice más de la cuenta. Al fallar la entrada, el mensaje es «correo o contraseña incorrectos»,
sin aclarar cuál de los dos falló, para no dar pistas a quien prueba cuentas ajenas.

Ocultar un botón no es seguridad. La dirección sigue existiendo.

### Un ejemplo de autorización

Ana entró al sistema. Abre su nota en `/notas/7` y la borra. Funciona.
Ahora prueba con `/notas/8`, que es de otra persona. Si el código solo comprobó que Ana tiene sesión, también la borra.
Es un fallo de autorización, y de los más comunes.

La comprobación correcta va en la capa de acceso a datos:

```ts
// Idea para entenderlo, no es código de los ejercicios
export async function borrarNota(id: string) {
  const sesion = await verificarSesion()        // ¿quién eres?
  const nota = await buscarNota(id)
  if (!nota || nota.autor !== sesion.usuarioId) {
    throw new Error('Sin permiso')               // ¿puedes hacer esto?
  }
  // recién aquí se borra
}
```

Las dos preguntas, en el mismo sitio y antes de tocar los datos. Así ninguna página, acción ni handler puede saltárselas.

<!-- capitulo -->

## Pídeselo al agente

Para las partes A y B:

> Lee la guía de route handlers en node_modules/next/dist/docs/.
> Crea app/api/notas/route.ts con GET (lista las notas) y POST (crea una nota desde un cuerpo JSON).
> El POST valida con lib/validar.ts, responde 400 con los errores o 201 con la nota, e invalida la etiqueta «notas».
> Después, mejora el aspecto del menú y del formulario con clases de Tailwind. Sin instalar nada y sin cambiar el comportamiento.

Para la parte C, pide un plan, no código:

> No escribas código. Lee la guía de autenticación en node_modules/next/dist/docs/.
> Propón dos formas de añadir inicio de sesión a este proyecto: una con una biblioteca y otra a mano.
> Para cada una: qué archivos se crean, dónde se comprueba el permiso y qué riesgos tiene.
> Di cuál elegirías para un proyecto pequeño y por qué.

Fíjate en que el segundo pedido empieza con «No escribas código». En algo delicado como la autenticación,
primero conviene entender el plan y sus riesgos. El código viene después, en pedidos pequeños que puedas revisar uno por uno.

## Revisa lo que hizo

- ¿El `POST` valida en el servidor y responde 400 si falta algo? Pruébalo con `curl`. Las órdenes están en la página de ejercicios.
- ¿Qué pasa si envías un cuerpo que no es JSON? No debe responder con un error 500.
- ¿Usó `updateTag` en el route handler? Solo vale en Server Actions. Ahí va `revalidateTag`.
- ¿Los estilos cambiaron solo `className`? Mira el `git diff`: no debe haber lógica tocada.
- En el plan de autenticación: ¿comprueba permisos dentro de las acciones y los handlers, o solo en `proxy.ts`?
- ¿El plan dice dónde se guardan los secretos? Deben ir en variables de entorno sin `NEXT_PUBLIC_`.

### Probarlo desde la terminal

`curl` envía peticiones sin navegador. Con la opción `-i` muestra también el código de respuesta.
Tres pruebas que cubren lo importante:

```
curl -i http://localhost:3000/api/notas
curl -i -X POST http://localhost:3000/api/notas -H "Content-Type: application/json" -d "{\"titulo\":\"\",\"texto\":\"Hola\"}"
curl -i -X POST http://localhost:3000/api/notas -H "Content-Type: application/json" -d "esto no es JSON"
```

La primera debe responder 200 con la lista. La segunda, 400 con el error del título vacío.
La tercera, 400 con el aviso de que el cuerpo debe ser JSON.
Si alguna responde 500, hay un caso que el handler no controla: pídele al agente que lo arregle y vuelve a probar.

### Cómo leer el plan de autenticación

Un plan bueno es concreto. Desconfía si solo dice «usar una biblioteca» o «proteger las rutas».
Debe nombrar los archivos, decir en qué función se comprueba la sesión y qué pasa cuando no hay sesión:
¿redirige, responde 401 o muestra un mensaje? Si una parte te resulta vaga, pregúntale otra vez.
Corregir un plan cuesta mucho menos que corregir código ya escrito.

## Práctica

1. De memoria: ¿cuándo usas una Server Action y cuándo un route handler?
2. Haz el primer pedido. Prueba el `GET` en el navegador y el `POST` con `curl`.
3. Envía un `POST` con el título vacío. Guarda la respuesta en tus notas.
4. Da estilo a mano a un elemento con cinco clases de Tailwind. Reduce la ventana y agrega una clase con `md:`.
5. Haz el segundo pedido. Lee el plan y escribe tres preguntas que le harías antes de aceptarlo.

## Listo cuando…

- Creas un route handler con `GET` y `POST` y lo pruebas desde la terminal.
- Lees una línea de clases de Tailwind y dices qué hace cada una.
- Explicas la diferencia entre autenticación y autorización, y en qué tres sitios se comprueba.

Siguiente: [8. Pruebas y despliegue](08-pruebas-y-despliegue.md)
