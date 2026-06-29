import BotonVolver from './BotonVolver'

// Componente reutilizable para mostrar el encabezado de los módulos internos.
// Incluye el logo de CORESA, el nombre del sistema y un botón para volver al menú.

function EncabezadoModulo({ onBack, mostrarRol = false }) {
  return (
    <header className="encabezado-modulo">
      <div className="encabezado-brand">
        <img src="/img/logo-coresa.png" alt="Logo CORESA" />
        <strong>CORESA</strong>
      </div>

      <div className="encabezado-actions">
        {mostrarRol && <span className="rol-admin">Rol: Administrador</span>}
        <BotonVolver onClick={onBack} />
      </div>
    </header>
  )
}

export default EncabezadoModulo