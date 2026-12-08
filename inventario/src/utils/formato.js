export function truncarTexto(texto, max) {
  return texto.length > max ? texto.slice(0, max - 1) + '…' : texto
}

function pluralizar(n, singular, plural) {
  return n === 1 ? singular : plural
}

export function formatearUnidades(n) {
  return `${n} ${pluralizar(n, 'unidad', 'unidades')}`
}
