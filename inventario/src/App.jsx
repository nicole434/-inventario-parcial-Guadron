import './App.css'
import Inventario from './components/Inventario'

function App() {
  return (
    <>
      <nav className="navbar bg-utla" data-bs-theme="dark">
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="navbar-brand">Inventario UTLA</span>
          <span className="navbar-text small">Facultad de Ingeniería · 102HAD1</span>
        </div>
      </nav>
      <Inventario />
    </>
  )
}

export default App
