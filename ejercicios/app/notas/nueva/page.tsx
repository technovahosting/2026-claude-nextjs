// Ruta "/notas/nueva". Página de servidor que muestra un formulario de cliente.
import Formulario from './formulario'

export default function PaginaNueva() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Nueva nota</h1>
      <Formulario />
    </main>
  )
}
