// Ruta "/notas". Componente de servidor asíncrono: lee los datos antes de dibujar.
// listarNotas() usa 'use cache', así que esta lista entra en la parte estática de la página.
import Link from 'next/link'
import { listarNotas } from '@/lib/notas'

export default async function PaginaNotas() {
  const notas = await listarNotas()

  return (
    <main>
      <h1 className="text-2xl font-bold">Notas</h1>
      {notas.length === 0 && <p>Todavía no hay notas.</p>}
      <ul className="mt-4 list-disc pl-5">
        {notas.map((nota) => (
          // key: un identificador único para que React distinga cada elemento de la lista
          <li key={nota.id}>
            <Link className="underline" href={`/notas/${nota.id}`}>
              {nota.titulo}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
