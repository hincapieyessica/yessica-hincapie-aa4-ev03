import { useState } from 'react'

// Módulo de Productos / Inventario del sistema CORESA.
// Simula la gestión de productos, stock, estados y acciones administrativas.

function Inventario({ onBack }) {
  const productosInventario = [
    {
      id: 1,
      producto: 'Producto ejemplo',
      categoria: 'Alimentos',
      sku: 'SKU-001',
      precio: 10000,
      stock: 24,
      estado: 'Disponible',
    },
    {
      id: 2,
      producto: 'Producto bajo stock',
      categoria: 'Bebidas',
      sku: 'SKU-018',
      precio: 7500,
      stock: 3,
      estado: 'Bajo',
    },
    {
      id: 3,
      producto: 'Producto agotado',
      categoria: 'Otros',
      sku: 'SKU-099',
      precio: 4000,
      stock: 0,
      estado: 'Agotado',
    },
  ]

  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [estadoStock, setEstadoStock] = useState('Todos')

  const formatearPrecio = (valor) => {
    return `$ ${valor.toLocaleString('es-CO')}`
  }

  const productosFiltrados = productosInventario.filter((producto) => {
    const texto = busqueda.toLowerCase()

    const coincideBusqueda =
      producto.producto.toLowerCase().includes(texto) ||
      producto.sku.toLowerCase().includes(texto)

    const coincideCategoria =
      categoria === 'Todas' || producto.categoria === categoria

    const coincideEstado =
      estadoStock === 'Todos' || producto.estado === estadoStock

    return coincideBusqueda && coincideCategoria && coincideEstado
  })

  return (
    <main className="inventario-page">
      <header className="inventario-header">
        <div className="inventario-brand">
          <img src="/img/logo-coresa.png" alt="Logo CORESA" />
          <strong>CORESA</strong>
        </div>

        <div className="inventario-header-actions">
          <span className="rol-admin">Rol: Administrador</span>
          <button type="button" className="volver-btn" onClick={onBack}>
            Volver al menú
          </button>
        </div>
      </header>

      <section className="inventario-content">
        <div className="inventario-title-row">
          <div>
            <h1>Productos / Inventario</h1>
            <p>Gestión de productos, stock y alertas (maqueta).</p>
          </div>

          <span className="solo-admin">Solo Admin</span>
        </div>

        <div className="inventario-layout">
          <aside className="inventario-left">
            <div className="inventario-card">
              <h2>Acciones rápidas</h2>

              <button type="button" className="btn-primary-full">
                Nuevo producto
              </button>

              <button type="button" className="btn-outline-full">
                Importar (CSV)
              </button>

              <button type="button" className="btn-outline-full">
                Ajuste de stock
              </button>
            </div>

            <div className="inventario-card">
              <h2>Filtros</h2>

              <label htmlFor="buscarInventario">Buscar</label>
              <input
                id="buscarInventario"
                type="text"
                placeholder="Nombre, SKU o código"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
              />

              <label htmlFor="categoriaInventario">Categoría</label>
              <select
                id="categoriaInventario"
                value={categoria}
                onChange={(event) => setCategoria(event.target.value)}
              >
                <option value="Todas">Todas</option>
                <option value="Alimentos">Alimentos</option>
                <option value="Bebidas">Bebidas</option>
                <option value="Otros">Otros</option>
              </select>

              <label htmlFor="estadoInventario">Estado de stock</label>
              <select
                id="estadoInventario"
                value={estadoStock}
                onChange={(event) => setEstadoStock(event.target.value)}
              >
                <option value="Todos">Todos</option>
                <option value="Disponible">Disponible</option>
                <option value="Bajo">Bajo</option>
                <option value="Agotado">Agotado</option>
              </select>
            </div>
          </aside>

          <section className="inventario-right">
            <div className="inventario-list-header">
              <h2>Listado de productos</h2>
              <span className="estado-activo">Estado: Activo</span>
            </div>

            <table className="inventario-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>SKU</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {productosFiltrados.map((producto) => (
                  <tr key={producto.id}>
                    <td>
                      <strong>{producto.producto}</strong>
                      <small>Categoría: {producto.categoria}</small>
                    </td>
                    <td>{producto.sku}</td>
                    <td>{formatearPrecio(producto.precio)}</td>
                    <td>{producto.stock}</td>
                    <td>
                      <span className={`estado-stock ${producto.estado.toLowerCase()}`}>
                        {producto.estado}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="editar-btn">
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="inventario-footer-table">
              <span>Mostrando {productosFiltrados.length} productos</span>

              <div className="paginacion">
                <button type="button">Anterior</button>
                <button type="button" className="pagina-activa">1</button>
                <button type="button">Siguiente</button>
              </div>
            </div>
          </section>
        </div>

        <div className="inventario-nota">
          <strong>Nota:</strong> Esta pantalla corresponde a una maqueta visual.
          Las operaciones de creación, edición, importación y actualización de stock
          se implementarán en fases posteriores.
        </div>
      </section>
    </main>
  )
}

export default Inventario