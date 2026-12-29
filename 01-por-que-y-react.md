# 1. Por qué Next.js y lo justo de React

Tiempo: 45 minutos de lectura y 2 horas de práctica.

## Por qué aprenderlo ahora

Tres razones, las tres comprobadas en el sitio oficial en diciembre de 2026.

**Está en plena evolución.** La versión 16.5 salió el 2 de diciembre de 2026. Compila bastante más rápido que la anterior.
El equipo anunció la versión 17 para comienzos de 2027, con un solo empaquetador (Turbopack), y soporte de la 16 hasta finales de 2028.
Lo que aprendas hoy sirve varios años.

**Está pensado para trabajar con agentes.** Un proyecto nuevo trae un archivo `AGENTS.md` y la documentación
de su misma versión dentro de `node_modules/next/dist/docs/`. Así el agente lee la documentación correcta
y no escribe código viejo de memoria.

**Hace completo el trabajo.** Con una sola herramienta tienes páginas, datos, formularios y direcciones que responden JSON.
No hay que unir cinco piezas distintas.

Una advertencia honesta: Next.js cambia cada pocos meses. Lo que leas en tutoriales antiguos puede estar mal.
Este curso te enseña a comprobar en la documentación, y a exigir lo mismo al agente.

## Qué es React

React es una biblioteca para construir pantallas a partir de piezas pequeñas llamadas **componentes**.
Next.js usa React para dibujar y le agrega lo demás: rutas, servidor, datos.

Necesitas tres ideas: componente, props y estado.

## Componente

Un componente es **una función que devuelve lo que se ve**. Su nombre empieza con mayúscula.

```jsx
function Saludo() {
  return <h1>Hola</h1>
}
```

Eso que parece HTML dentro de JavaScript se llama **JSX**. Tiene pocas diferencias con HTML:

- Se escribe `className` en vez de `class`.
- Toda etiqueta se cierra: `<br />`, `<input />`.
- Entre llaves va JavaScript: `<p>{2 + 2}</p>` muestra 4.
- Un componente devuelve una sola etiqueta. Si necesitas varias, envuélvelas en `<div>` o en `<>…</>`.

Un componente se usa como una etiqueta más: `<Saludo />`.

## Props

Las **props** son los datos que un componente recibe de quien lo usa. Como los atributos de HTML.

```jsx
function Saludo({ nombre }) {
  return <h1>Hola, {nombre}</h1>
}

// Se usa así:
<Saludo nombre="Ana" />
```

Las props van de arriba hacia abajo: del componente que contiene al contenido. El que las recibe no las cambia.

Una forma de recordarlo: en `<img src="foto.jpg">` la imagen no cambia su propio `src`. Lo decide quien escribe la etiqueta.
Con las props pasa lo mismo.

## Componer: piezas dentro de piezas

Los componentes se usan dentro de otros componentes. Así se arma una pantalla entera con piezas pequeñas,
como bloques de construcción.

```jsx
function Tarjeta({ titulo, texto }) {
  return (
    <article>
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </article>
  )
}

function Inicio() {
  return (
    <main>
      <Tarjeta titulo="Lunes" texto="Comprar pan" />
      <Tarjeta titulo="Martes" texto="Llamar al taller" />
    </main>
  )
}
```

`Inicio` usa dos veces `Tarjeta`, con datos distintos. Si mañana cambias el diseño de la tarjeta,
lo cambias en un solo lugar y se actualizan todas.

Una buena señal para crear un componente nuevo: estás copiando y pegando el mismo trozo de JSX por segunda vez.

## Errores comunes al empezar

- **Nombre en minúscula.** `<saludo />` no funciona como esperas: React cree que es una etiqueta de HTML. Escribe `Saludo`.
- **Olvidar `return`.** Una función sin `return` no dibuja nada, y no siempre aparece un error que lo avise.
- **Dos etiquetas sueltas.** Si devuelves un `<h1>` y un `<p>` sin envolverlos, el editor marca un error. Envuélvelos en `<>…</>`.
- **Escribir `class`.** Funciona a medias y deja un aviso en la consola. En JSX se escribe `className`.
- **Querer cambiar una prop.** Si necesitas un dato que cambia, eso no es una prop: es estado. Lo ves en el capítulo siguiente.

<!-- capitulo -->

## Estado

El **estado** es un dato que el componente recuerda y que puede cambiar. Cuando cambia, React vuelve a dibujar.
Se crea con `useState`.

```jsx
import { useState } from 'react'

function Contador() {
  const [cuenta, setCuenta] = useState(0)

  return (
    <button onClick={() => setCuenta(cuenta + 1)}>
      Clics: {cuenta}
    </button>
  )
}
```

Léelo así:

- `useState(0)` crea un dato que empieza en 0.
- `cuenta` es el valor actual.
- `setCuenta` es la única forma de cambiarlo. No se escribe `cuenta = 5`.
- `onClick` recibe una función. Se ejecuta al hacer clic.

Las funciones que empiezan con `use` se llaman **hooks**. Se llaman siempre al inicio del componente, nunca dentro de un `if`.

¿Por qué no sirve una variable normal? Porque React no se entera de que cambió.
Una variable con `let` se crea de nuevo cada vez que el componente se dibuja, y vuelve a su valor inicial.
`useState` guarda el dato fuera de la función y avisa a React para que vuelva a dibujar.

Cuando el valor nuevo depende del anterior, hay una forma más segura de escribirlo: pasar una función.

```jsx
setCuenta((anterior) => anterior + 1)
```

React le da a esa función el valor más reciente. Así no se pierde ningún cambio, aunque haya varios seguidos.

Cada copia de un componente tiene su propio estado. Si pones dos `<Contador />` en la página, cada uno cuenta por su lado.

## Listas y condiciones

Para mostrar una lista se usa `map`. Cada elemento lleva una `key` única:

```jsx
<ul>
  {notas.map((nota) => (
    <li key={nota.id}>{nota.titulo}</li>
  ))}
</ul>
```

La `key` le sirve a React para saber qué elemento es cuál cuando la lista cambia: si se agrega, se borra o se ordena.
Usa un identificador que no cambie, como `nota.id`. La posición en la lista no sirve si la lista cambia de orden.

Para mostrar algo solo a veces:

```jsx
{notas.length === 0 && <p>No hay notas.</p>}
```

Cuidado con un detalle: si a la izquierda de `&&` queda el número 0, React dibuja un 0 en la pantalla.
Por eso se compara, `notas.length === 0`, en vez de escribir solo `notas.length`.

Para elegir entre dos cosas se usa el operador `? :`. Se lee «si esto, aquello; si no, lo otro»:

```jsx
{cargando ? <p>Cargando…</p> : <p>Listo.</p>}
```

## Un minuto de TypeScript

Los proyectos nuevos de Next.js vienen con **TypeScript**: JavaScript con etiquetas que dicen de qué tipo es cada dato.
Los archivos terminan en `.ts` o `.tsx` (con JSX).

```tsx
function Saludo({ nombre }: { nombre: string }) {
  return <h1>Hola, {nombre}</h1>
}
```

Lo que va después de los dos puntos es el tipo: «`nombre` es un texto». Si te equivocas, el editor avisa antes de ejecutar.
Por ahora, lee los tipos como etiquetas y deja que el agente los escriba.

## Ejemplo mínimo

Abre `ejercicios/app/ui/contador.tsx`. Es el contador de arriba, con una prop llamada `paso`.
Ignora por ahora la línea `'use client'`: es de la lección 4.

## Pídeselo al agente

Todavía no tienes proyecto. Usa al agente como profesor:

> Estoy aprendiendo React desde cero. Sé HTML y algo de JavaScript.
> Hazme cinco preguntas cortas, una por una, sobre componentes, props y estado.
> No me des la respuesta hasta que yo conteste. Si fallo, explícame con un ejemplo de menos de diez líneas.

## Revisa lo que hizo

- ¿Las preguntas eran de componentes, props y estado, o se fue a temas que no pediste?
- ¿Usó componentes escritos como funciones? Si usó `class`, es estilo antiguo: díselo.
- ¿Sus ejemplos coinciden con [react.dev/learn](https://react.dev/learn)? Compara uno.

## Práctica

1. Sin mirar, escribe en papel un componente `Tarjeta` que reciba `titulo` y `texto`.
2. Haz el tutorial corto de [react.dev/learn](https://react.dev/learn). Tiene un editor en la misma página: no instalas nada.
3. En ese editor, cambia el contador para que tenga dos botones: sumar y restar.
4. Agrega una condición: si la cuenta es mayor que 10, muestra «¡Mucho!».

## Listo cuando…

- Explicas en voz alta, sin leer, qué es un componente, una prop y el estado.
- Escribes de memoria un contador con `useState`.
- Sabes decir por qué `cuenta = cuenta + 1` no funciona y `setCuenta(cuenta + 1)` sí.

Siguiente: [2. Crear el proyecto con el agente](02-crear-el-proyecto.md)
