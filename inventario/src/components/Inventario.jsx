import { useState } from 'react'
import { useInventario } from '../hooks/useInventario'
import { useCounter } from '../hooks/useCounter'
import { useToggle } from '../hooks/useToggle'
import { truncarTexto, formatearUnidades } from '../utils/formato'
import { fechaLarga, haceCuanto} from '../utils/fechas'

function Inventario() {
  const {
    items, cargando, error, errorAccion,
    agregar, cambiar, eliminar, total,
  } = useInventario()
  const [nombre, setNombre] = useState('')
  const cantidad = useCounter(1)
  const [busqueda, setBusqueda] = useState('')
  const [verResumen, alternarResumen] = useToggle(true)
  const [compacta, alternarCompacta] = useToggle(false)

  async function enviar() {
    if (nombre.trim() === '') return
    const creado = await agregar(nombre, cantidad.valor)
    if (creado) {
      setNombre('')
      cantidad.resetear()
    }
  }

  const visibles = items.filter((i) => i.nombre.includes(busqueda))

  return (
    <div className="container py-4" style={{ maxWidth: '720px' }}>
      <h1 className="h3 text-utla border-bottom pb-2 mb-4">Contador de inventario</h1>

      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-sm-6">
              <input
                className="form-control"
                placeholder="Nombre del producto"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
            <div className="col-sm-3">
              <div className="input-group">
                <button
                  className="btn btn-outline-secondary"
                  onClick={cantidad.decrementar}
                >−</button>
                <span className="form-control text-center">{cantidad.valor}</span>
                <button
                  className="btn btn-outline-secondary"
                  onClick={cantidad.incrementar}
                >+</button>
              </div>
            </div>
            <div className="col-sm-3 d-grid">
              <button className="btn btn-utla" onClick={enviar}>Agregar</button>
            </div>
          </div>
        </div>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Buscar producto"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="d-flex gap-2 mb-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={alternarCompacta}>
          {compacta ? 'Vista normal' : 'Vista compacta'}
        </button>
        <button className="btn btn-outline-secondary btn-sm" onClick={alternarResumen}>
          {verResumen ? 'Ocultar resumen' : 'Mostrar resumen'}
        </button>
      </div>

      {errorAccion && <div className="alert alert-danger">{errorAccion}</div>}

      {cargando && <p className="text-secondary">Cargando...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      <ul className="list-group">
        {visibles.map((i) => (
          <li
            key={i.id}
            className={'list-group-item d-flex align-items-center'
              + (compacta ? ' py-1 small' : '')}
          >
            <span className="flex-grow-1">{truncarTexto(i.nombre, 20)}</span>
              {
                i.fecha_registro &&(
                  <small className='text-secondary me-3' title={fechaLarga(i.fecha_registro)}>
                    {haceCuanto(i.fecha_registro)}
                  </small>
                )
              }

            <span className="badge bg-secondary rounded-pill me-3">{i.cantidad}</span>
            <div className="btn-group btn-group-sm">
              <button
                className="btn btn-outline-secondary"
                onClick={() => cambiar(i.id, -1)}
              >−</button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => cambiar(i.id, 1)}
              >+</button>
            </div>
            <button
              className="btn btn-outline-danger btn-sm ms-2"
              onClick={() => eliminar(i.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {verResumen && (
        <div className="d-flex align-items-center mt-3">
          <span className="text-secondary">
            {items.length} productos · <strong>{formatearUnidades(total)}</strong> en total
          </span>
        </div>
      )}
    </div>
  )
}

export default Inventario