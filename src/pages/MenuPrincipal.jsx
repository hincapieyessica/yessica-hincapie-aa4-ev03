// Pantalla de Menú Principal del sistema CORESA POS.
// Muestra los módulos principales disponibles para el usuario.

function MenuPrincipal({ onLogout, onNavigate }) {
  return (
    <main className="menu-page">
      <header className="menu-header">
        <div className="menu-brand">
          <img src="/img/logo-coresa.png" alt="Logo CORESA" />
          <strong>CORESA POS</strong>
        </div>

        <div className="menu-actions">
          <span className="status-badge">ONLINE</span>
          <button type="button" className="logout-btn" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="menu-content">
        <div className="menu-title">
          <h1>Menú Principal</h1>
          <p>Selecciona un módulo para continuar.</p>
        </div>

        <div className="menu-grid">
          <article className="menu-card" onClick={() => onNavigate('ventas')}>
            <div className="card-icon">💳</div>
            <h2>Ventas (POS)</h2>
            <p>Registrar productos, pagos y finalizar venta.</p>
          </article>

          <article className="menu-card" onClick={() => onNavigate('facturacion')}>
            <div className="card-icon">🧾</div>
            <h2>Facturación / Comprobantes</h2>
            <p>Consultar facturas, imprimir o exportar.</p>
          </article>

          <article className="menu-card" onClick={() => onNavigate('clientes')}>
            <div className="card-icon">👥</div>
            <h2>Clientes / Deudas</h2>
            <p>Gestión de clientes y cuentas por cobrar.</p>
          </article>

          <article className="menu-card" onClick={() => onNavigate('caja')}>
            <div className="card-icon">🏦</div>
            <h2>Caja</h2>
            <p>Apertura, cierre y arqueo de caja.</p>
          </article>

          <article className="menu-card" onClick={() => onNavigate('inventario')}>
            <span className="admin-badge">Solo Admin</span>
            <div className="card-icon">📦</div>
            <h2>Productos / Inventario</h2>
            <p>Gestión de productos, stock y alertas.</p>
          </article>

          <article className="menu-card" onClick={() => onNavigate('usuarios')}>
            <span className="admin-badge">Solo Admin</span>
            <div className="card-icon">🔐</div>
            <h2>Gestión de Usuarios</h2>
            <p>Crear, editar y desactivar usuarios.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default MenuPrincipal