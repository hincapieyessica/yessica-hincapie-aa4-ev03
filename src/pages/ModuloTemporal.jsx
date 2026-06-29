// Pantalla temporal para validar la navegación entre módulos.
// Más adelante será reemplazada por los módulos reales de CORESA.

function ModuloTemporal({ titulo, descripcion, onBack }) {
  return (
    <main className="module-page">
      <header className="menu-header">
        <div className="menu-brand">
          <img src="/img/logo-coresa.png" alt="Logo CORESA" />
          <strong>CORESA POS</strong>
        </div>

        <button type="button" className="logout-btn" onClick={onBack}>
          Volver al menú
        </button>
      </header>

      <section className="module-content">
        <h1>{titulo}</h1>
        <p>{descripcion}</p>

        <div className="module-placeholder">
          <p>
            Este módulo será desarrollado según los prototipos del sistema CORESA.
          </p>
        </div>
      </section>
    </main>
  )
}

export default ModuloTemporal