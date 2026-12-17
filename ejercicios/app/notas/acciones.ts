'use server'
// 'use server' al inicio del archivo: todas las funciones exportadas son Server Functions.
// Se ejecutan en el servidor, pero el navegador puede llamarlas con una petición POST.
// Por eso se tratan como una dirección pública: validar siempre y, en un proyecto real,
// comprobar aquí mismo quién es la persona y si tiene permiso.
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { crearNota } from '@/lib/notas'
import { hayErrores, validarNota, type Estado } from '@/lib/validar'

// Con useActionState, el primer parámetro es el estado anterior y el segundo, el formulario.
export async function crearNotaAccion(
  estadoPrevio: Estado,
  formData: FormData
): Promise<Estado> {
  const { errores, valores } = validarNota(
    formData.get('titulo'),
    formData.get('texto')
  )

  if (hayErrores(errores)) {
    // No se guarda nada: se devuelve el estado para que el formulario muestre los errores.
    return { errores, mensaje: 'Revisa los campos marcados.', valores }
  }

  await crearNota(valores.titulo, valores.texto)

  updateTag('notas') // la lista en caché caduca ya: la persona ve su nota al instante
  redirect('/notas') // nada de lo que siga a redirect se ejecuta
}
