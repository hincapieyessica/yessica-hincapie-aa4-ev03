// Datos de prueba para simular la información del sistema CORESA.
// Estos datos permiten mostrar productos, clientes, facturas y movimientos de caja
// sin necesidad de conectar todavía una base de datos.

export const productos = [
  {
    id: 1,
    codigo: 'P001',
    nombre: 'Arroz Diana 500g',
    categoria: 'Granos',
    precio: 2800,
    stock: 35,
  },
  {
    id: 2,
    codigo: 'P002',
    nombre: 'Aceite vegetal 900ml',
    categoria: 'Aceites',
    precio: 9800,
    stock: 18,
  },
  {
    id: 3,
    codigo: 'P003',
    nombre: 'Panela redonda',
    categoria: 'Endulzantes',
    precio: 3500,
    stock: 24,
  },
  {
    id: 4,
    codigo: 'P004',
    nombre: 'Café molido 250g',
    categoria: 'Bebidas',
    precio: 12500,
    stock: 12,
  },
  {
    id: 5,
    codigo: 'P005',
    nombre: 'Leche entera 1L',
    categoria: 'Lácteos',
    precio: 4200,
    stock: 30,
  },
]

export const clientes = [
  {
    id: 1,
    nombre: 'María González',
    documento: '1020304050',
    telefono: '3001234567',
    deuda: 0,
  },
  {
    id: 2,
    nombre: 'Carlos Ramírez',
    documento: '1122334455',
    telefono: '3015558899',
    deuda: 25000,
  },
  {
    id: 3,
    nombre: 'Ana Martínez',
    documento: '1098765432',
    telefono: '3102223344',
    deuda: 12000,
  },
]

export const facturas = [
  {
    id: 1,
    numero: 'F001',
    cliente: 'María González',
    fecha: '2026-06-27',
    total: 22400,
    estado: 'Pagada',
  },
  {
    id: 2,
    numero: 'F002',
    cliente: 'Carlos Ramírez',
    fecha: '2026-06-27',
    total: 35500,
    estado: 'Pendiente',
  },
]

export const movimientosCaja = [
  {
    id: 1,
    tipo: 'Ingreso',
    descripcion: 'Venta de productos',
    valor: 22400,
  },
  {
    id: 2,
    tipo: 'Ingreso',
    descripcion: 'Abono de cliente',
    valor: 15000,
  },
  {
    id: 3,
    tipo: 'Egreso',
    descripcion: 'Compra de bolsas',
    valor: 8000,
  },
]