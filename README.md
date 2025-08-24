# 🗺️ Sistema de Sucursales con Mapa Interactivo

Un sistema completo de React para mostrar y gestionar sucursales en un mapa interactivo, con vista pública para clientes y panel administrativo para gestión.

## 📋 Características

### Vista Pública (para clientes)
- ✅ Mapa interactivo con todas las sucursales
- ✅ Lista de sucursales con información detallada
- ✅ Animaciones suaves al seleccionar sucursales
- ✅ Enlaces directos a Google Maps y Waze
- ✅ Búsqueda y filtrado de sucursales
- ✅ Diseño responsive y moderno

### Vista Administrativa (para gestión)
- ✅ CRUD completo de sucursales (Crear, Leer, Actualizar, Eliminar)
- ✅ Formularios con validación completa
- ✅ Geocodificación automática de direcciones
- ✅ Importación/exportación de datos en JSON
- ✅ Gestión de estado persistente (LocalStorage)
- ✅ Controles administrativos avanzados

### Características Técnicas
- ✅ React 18 con Hooks y Context API
- ✅ Componentes modulares y reutilizables
- ✅ Mapas con React-Leaflet y OpenStreetMap
- ✅ Estilos con Tailwind CSS básico
- ✅ Iconos con Lucide React
- ✅ Tipografía Poppins integrada
- ✅ Datos persistentes en LocalStorage

## 🚀 Instalación Rápida

### 1. Crear el proyecto
```bash
npx create-react-app sistema-sucursales
cd sistema-sucursales
```

### 2. Instalar dependencias
```bash
npm install react-leaflet leaflet lucide-react
```

### 3. Configurar Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 4. Configurar tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### 5. Agregar CSS básico en src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Fix para iconos de Leaflet */
.leaflet-div-icon {
  background: transparent !important;
  border: none !important;
}

.leaflet-popup-content-wrapper {
  border-radius: 8px !important;
}

.leaflet-popup-content {
  margin: 0 !important;
}

/* Estilos para el mapa */
.leaflet-container {
  font-family: 'Poppins', sans-serif !important;
}
```

### 6. Estructura de carpetas
Crea la siguiente estructura en `src/`:
```
src/
├── components/
│   ├── common/
│   │   ├── LoadingSpinner.jsx
│   │   └── Modal.jsx
│   ├── map/
│   │   ├── MapContainer.jsx
│   │   ├── BranchCard.jsx
│   │   └── BranchList.jsx
│   ├── admin/
│   │   ├── BranchForm.jsx
│   │   ├── BranchManagement.jsx
│   │   └── AdminControls.jsx
│   └── layout/
│       └── Navigation.jsx
├── contexts/
│   └── BranchContext.jsx
├── hooks/
│   ├── useBranches.js
│   ├── useMap.js
│   └── useLocalStorage.js
├── utils/
│   └── mapUtils.js
├── pages/
│   ├── PublicMapPage.jsx
│   ├── AdminPage.jsx
│   └── TestPage.jsx
└── App.jsx
```

### 7. Iniciar el servidor
```bash
npm start
```

## 🎯 Uso del Sistema

### Para Desarrolladores

1. **Vista Completa (Recomendada)**: Prueba ambas interfaces en una sola pantalla
2. **Vista Pública**: Interfaz para visitantes del sitio web
3. **Vista Administrativa**: Panel para gestionar sucursales

### Para Administradores

#### Agregar una nueva sucursal:
1. Ir a la vista administrativa
2. Hacer clic en "Nueva Sucursal"
3. Llenar el formulario (usar el botón "Buscar" para geocodificar automáticamente)
4. Guardar la sucursal

#### Gestionar sucursales existentes:
- **Ver**: Hacer clic en el ícono del ojo para ver detalles
- **Editar**: Hacer clic en el ícono de lápiz para editar
- **Eliminar**: Hacer clic en el ícono de papelera para eliminar

#### Funciones avanzadas:
- **Exportar**: Descargar todas las sucursales como JSON
- **Importar**: Cargar sucursales desde un archivo JSON
- **Restaurar**: Volver a los datos de ejemplo
- **Limpiar**: Eliminar todos los datos

### Para Visitantes (Vista Pública)

1. Explorar la lista de sucursales
2. Usar la búsqueda para encontrar sucursales específicas
3. Hacer clic en una sucursal para ver su ubicación en el mapa
4. Usar los enlaces "Google Maps" o "Waze" para obtener direcciones

## 🔧 Personalización

### Cambiar la ubicación por defecto
En `BranchContext.jsx` y `useMap.js`, cambia las coordenadas:
```javascript
// Para El Salvador (actual)
const defaultCenter = [13.6929, -89.2182];

// Para tu país, ej. México:
const defaultCenter = [19.4326, -99.1332];
```

### Agregar más ciudades para geocodificación
En `mapUtils.js`, edita el objeto `salvadoranCities`:
```javascript
const yourCountryCities = {
  'tu_ciudad': [latitud, longitud],
  'otra_ciudad': [latitud, longitud],
  // ...
};
```

### Personalizar estilos
Todos los estilos usan Tailwind CSS básico. Puedes modificar:
- Colores: Cambiar `blue-600` por otro color
- Tamaños: Modificar `p-4`, `text-lg`, etc.
- Fuentes: Ya incluye Poppins, pero puedes agregar otras

### Integrar con tu API
Para conectar con un backend real:

1. **Reemplazar Context**: Cambiar `BranchContext.jsx` para usar fetch en lugar de localStorage
2. **Agregar autenticación**: Implementar login para la vista administrativa  
3. **API de mapas**: Usar Google Maps API en lugar de la geocodificación básica

## 🌟 Características Avanzadas

### Validación de Formularios
- Nombres mínimo 2 caracteres
- Direcciones mínimo 10 caracteres  
- Teléfonos con formato válido
- Coordenadas numéricas válidas
- Horarios requeridos

### Geocodificación
- Búsqueda automática de coordenadas por dirección
- Soporte para ciudades principales de El Salvador
- Fallback a San Salvador si no se encuentra la ciudad

### Persistencia de Datos
- Almacenamiento automático en localStorage
- Sincronización entre pestañas del navegador
- Recuperación automática al cargar la página

### Mapas Interactivos
- Animaciones suaves al cambiar de ubicación
- Popups informativos en cada marcador
- Enlaces directos a aplicaciones de navegación
- Vista responsive en móviles

## 📱 Responsive Design

El sistema es completamente responsive:
- **Desktop**: Vista de 3 columnas con lista y mapa
- **Tablet**: Vista adaptada a 2 columnas
- **Móvil**: Vista de una columna con navegación por tabs

## 🔒 Consideraciones de Producción

Para usar en producción, considera:

1. **Backend real** con base de datos
2. **Autenticación** para vista administrativa  
3. **API de geocodificación** más robusta (Google, Mapbox)
4. **Optimización de mapas** con tiles personalizados
5. **Monitoreo y analytics** de uso
6. **Backup automático** de datos
7. **Rate limiting** en APIs
8. **HTTPS** obligatorio para geolocalización

## 🐛 Troubleshooting

### Los mapas no cargan:
- Verifica que `react-leaflet` y `leaflet` estén instalados
- Asegúrate de importar el CSS de Leaflet
- Revisa la consola por errores de red

### Los iconos no aparecen:
- Verifica que `lucide-react` esté instalado correctamente
- Asegúrate de importar los iconos necesarios

### Los estilos no se aplican:
- Confirma que Tailwind CSS esté configurado correctamente
- Verifica que el `tailwind.config.js` incluya todos los archivos fuente
- Reinicia el servidor después de cambios en configuración

### LocalStorage no funciona:
- Verifica que el navegador soporte localStorage
- Asegúrate de que no esté en modo incógnito (algunas limitaciones)
- Revisa que no haya errores en JSON.parse/JSON.stringify

## 📄 Licencia

Este sistema es de uso libre para fines educativos y comerciales. 

## 🤝 Contribuciones

Para mejorar el sistema:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a tu rama  
5. Crea un Pull Request

---

**¡Sistema listo para usar!** 🚀 Cualquier duda, revisa el código fuente o la documentación técnica.
