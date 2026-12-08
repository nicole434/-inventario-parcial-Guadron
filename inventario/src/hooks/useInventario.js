import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL

export function useInventario() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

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

  const total = items.reduce((suma, i) => suma + i.cantidad, 0)

  // Temporales: se reemplazan en R4, R5 y R6
  const agregar = () => {}
  const cambiar = () => {}
  const vaciar = () => {}

  return { items, cargando, error, agregar, cambiar, vaciar, total }
}

