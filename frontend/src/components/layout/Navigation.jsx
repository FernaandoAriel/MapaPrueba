import React from 'react';
import { MapPin, Settings, Eye, Home } from 'lucide-react';

const Navigation = ({ activeView, onViewChange, className = '' }) => {
  const navItems = [
    {
      id: 'test',
      label: 'Vista Completa',
      icon: Home,
      description: 'Prueba ambas vistas juntas'
    },
    {
      id: 'public',
      label: 'Vista Pública',
      icon: Eye,
      description: 'Vista para clientes'
    },
    {
      id: 'admin',
      label: 'Administración',
      icon: Settings,
      description: 'Gestionar sucursales'
    }
  ];

  return (
    <nav className={`bg-white shadow-lg rounded-xl p-4 ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="h-6 w-6 text-blue-600" />
        <h1 className="text-xl font-bold text-gray-900 font-poppins">
          Sistema de Sucursales
        </h1>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md transform scale-105' 
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }
              `}
            >
              <Icon className="h-4 w-4" />
              <span className="font-poppins text-sm font-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      
      <div className="mt-3 text-xs text-gray-500 font-poppins">
        {navItems.find(item => item.id === activeView)?.description}
      </div>
    </nav>
  );
};

export default Navigation;