// Prueba de una función pura: entra un valor, se comprueba lo que sale.
import { expect, test } from 'vitest'
import { hayErrores, validarNota } from '../lib/validar'

test('acepta una nota correcta y quita los espacios sobrantes', () => {
  const { errores, valores } = validarNota('  Comprar pan  ', 'Antes de las 8')
  expect(hayErrores(errores)).toBe(false)
  expect(valores.titulo).toBe('Comprar pan')
})

test('rechaza un título corto', () => {
  const { errores } = validarNota('ab', 'Texto')
  expect(errores.titulo).toBeDefined()
  expect(errores.texto).toBeUndefined()
})

test('rechaza un texto vacío', () => {
  const { errores } = validarNota('Título', '   ')
  expect(errores.texto).toBeDefined()
})

test('no se rompe si llega algo que no es texto', () => {
  const { errores } = validarNota(null, 42)
  expect(errores.titulo).toBeDefined()
  expect(errores.texto).toBeDefined()
})
