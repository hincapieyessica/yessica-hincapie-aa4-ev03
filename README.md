# CORESA POS - Componente Front-End

## Evidencia

**GA7-220501096-AA4-EV03 - Componente front-end del proyecto formativo y proyectos de clase**

## Aprendiz

**Yessica Hincapié Londoño**

## Descripción del proyecto

Este proyecto corresponde al desarrollo del componente front-end del sistema **CORESA POS**, una aplicación orientada a la gestión de ventas, inventario, clientes, deudas, caja, facturación y usuarios.

La interfaz fue desarrollada con **React** y se basa en las maquetas creadas previamente para el proyecto formativo. El objetivo principal es representar visualmente los módulos principales del sistema y permitir una navegación funcional entre las pantallas.

## Tecnologías utilizadas

* React
* Vite
* JavaScript
* HTML
* CSS
* Git

## Módulos desarrollados

### Login

Pantalla de inicio de sesión del sistema CORESA. Incluye logo, campos de usuario y contraseña, botón de ingreso y texto relacionado con el acceso por rol.

### Menú Principal

Pantalla principal del sistema. Permite acceder a los módulos de ventas, facturación, clientes, caja, inventario y gestión de usuarios.

### Ventas POS

Módulo que permite simular el registro de una venta. Incluye buscador de productos, tabla de productos agregados, cálculo de subtotal, IVA, total, método de pago y botón para finalizar venta.

### Productos / Inventario

Módulo administrativo para visualizar productos, stock, estados de inventario y acciones rápidas como nuevo producto, importar CSV y ajuste de stock.

### Clientes / Deudas

Módulo para visualizar clientes con saldo deudor. Incluye tabla con cliente, documento, saldo deudor y acción para registrar abonos.

### Módulos temporales

También se incluyeron pantallas temporales para Facturación, Caja y Gestión de Usuarios, con el fin de validar la navegación general del sistema.

## Componentes reutilizables

El proyecto incluye componentes reutilizables para mejorar la organización del código:

* `BotonVolver`
* `EncabezadoModulo`

Estos componentes permiten reutilizar partes comunes de la interfaz, como el encabezado de los módulos y el botón para regresar al menú principal.

## Estructura del proyecto

```text
src/
├── components/
│   ├── BotonVolver.jsx
│   └── EncabezadoModulo.jsx
├── data/
│   └── datos.js
├── pages/
│   ├── Clientes.jsx
│   ├── Inventario.jsx
│   ├── Login.jsx
│   ├── MenuPrincipal.jsx
│   ├── ModuloTemporal.jsx
│   └── Ventas.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Cómo ejecutar el proyecto

Para ejecutar el proyecto en un entorno local, se deben seguir estos pasos:

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

3. Abrir en el navegador la dirección indicada por Vite, normalmente:

```text
http://localhost:5173/
```

## Cumplimiento de la evidencia

Este proyecto cumple con los criterios solicitados porque:

* Presenta un componente front-end funcional del proyecto CORESA.
* Está basado en los prototipos y maquetas elaboradas previamente.
* Incluye navegación funcional entre pantallas.
* Contiene archivos fuente organizados por componentes, páginas y datos.
* Incluye comentarios en el código.
* Utiliza React para la construcción de la interfaz.
* Está preparado para ser versionado con Git y subido a GitHub.

## Nota

El proyecto corresponde a una maqueta funcional front-end. Algunas acciones como crear productos, registrar clientes, guardar abonos o generar facturas se encuentran simuladas y podrán conectarse a una base de datos o backend en fases posteriores.
