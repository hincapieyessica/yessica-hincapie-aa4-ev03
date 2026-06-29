// Módulo de Clientes / Deudas del sistema CORESA.
// Permite visualizar clientes con saldo deudor y registrar abonos simulados.

function Clientes({ onBack }) {
  const clientes = [
    {
      id: 1,
      nombre: 'Pérez Juan',
      documento: '1.020.334',
      saldoDeudor: 12500,
    },
  ]

  const formatearMoneda = (valor) => {
    return `$ ${valor.toLocaleString('es-CO')}`
  }

  const registrarAbono = (cliente) => {
    alert(`Registrar abono para ${cliente.nombre}`)
  }

  return (
    <main className="clientes-maqueta-page">
      <header className="clientes-maqueta-header">
        <div className="clientes-maqueta-brand">
          <img src="/img/logo-coresa.png" alt="Logo CORESA" />
          <strong>CORESA</strong>
        </div>

        <button type="button" className="volver-btn" onClick={onBack}>
          Volver al menú
        </button>
      </header>

      <section className="clientes-maqueta-content">
        <div className="clientes-maqueta-title-row">
          <h1>Clientes / Deudas</h1>

          <button type="button" className="nuevo-cliente-maqueta-btn">
            Nuevo cliente
          </button>
        </div>

        <div className="clientes-maqueta-card">
          <table className="clientes-maqueta-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Cc/Nit</th>
                <th>Saldo deudor</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.documento}</td>
                  <td className="saldo-deudor">
                    {formatearMoneda(cliente.saldoDeudor)}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="abonar-maqueta-btn"
                      onClick={() => registrarAbono(cliente)}
                    >
                      Abonar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default Clientes