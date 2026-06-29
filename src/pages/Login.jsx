// Pantalla de inicio de sesión del sistema CORESA.
// El diseño se basa en la maqueta realizada para el proyecto formativo.

function Login({ onLogin }) {
  return (
    <main className="login-page">
      <section className="login-card">
        <div className="logo-box">
          <img
            src="/img/logo-coresa.png"
            alt="Logo CORESA"
            className="logo-coresa"
          />
        </div>

        <h2>Iniciar sesión</h2>

        <form className="login-form">
          <label htmlFor="usuario">Usuario</label>
          <input
            type="text"
            id="usuario"
            placeholder="Ej: cajero01"
          />

          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            placeholder="********"
          />

          <button type="button" onClick={onLogin}>
            Ingresar
          </button>
        </form>

        <p className="role-text">
          Acceso por rol: Cajero / Administrador
        </p>
      </section>

      <footer className="login-footer">
      © CORESA - POS con facturación electrónica
      </footer>
    </main>
  )
}

export default Login