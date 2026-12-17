# Ejercicios

Código pequeño y real que acompaña las lecciones. Juntos forman una aplicación mínima de **notas**:
una lista, el detalle de una nota, un formulario para crear y una dirección que responde JSON.

No es un proyecto completo. Le faltan `package.json`, `node_modules/` y la configuración.
Eso lo crea `create-next-app` en la lección 2. Después copias estos archivos encima.

## Cómo usarlos

1. Crea tu proyecto con la lección 2. Queda en `practica/mi-app` (esa carpeta no se sube al repositorio).
2. Copia el **contenido** de `ejercicios/` dentro de `practica/mi-app/`. Acepta reemplazar `app/layout.tsx` y `app/page.tsx`.
3. Arranca con `npm run dev` y abre `http://localhost:3000`.

Mejor todavía: no copies todo de golpe. En cada lección, **escribe tú** el archivo (o pídeselo al agente)
y usa el de aquí para comparar.

## Qué archivo va con qué lección

| Archivo | Qué muestra | Lección |
|---|---|---|
| `app/layout.tsx` | Layout raíz con menú | 3 |
| `app/page.tsx` | Página de inicio | 3 |
| `app/ui/contador.tsx` | Componente de cliente con estado | 1 y 4 |
| `lib/notas.ts` | Lectura con caché y escritura | 5 |
| `app/notas/page.tsx` | Componente de servidor que lee datos | 5 |
| `app/notas/[id]/page.tsx` | Ruta dinámica y `<Suspense>` | 3 y 5 |
| `lib/validar.ts` | Validación sin dependencias | 6 |
| `app/notas/acciones.ts` | Server Action | 6 |
| `app/notas/nueva/formulario.tsx` | Formulario con errores y estado «enviando» | 6 |
| `app/api/notas/route.ts` | Route handler con `GET` y `POST` | 7 |
| `__tests__/` y `vitest.config.mts` | Pruebas | 8 |
| `Dockerfile` y `.dockerignore` | Despliegue propio | 8 |

## Lo que debes saber antes de fiarte

- Están escritos para **Next.js 16.5** con las opciones recomendadas de `create-next-app`
  (TypeScript, Tailwind, sin carpeta `src/`, Cache Components activado, alias `@/`).
- La validación (`lib/validar.ts`) se ejecutó y funciona. **El resto no se ejecutó dentro de un proyecto
  real** en el equipo donde se escribió el curso: ahí no se instalaron dependencias.
  Si algo falla, es un buen ejercicio: pásale el error al agente y pídele que lo compare con la documentación.
- Las notas se guardan en `datos/notas.json`. Sirve para practicar. En producción se usa una base de datos.
- Ningún ejercicio comprueba quién es la persona. La lección 7 explica qué falta.

## Probar el route handler

Con el servidor de desarrollo encendido:

```
curl http://localhost:3000/api/notas
curl -X POST http://localhost:3000/api/notas -H "Content-Type: application/json" -d "{\"titulo\":\"Desde curl\",\"texto\":\"Hola\"}"
```

La segunda orden debe responder con la nota creada y el código 201.
