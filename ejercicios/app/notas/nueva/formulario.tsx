'use client'
// Es de cliente porque usa un hook (useActionState) para mostrar errores y el estado "enviando".
import { useActionState } from 'react'
import { crearNotaAccion } from '../acciones'
import type { Estado } from '@/lib/validar'

const estadoInicial: Estado = {
  errores: {},
  mensaje: '',
  valores: { titulo: '', texto: '' },
}

export default function Formulario() {
  // estado: lo último que devolvió la acción. accion: lo que se pone en <form action>.
  // pendiente: true mientras el servidor trabaja.
  const [estado, accion, pendiente] = useActionState(crearNotaAccion, estadoInicial)

  return (
    <form action={accion} className="mt-4 flex flex-col gap-3">
      <label htmlFor="titulo">Título</label>
      <input
        id="titulo"
        name="titulo"
        type="text"
        defaultValue={estado.valores.titulo}
        className="rounded border px-3 py-2"
      />
      {estado.errores.titulo && (
        <p className="text-red-700">{estado.errores.titulo}</p>
      )}

      <label htmlFor="texto">Texto</label>
      <textarea
        id="texto"
        name="texto"
        rows={4}
        defaultValue={estado.valores.texto}
        className="rounded border px-3 py-2"
      />
      {estado.errores.texto && (
        <p className="text-red-700">{estado.errores.texto}</p>
      )}

      <p aria-live="polite">{estado.mensaje}</p>
      <button disabled={pendiente} className="rounded border px-3 py-2">
        {pendiente ? 'Guardando…' : 'Guardar'}
      </button>
    </form>
  )
}
