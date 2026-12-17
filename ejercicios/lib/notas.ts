// Capa de datos. Guarda las notas en un archivo JSON para no depender de una base de datos.
// En un proyecto real, aquí irían las consultas a la base de datos.
// Aviso: en muchas plataformas el disco no se conserva entre despliegues. Sirve para practicar.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cacheLife, cacheTag } from 'next/cache'

export type Nota = { id: string; titulo: string; texto: string }

const ARCHIVO = join(process.cwd(), 'datos', 'notas.json')

async function leerArchivo(): Promise<Nota[]> {
  return JSON.parse(await readFile(ARCHIVO, 'utf-8'))
}

// Lectura con caché: el resultado se guarda y se reutiliza entre visitas.
export async function listarNotas(): Promise<Nota[]> {
  'use cache'
  cacheLife('hours') // cuánto dura como máximo sin volver a leer
  cacheTag('notas') // etiqueta para poder invalidarla después de escribir
  return leerArchivo()
}

export async function buscarNota(id: string): Promise<Nota | undefined> {
  const notas = await listarNotas()
  return notas.find((nota) => nota.id === id)
}

// Escritura: nunca se guarda en caché. Quien la llama debe invalidar la etiqueta 'notas'.
export async function crearNota(titulo: string, texto: string): Promise<Nota> {
  const notas = await leerArchivo()
  const nota: Nota = { id: Date.now().toString(36), titulo, texto }
  notas.push(nota)
  await writeFile(ARCHIVO, JSON.stringify(notas, null, 2), 'utf-8')
  return nota
}
