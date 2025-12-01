# 🌊 Sooma Flow

<div align="center">

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Sistema de gestión empresarial moderno, rápido y elegante**

[Ver Demo](#-características) · [Reportar Bug](../../issues) · [Solicitar Feature](../../issues)

</div>

---

## 📋 Tabla de Contenidos

- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Roadmap](#-roadmap)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)
- [Contacto](#-contacto)

---

## 🚀 Sobre el Proyecto

**Sooma Flow** es un sistema de gestión empresarial completo y moderno, diseñado para pequeñas y medianas empresas que buscan digitalizar sus operaciones. Con una interfaz intuitiva y elegante, permite gestionar clientes, productos, facturación y más, todo desde un solo lugar.

### ✨ ¿Por qué Sooma Flow?

- 🎨 **Diseño Moderno**: Interfaz limpia y profesional con soporte para modo claro/oscuro
- ⚡ **Rápido y Eficiente**: Construido con Vite para un rendimiento óptimo
- 📱 **Totalmente Responsive**: Funciona perfectamente en desktop, tablet y móvil
- 🔐 **Seguro**: Sistema de autenticación con gestión de usuarios y roles
- 🎯 **Fácil de Usar**: Diseño intuitivo que no requiere capacitación

---

## ✨ Características

### 🔐 Autenticación
- Sistema de login seguro con validación de credenciales
- Múltiples usuarios con roles (Administrador, Ventas)
- Función "Recordarme" para mayor comodidad
- Recuperación de contraseña (próximamente)

### 👥 Gestión de Clientes
- Base de datos completa de clientes
- Información detallada (contacto, dirección, datos fiscales)
- Filtrado y búsqueda avanzada
- Estados (activo/inactivo)
- Notas y seguimiento

### 📦 Gestión de Productos
- Catálogo completo de productos
- Búsqueda en tiempo real
- Visualización en tabla con información clave
- (Próximamente: Control de stock, categorías, imágenes)

### 💰 Facturación
- **Crear facturas**: Formulario completo con selección de cliente e items
- **Ver detalles**: Modal con información completa de cada factura
- **Gestión de items**: Agregar múltiples productos/servicios por factura
- **Cálculos automáticos**: Subtotal, IVA (21%) y total
- **Estados**: Pagada, Pendiente, Vencida
- **Filtros**: Por estado y búsqueda por número/cliente
- **Estadísticas**: Cards con métricas en tiempo real

### 📊 Dashboard
- Estadísticas visuales con gráficos
- Métricas clave del negocio
- Actividad reciente
- Vista general del estado de la empresa

### ⚙️ Configuración
- **Perfil de usuario**: Editar nombre y rol
- **Tema**: Alternar entre modo claro y oscuro
- **Cerrar sesión**: Salir de forma segura

---

## 🛠️ Tecnologías

### Frontend
- **[React 19.1.1](https://react.dev/)** - Biblioteca de UI
- **[TypeScript 5.9.3](https://www.typescriptlang.org/)** - Tipado estático
- **[Vite 7.1.7](https://vitejs.dev/)** - Build tool y dev server
- **[React Router 7.9.5](https://reactrouter.com/)** - Enrutamiento
- **[TailwindCSS 3.4](https://tailwindcss.com/)** - Estilos utilitarios

### UI Components
- **[Lucide React](https://lucide.dev/)** - Iconos
- **[Recharts](https://recharts.org/)** - Gráficos y visualizaciones
- **[Radix UI](https://www.radix-ui.com/)** - Componentes accesibles

### Desarrollo
- **[ESLint](https://eslint.org/)** - Linting
- **[PostCSS](https://postcss.org/)** - Procesamiento de CSS
- **[Autoprefixer](https://autoprefixer.github.io/)** - Prefijos CSS automáticos

---

## 📦 Instalación

### Prerrequisitos

- Node.js >= 18.0.0
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/sooma-flow.git
cd sooma-flow
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

### Otros comandos

```bash
# Compilar para producción
npm run build

# Preview de la build de producción
npm run preview

# Ejecutar linter
npm run lint
```

---

## 🎮 Uso

### Iniciar Sesión

Usuarios de prueba disponibles:

| Email | Contraseña | Rol |
|-------|-----------|-----|
| `ramireznicc@proton.me` | `messi4395` | Administrador |
| `test@test.com` | `1234` | Ventas |

### Navegación

- **Dashboard**: Vista general y estadísticas
- **Productos**: Catálogo de productos
- **Clientes**: Gestión de clientes
- **Facturación**: Crear y gestionar facturas
- **Configuración**: Perfil y preferencias

### Crear una Factura

1. Ve a **Facturación**
2. Haz clic en **"Nueva Factura"**
3. Selecciona un **cliente** del dropdown
4. Define las **fechas** (emisión y vencimiento)
5. Agrega **items**:
   - Descripción del producto/servicio
   - Cantidad
   - Precio unitario
6. Revisa el **resumen** (Subtotal + IVA + Total)
7. Haz clic en **"Crear Factura"**

---

## 📁 Estructura del Proyecto

```
sooma-flow/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables
│   │   └── ui/         # Componentes de UI (Button, Input, Card, etc.)
│   ├── contexts/       # Contextos de React (User, Theme)
│   ├── data/           # Datos mock (clientes, productos, facturas)
│   ├── hooks/          # Custom hooks
│   ├── layouts/        # Layouts (Sidebar, Header, Footer)
│   ├── pages/          # Páginas/vistas
│   │   ├── auth/       # Login, ForgotPassword
│   │   ├── billing/    # Facturación
│   │   ├── customers/  # Clientes
│   │   ├── dashboard/  # Dashboard
│   │   ├── products/   # Productos
│   │   └── settings/   # Configuración
│   ├── styles/         # Estilos globales y tema
│   ├── lib/            # Utilidades
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 🗺️ Roadmap

### Versión 0.2.0 (En desarrollo)
- [ ] Sistema de inventario con control de stock
- [ ] Alertas de stock bajo
- [ ] Exportación de facturas a PDF
- [ ] Envío de facturas por email
- [ ] Reportes y analíticas avanzadas

### Versión 0.3.0 (Planeado)
- [ ] Sistema de ventas/órdenes
- [ ] Punto de venta (POS)
- [ ] Gestión de proveedores
- [ ] Multi-moneda
- [ ] API REST

### Versión 1.0.0 (Futuro)
- [ ] Integración con sistemas de pago (Stripe, MercadoPago)
- [ ] Notificaciones en tiempo real
- [ ] App móvil (React Native)
- [ ] Backend con base de datos real
- [ ] Autenticación 2FA

---

## 🤝 Contribuir

Las contribuciones son lo que hacen a la comunidad open source un lugar increíble para aprender, inspirar y crear. Cualquier contribución que hagas será **muy apreciada**.

### Cómo contribuir

1. Fork el proyecto
2. Crea tu Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica increíble'`)
4. Push a la Branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guías de estilo

- Usa **TypeScript** para todos los archivos
- Sigue las convenciones de **ESLint**
- Escribe **código limpio y comentado**
- Usa **commits semánticos** (feat, fix, docs, etc.)

---

## 📄 Licencia

Distribuido bajo la Licencia MIT. Ver `LICENSE` para más información.

---

## 👤 Autor

**Nicolás Ramírez**

- Email: ramireznicc@proton.me
- GitHub: [@ramireznicc](https://github.com/ramireznicc)

---

## 💖 Agradecimientos

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Recharts](https://recharts.org/)

---

<div align="center">

**Hecho con ❤️ por [Sooma Works](https://soomaworks.com)**

*v0.1.0 - 2025*

</div>
