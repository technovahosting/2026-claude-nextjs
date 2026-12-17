// Route handler: una dirección que responde datos (JSON), no una página.
// Ruta "/api/notas". En una misma carpeta no puede haber route.ts y page.tsx a la vez.
import { revalidateTag } from 'next/cache'
import { crearNota, listarNotas } from '@/lib/notas'
import { hayErrores, validarNota } from '@/lib/validar'

// GET /api/notas -> lista de notas
export async function GET() {
  const notas = await listarNotas()
  return Response.json(notas)
}

// POST /api/notas con un cuerpo JSON { "titulo": "...", "texto": "..." }
export async function POST(request: Request) {
  // En un proyecto real: comprobar aquí la sesión y los permisos antes de seguir.
  let cuerpo: { titulo?: unknown; texto?: unknown }
  try {
    cuerpo = await request.json()
  } catch {
    return Response.json({ error: 'El cuerpo debe ser JSON.' }, { status: 400 })
  }

  const { errores, valores } = validarNota(cuerpo?.titulo, cuerpo?.texto)
  if (hayErrores(errores)) {
    return Response.json({ errores }, { status: 400 })
  }

  const nota = await crearNota(valores.titulo, valores.texto)

  // Marca la lista como vieja. Con 'max' se sirve la copia anterior mientras se prepara la nueva.
  revalidateTag('notas', 'max')
  return Response.json(nota, { status: 201 })
}
