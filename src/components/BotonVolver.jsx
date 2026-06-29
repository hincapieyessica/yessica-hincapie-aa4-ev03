// Componente reutilizable para regresar al menú principal.
// Se usa en los módulos internos del sistema CORESA.

function BotonVolver({ onClick }) {
  return (
    <button type="button" className="volver-btn" onClick={onClick}>
      Volver al menú
    </button>
  )
}

export default BotonVolver