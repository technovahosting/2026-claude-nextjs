// Página de la ruta "/". Componente de servidor: no envía JavaScript propio al navegador.
import Contador from './ui/contador'

export default function Page() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Inicio</h1>
      <p>Esta página se dibuja en el servidor. El botón de abajo, en el navegador.</p>
      {/* Un componente de servidor puede usar uno de cliente y pasarle props */}
      <Contador paso={1} />
    </main>
  )
}
