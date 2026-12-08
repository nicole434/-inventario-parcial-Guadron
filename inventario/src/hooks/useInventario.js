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

  const total = items.reduce((suma, i) => suma + i.cantidad, 0)

  // Temporales: se reemplazan en R5 y R6
  const cambiar = () => {}
  const vaciar = () => {}

  return { items, cargando, error, errorAccion, agregar, cambiar, vaciar, total }
}

