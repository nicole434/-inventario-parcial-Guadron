import { useState, useEffect } from 'react'

const CLAVE = 'inventario'

function leerGuardado() {
  const guardado = localStorage.getItem(CLAVE)
  return guardado ? JSON.parse(guardado) : []
}

export function useInventario() {
  const [items, setItems] = useState(leerGuardado)

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(items))
  }, [items])

  function agregar(nombre, cantidad) {
   const nuevo = {
    id: Date.now(), nombre, cantidad, fecha_registro: new Date().toISOString(),
   }
   setItems((prev) => [...prev, nuevo]);
  }

  function cambiar(id, delta) {
    setItems((prev) => prev.map((i) =>
      i.id === id ? { ...i, cantidad: Math.max(0, i.cantidad + delta) } : i
    ))
  }

  const vaciar = () => setItems([])
  const total = items.reduce((suma, i) => suma + i.cantidad, 0)

  return { items, agregar, cambiar, vaciar, total }
}
