import React, { useState } from 'react';
import { Eye, Settings, ArrowRight, Users, MapPin } from 'lucide-react';
import PublicMapPage from './PublicMapPage';
import AdminPage from './AdminPage';

const TestPage = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('public');

  const tabs = [
    {
      id: 'public',
      label: 'Vista Pública',
      icon: Eye,
      description: 'Lo que ven los visitantes del sitio web'
    },
    {
      id: 'admin',
      label: 'Vista Administrativa',
      icon: Settings,
      description: 'Panel para gestionar las sucursales'
    }
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header explicativo */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <MapPin className="h-8 w-8" />
          <div>
            <h1 className="text-3xl font-bold font-poppins">
              Sistema de Sucursales - Demo Completa
            </h1>
            <p className="text-purple-100 font-poppins">
              Prueba las dos interfaces del sistema: pública y administrativa
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="h-5 w-5" />
              <h3 className="font-semibold font-poppins">Para Visitantes</h3>
            </div>
            <p className="text-sm text-purple-100 font-poppins">
              Los usuarios pueden ver las sucursales en un mapa interactivo, obtener direcciones y ver información de contacto.
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Settings className="h-5 w-5" />
              <h3 className="font-semibold font-poppins">Para Administradores</h3>
            </div>
            <p className="text-sm text-purple-100 font-poppins">
              Los administradores pueden agregar, editar y eliminar sucursales, importar/exportar datos.
            </p>
          </div>
        </div>
      </div>

      {/* Navegación entre vistas */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 font-poppins mb-4 sm:mb-0">
            Selecciona la vista a probar:
          </h2>
          
          <div className="flex items-center text-sm text-gray-500 font-poppins">
            <span>Cambia entre vistas</span>
            <ArrowRight className="h-4 w-4 ml-1" />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-3 px-6 py-4 rounded-xl transition-all duration-300
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                    : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold font-poppins">
                    {tab.label}
                  </div>
                  <div className={`text-xs ${isActive ? 'text-blue-100' : 'text-gray-500'} font-poppins`}>
                    {tab.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido dinámico */}
      <div className="min-h-screen">
        {activeTab === 'public' && (
          <div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-green-600" />
                <h3 className="font-medium text-green-900 font-poppins">
                  Vista Pública Activa
                </h3>
              </div>
              <p className="text-sm text-green-700 font-poppins mt-1">
                Esta es la interfaz que verían los visitantes de tu sitio web. Pueden explorar las sucursales y obtener direcciones.
              </p>
            </div>
            <PublicMapPage />
          </div>
        )}
        
        {activeTab === 'admin' && (
          <div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Settings className="h-5 w-5 text-orange-600" />
                <h3 className="font-medium text-orange-900 font-poppins">
                  Vista Administrativa Activa
                </h3>
              </div>
              <p className="text-sm text-orange-700 font-poppins mt-1">
                Esta es la interfaz para administradores. Aquí puedes gestionar todas las sucursales del sistema.
                Prueba agregando, editando o eliminando sucursales.
              </p>
            </div>
            <AdminPage />
          </div>
        )}
      </div>

      {/* Información técnica */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-4">
          Información Técnica
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-gray-700 font-poppins mb-2">🗂️ Estructura</h4>
            <ul className="text-gray-600 font-poppins space-y-1">
              <li>• Componentes React reutilizables</li>
              <li>• Hooks personalizados para lógica</li>
              <li>• Context API para estado global</li>
              <li>• Tailwind CSS para estilos</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 font-poppins mb-2">🗺️ Mapas</h4>
            <ul className="text-gray-600 font-poppins space-y-1">
              <li>• React-Leaflet para mapas</li>
              <li>• OpenStreetMap como base</li>
              <li>• Animaciones suaves</li>
              <li>• Integración con Google Maps/Waze</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 font-poppins mb-2">💾 Datos</h4>
            <ul className="text-gray-600 font-poppins space-y-1">
              <li>• LocalStorage para persistencia</li>
              <li>• Validación de formularios</li>
              <li>• Importación/exportación JSON</li>
              <li>• Geocodificación básica</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700 font-poppins">
            <strong>💡 Próximos pasos:</strong> Para un entorno de producción, considera agregar autenticación de usuarios, 
            base de datos real, API de geocodificación más robusta, notificaciones en tiempo real, y analytics de uso.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestPage;