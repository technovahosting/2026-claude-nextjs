# Ruta semana a semana

**Total: 28 horas en 5 semanas.** Unas 6 horas por semana.

## Carga horaria

| Semana | Contenido | Leer | Practicar | Repasar | Total |
|---|---|---|---|---|---|
| 1 | Lecciones 1 y 2 | 1 h 30 | 4 h | 30 min | 6 h |
| 2 | Lecciones 3 y 4 | 1 h 30 | 4 h | 30 min | 6 h |
| 3 | Lecciones 5 y 6 | 1 h 30 | 4 h | 30 min | 6 h |
| 4 | Lecciones 7 y 8 | 1 h 30 | 4 h | 30 min | 6 h |
| 5 | Proyecto final | — | 3 h 30 | 30 min | 4 h |
| | **Total** | **6 h** | **19 h 30** | **2 h 30** | **28 h** |

Tiempo por lección:

| Lección | Leer | Practicar | Total |
|---|---|---|---|
| 1. Por qué Next.js y lo justo de React | 45 min | 2 h | 2 h 45 |
| 2. Crear el proyecto con el agente | 45 min | 2 h | 2 h 45 |
| 3. App Router: páginas y layouts | 45 min | 2 h | 2 h 45 |
| 4. Servidor y cliente | 45 min | 2 h | 2 h 45 |
| 5. Datos y caché | 45 min | 2 h | 2 h 45 |
| 6. Server Actions y formularios | 45 min | 2 h | 2 h 45 |
| 7. Route handlers, estilos y acceso | 45 min | 2 h | 2 h 45 |
| 8. Pruebas y despliegue | 45 min | 2 h | 2 h 45 |
| Repaso semanal (5 semanas) | — | — | 2 h 30 |
| Proyecto final | — | 3 h 30 | 3 h 30 |

Son estimaciones. Anota tus tiempos reales en [progreso](progreso.md) y ajusta.

## Cómo estudiar para que rinda

**Sesiones de 30 a 45 minutos.** Una meta por sesión, escrita antes de empezar. El botón «Estudiar» de la página tiene el reloj.
Al terminar, cinco minutos de descanso lejos de la pantalla.

**Empieza recordando.** Los primeros cinco minutos, con todo cerrado: escribe lo que recuerdas de la sesión anterior.
Después abre la lección y corrige. Cuesta, y por eso funciona. Releer no cuesta y casi no deja nada.

**Más hacer que leer.** De cada diez horas, siete son con las manos en el teclado.

**Primero tú, después el agente.** Intenta cada ejercicio a mano diez minutos. Luego pídeselo al agente y compara.
Si empiezas por el agente, aprendes a leer código, no a escribirlo.

**Explica en voz alta.** Al cerrar cada sesión, di en una frase qué aprendiste. Si no sale, no lo sabes todavía.

**Deja pasar días.** Cinco sesiones repartidas en la semana valen más que una tarde larga.

## Una semana tipo

Ocho sesiones. Por ejemplo, dos al día durante cuatro días, o una diaria y tres el fin de semana.

| Sesión | Qué haces | Minutos |
|---|---|---|
| 1 | Leer la primera lección de la semana, con la narración si quieres | 45 |
| 2 | Práctica: puntos 1 y 2, a mano | 40 |
| 3 | Práctica: pedido al agente y lista de revisión | 40 |
| 4 | Práctica: los puntos que faltan. Comprobar «listo cuando…» | 40 |
| 5 | Leer la segunda lección | 45 |
| 6 | Práctica: puntos 1 y 2, a mano | 40 |
| 7 | Práctica: pedido al agente y lista de revisión | 40 |
| 8 | Práctica: lo que falta. Después, repaso semanal | 40 + 30 |

## Semana 1: React y el proyecto

Meta: tener un proyecto de Next.js corriendo y entender un componente.

- [Lección 1](01-por-que-y-react.md): componentes, props, estado.
- [Lección 2](02-crear-el-proyecto.md): `create-next-app`, carpetas, `AGENTS.md`, cómo pedir.

Repaso (30 min), sin mirar:

1. Escribe un componente con una prop y un estado.
2. ¿Qué órdenes arrancan, construyen y revisan el proyecto?
3. ¿Qué cuatro partes tiene un buen pedido al agente?

## Semana 2: rutas y la frontera servidor-cliente

Meta: varias páginas con un menú, y un componente de cliente bien colocado.

- [Lección 3](03-app-router.md): carpetas, `page`, `layout`, `Link`, rutas dinámicas.
- [Lección 4](04-servidor-y-cliente.md): qué corre dónde.

Repaso (30 min), sin mirar:

1. Dibuja el árbol de carpetas de tu proyecto y la dirección de cada página.
2. Lista de memoria cuándo hace falta `'use client'`.
3. De la semana 1: escribe otra vez el contador.

## Semana 3: datos y formularios

Meta: la aplicación de notas lee y guarda datos.

- [Lección 5](05-datos-y-cache.md): leer datos, `'use cache'`, `<Suspense>`.
- [Lección 6](06-acciones-y-formularios.md): Server Actions, validación, errores.

Es la semana más densa. Si se alarga, toma dos días de la semana 5.

Repaso (30 min), sin mirar:

1. Los dos caminos para un dato lento y cuándo va cada uno.
2. Los tres pasos de una Server Action.
3. De la semana 2: ¿por qué `'use client'` va lo más abajo posible?

## Semana 4: lo que rodea a la aplicación

Meta: una dirección que responde JSON, pruebas que pasan y la aplicación construida para producción.

- [Lección 7](07-rutas-estilos-acceso.md): route handlers, Tailwind, opciones de autenticación.
- [Lección 8](08-pruebas-y-despliegue.md): Vitest, Node.js, Docker, plataformas.

Repaso (30 min), sin mirar:

1. ¿Server Action o route handler? Un ejemplo de cada uno.
2. ¿En qué tres sitios se comprueban los permisos?
3. De la semana 3: `updateTag` frente a `revalidateTag`.

## Semana 5: proyecto final

Meta: una aplicación pequeña tuya, completa. Las condiciones están al final de la [lección 8](08-pruebas-y-despliegue.md).

| Sesión | Qué haces | Minutos |
|---|---|---|
| 1 | Elegir el proyecto. Escribir en papel las rutas, los datos y los cinco primeros pedidos | 40 |
| 2 | Proyecto nuevo, layout, páginas vacías | 40 |
| 3 | Datos y lista | 45 |
| 4 | Formulario con acción y validación | 45 |
| 5 | Pruebas, `npm run build`, corregir | 40 |
| 6 | Repaso final | 30 |

Repaso final (30 min): explica el proyecto a otra persona, o grábate.
Qué hace cada carpeta, qué corre en el servidor, dónde se valida. Lo que no puedas explicar, vuelve a estudiarlo.

## Después del curso

En este orden:

1. Una base de datos de verdad en lugar del archivo JSON.
2. Inicio de sesión con una biblioteca.
3. Pruebas de extremo a extremo.
4. Desplegar con un dominio propio.

Los enlaces están en [recursos](recursos.md).
