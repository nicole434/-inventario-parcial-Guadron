import { useState } from 'react'

export function useCounter(valorInicial = 0) {
  const [valor, setValor] = useState(valorInicial)
  const incrementar = () => setValor(v => v + 1)
  const decrementar = () => setValor(v => Math.max(0, v - 1))
  const resetear = () => setValor(valorInicial)
  return { valor, incrementar, decrementar, resetear }
}
