// Ruta dinámica "/notas/loquesea". La carpeta [id] captura ese trozo de la dirección.
// params es una promesa: solo se conoce cuando llega la visita.
// Por eso se lee dentro de <Suspense>: lo de fuera se envía al instante y la nota llega después.
import { Suspense } from 'react'
import { buscarNota } from '@/lib/notas'

type Props = { params: Promise<{ id: string }> }

export default function PaginaNota({ params }: Props) {
  return (
    <main>
      <Suspense fallback={<p>Cargando la nota…</p>}>
        <Nota params={params} />
      </Suspense>
    </main>
  )
}

async function Nota({ params }: Props) {
  const { id } = await params
  const nota = await buscarNota(id)

  if (!nota) {
    return <p>No existe una nota con ese identificador.</p>
  }

  return (
    <article>
      <h1 className="text-2xl font-bold">{nota.titulo}</h1>
      <p className="mt-2">{nota.texto}</p>
    </article>
  )
}
