'use client'
// 'use client' va en la primera línea: este componente necesita estado y eventos,
// así que su código también viaja al navegador.
import { useState } from 'react'

export default function Contador({ paso = 1 }: { paso?: number }) {
  // cuenta: el valor actual. setCuenta: la función que lo cambia y vuelve a dibujar.
  const [cuenta, setCuenta] = useState(0)

  return (
    <div className="mt-4">
      <p>{cuenta} clic</p>
      <button
        className="rounded border px-3 py-2"
        onClick={() => setCuenta(cuenta + paso)}
      >
        Sumar {paso}
      </button>
    </div>
  )
}
