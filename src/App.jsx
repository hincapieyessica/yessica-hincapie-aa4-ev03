import { useState } from 'react'
import Login from './pages/Login'
import MenuPrincipal from './pages/MenuPrincipal'
import ModuloTemporal from './pages/ModuloTemporal'
import Ventas from './pages/Ventas'
import Inventario from './pages/Inventario'
import Clientes from './pages/Clientes'

// Componente principal de la aplicación CORESA.
// Controla la navegación entre Login, Menú Principal y módulos del sistema.

function App() {
  const [pantallaActual, setPantallaActual] = useState('login')

  const modulosTemporales = {
    facturacion: {
      titulo: 'Facturación / Comprobantes',
      descripcion: 'Consulta de facturas, comprobantes, impresión y exportación.',
    },
    caja: {
      titulo: 'Caja',
      descripcion: 'Apertura, cierre, movimientos y arqueo de caja.',
    },
    usuarios: {
      titulo: 'Gestión de Usuarios',
      descripcion: 'Administración de usuarios, roles y estados del sistema.',
    },
  }

  if (pantallaActual === 'login') {
    return <Login onLogin={() => setPantallaActual('menu')} />
  }

  if (pantallaActual === 'menu') {
    return (
      <MenuPrincipal
        onLogout={() => setPantallaActual('login')}
        onNavigate={setPantallaActual}
      />
    )
  }

  if (pantallaActual === 'ventas') {
    return <Ventas onBack={() => setPantallaActual('menu')} />
  }

  if (pantallaActual === 'inventario') {
    return <Inventario onBack={() => setPantallaActual('menu')} />
  }

  if (pantallaActual === 'clientes') {
    return <Clientes onBack={() => setPantallaActual('menu')} />
  }

  const moduloSeleccionado = modulosTemporales[pantallaActual]

  if (!moduloSeleccionado) {
    return (
      <MenuPrincipal
        onLogout={() => setPantallaActual('login')}
        onNavigate={setPantallaActual}
      />
    )
  }

  return (
    <ModuloTemporal
      titulo={moduloSeleccionado.titulo}
      descripcion={moduloSeleccionado.descripcion}
      onBack={() => setPantallaActual('menu')}
    />
  )
}

export default App