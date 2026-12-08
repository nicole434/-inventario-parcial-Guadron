import { useState } from 'react'

export function useToggle(valorInicial = false) {
  const [activo, setActivo] = useState(valorInicial)
  const alternar = () => setActivo((v) => !v)
  return [activo, alternar]
}
