// Prueba de un componente de cliente: se dibuja, se hace clic y se mira lo que aparece.
import { expect, test } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import Contador from '../app/ui/contador'

test('el contador suma al hacer clic', () => {
  render(<Contador paso={2} />)
  expect(screen.getByText('0 clic')).toBeDefined()

  fireEvent.click(screen.getByRole('button', { name: 'Sumar 2' }))

  expect(screen.getByText('2 clic')).toBeDefined()
})
