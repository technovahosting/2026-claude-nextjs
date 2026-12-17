// Validación pura: no usa Next.js ni React. Por eso es lo más fácil de probar.
// Se usa en el servidor (Server Action y route handler). Nunca confíes solo en el navegador.

export type Errores = { titulo?: string; texto?: string }

export type Estado = {
  errores: Errores
  mensaje: string
  valores: { titulo: string; texto: string }
}

export function validarNota(titulo: unknown, texto: unknown) {
  // Lo que llega de un formulario puede no ser texto: se comprueba antes de usarlo.
  const valores = {
    titulo: typeof titulo === 'string' ? titulo.trim() : '',
    texto: typeof texto === 'string' ? texto.trim() : '',
  }
  const errores: Errores = {}

  if (valores.titulo.length < 3) {
    errores.titulo = 'El título necesita al menos 3 letras.'
  } else if (valores.titulo.length > 60) {
    errores.titulo = 'El título admite 60 letras como máximo.'
  }
  if (valores.texto.length === 0) {
    errores.texto = 'Escribe el texto de la nota.'
  } else if (valores.texto.length > 500) {
    errores.texto = 'El texto admite 500 letras como máximo.'
  }

  return { errores, valores }
}

export function hayErrores(errores: Errores) {
  return Object.keys(errores).length > 0
}
