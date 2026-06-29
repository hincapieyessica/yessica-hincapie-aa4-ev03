import { useState } from 'react'
import { productos } from '../data/datos'
import EncabezadoModulo from '../components/EncabezadoModulo'

// Módulo de Ventas POS basado en la maqueta del proyecto CORESA.
// Permite simular una venta, agregar productos, calcular subtotal, IVA y total.

function Ventas({ onBack }) {
  const productoInicial = {
    id: 100,
    nombre: 'Producto ejemplo',
    precio: 10000,
    cantidad: 1,
  }

  const [busqueda, setBusqueda] = useState('')
  const [carrito, setCarrito] = useState([productoInicial])
  const [metodoPago, setMetodoPago] = useState('Efectivo')

  const formatoMoneda = (valor) => {
    return `$ ${valor.toLocaleString('es-CO')}`
  }

  const productosFiltrados = productos.filter((producto) => {
    const textoBusqueda = busqueda.toLowerCase()

    return (
      producto.nombre.toLowerCase().includes(textoBusqueda) ||
      producto.codigo.toLowerCase().includes(textoBusqueda)
    )
  })

  const agregarProducto = (producto) => {
    const productoExistente = carrito.find((item) => item.id === producto.id)

    if (productoExistente) {
      const nuevoCarrito = carrito.map((item) =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )

      setCarrito(nuevoCarrito)
      return
    }

    setCarrito([
      ...carrito,
      {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: 1,
      },
    ])
  }

  const eliminarProducto = (idProducto) => {
    const nuevoCarrito = carrito.filter((producto) => producto.id !== idProducto)
    setCarrito(nuevoCarrito)
  }

  const subtotal = carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad,
    0
  )

  const iva = subtotal * 0.19
  const total = subtotal + iva

  const finalizarVenta = () => {
    if (carrito.length === 0) {
      alert('Debe agregar al menos un producto a la venta.')
      return
    }

    alert('Venta finalizada correctamente.')
    setCarrito([])
    setBusqueda('')
    setMetodoPago('Efectivo')
  }

  return (
    <main className="ventas-page">
      <EncabezadoModulo onBack={onBack} />

      <section className="ventas-content">
        <div className="ventas-main">
          <div className="ventas-title">
            <h1>Ventas (POS)</h1>
            <p>Escanea o busca productos para agregar al carrito.</p>
          </div>

          <div className="search-card">
            <input
              type="text"
              placeholder="Escanear código o buscar por nombre..."
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
            />

            {busqueda && (
              <div className="search-results">
                {productosFiltrados.map((producto) => (
                  <button
                    type="button"
                    key={producto.id}
                    onClick={() => {
                      agregarProducto(producto)
                      setBusqueda('')
                    }}
                  >
                    <span>{producto.nombre}</span>
                    <strong>{formatoMoneda(producto.precio)}</strong>
                  </button>
                ))}
              </div>
            )}
          </div>

          <table className="ventas-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cant.</th>
                <th>Precio</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {carrito.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-cell">
                    No hay productos agregados.
                  </td>
                </tr>
              ) : (
                carrito.map((producto) => (
                  <tr key={producto.id}>
                    <td>{producto.nombre}</td>
                    <td>{producto.cantidad}</td>
                    <td>{formatoMoneda(producto.precio)}</td>
                    <td>{formatoMoneda(producto.precio * producto.cantidad)}</td>
                    <td>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => eliminarProducto(producto.id)}
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <aside className="resumen-card">
          <h2>Resumen de Venta</h2>

          <div className="resumen-line">
            <span>Subtotal:</span>
            <strong>{formatoMoneda(subtotal)}</strong>
          </div>

          <div className="resumen-line">
            <span>IVA (19%):</span>
            <strong>{formatoMoneda(iva)}</strong>
          </div>

          <div className="resumen-total">
            <span>Total:</span>
            <strong>{formatoMoneda(total)}</strong>
          </div>

          <hr />

          <label htmlFor="metodoPago">MÉTODO DE PAGO</label>
          <select
            id="metodoPago"
            value={metodoPago}
            onChange={(event) => setMetodoPago(event.target.value)}
          >
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Transferencia">Transferencia</option>
          </select>

          <button type="button" className="finalizar-btn" onClick={finalizarVenta}>
            Finalizar Venta
          </button>
        </aside>
      </section>
    </main>
  )
}

export default Ventas