import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL
const CABECERAS = { 'Content-Type': 'application/json' }

// Convierte {"nombre": ["mensaje"]} en un texto para mostrar en pantalla
function mensajeDe(datos) {
  return Object.values(datos).flat().join(' ')
}

export function useInventario() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [errorAccion, setErrorAccion] = useState(null)

  // R3: listar
  async function cargar() {
    try {
      setCargando(true)
      setError(null)
      const res = await fetch(`${API}/api/productos/`)
      if (!res.ok) throw new Error(`Error ${res.status}`)
      setItems(await res.json())
    } catch {
      setError('No se pudo cargar el inventario. Verifique que el servidor esté en marcha.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  // R4: crear
  async function agregar(nombre, cantidad) {
    setErrorAccion(null)
    try {
      const res = await fetch(`${API}/api/productos/`, {
        method: 'POST',
        headers: CABECERAS,
        body: JSON.stringify({ nombre, cantidad }),
      })
      const datos = await res.json()
      if (!res.ok) {
        setErrorAccion(mensajeDe(datos))
        return false
      }
      setItems((prev) => [...prev, datos])
      return true
    } catch {
      setErrorAccion('No se pudo conectar con el servidor.')
      return false
    }
  }

  // R5: actualizar
  async function cambiar(id, delta) {
    const actual = items.find((i) => i.id === id)
    if (!actual) return
    const cantidad = Math.max(0, actual.cantidad + delta)
    if (cantidad === actual.cantidad) return
    setErrorAccion(null)
    try {
      const res = await fetch(`${API}/api/productos/${id}/`, {
        method: 'PATCH',
        headers: CABECERAS,
        body: JSON.stringify({ cantidad }),
      })
      const datos = await res.json()
      if (!res.ok) {
        setErrorAccion(mensajeDe(datos))
        return
      }
      setItems((prev) => prev.map((i) => (i.id === id ? datos : i)))
    } catch {
      setErrorAccion('No se pudo conectar con el servidor.')
    }
  }

  // R6: eliminar
  async function eliminar(id) {
    setErrorAccion(null)
    try {
      const res = await fetch(`${API}/api/productos/${id}/`, { method: 'DELETE' })
      if (res.status !== 204) {
        setErrorAccion(`No se pudo eliminar el producto (error ${res.status}).`)
        return
      }
      setItems((prev) => prev.filter((i) => i.id !== id))
    } catch {
      setErrorAccion('No se pudo conectar con el servidor.')
    }
  }

  const total = items.reduce((suma, i) => suma + i.cantidad, 0)

  return { items, cargando, error, errorAccion, agregar, cambiar, eliminar, total }
}
