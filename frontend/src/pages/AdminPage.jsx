import React from 'react';
import { Shield, Database } from 'lucide-react';
import BranchManagement from '../components/admin/BranchManagement';
import AdminControls from '../components/admin/AdminControls';

const AdminPage = ({ className = '' }) => {
  return (
    <div className={`space-y-8 ${className}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold font-poppins">
              Panel de Administración
            </h1>
            <p className="text-blue-100 font-poppins">
              Gestiona las sucursales de tu negocio desde aquí
            </p>
          </div>
        </div>
      </div>

      {/* Alerta de información */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Database className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-yellow-900 font-poppins">
              Información sobre el almacenamiento
            </h3>
            <p className="text-sm text-yellow-700 font-poppins mt-1">
              Los datos se guardan localmente en tu navegador (LocalStorage). En un entorno de producción, 
              estos datos se almacenarían en una base de datos del servidor y requerirían autenticación administrativa.
            </p>
          </div>
        </div>
      </div>

      {/* Controles administrativos */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <AdminControls />
      </div>

      {/* Gestión de sucursales */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <BranchManagement />
      </div>

      {/* Footer informativo */}
      <div className="bg-gray-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600 font-poppins">
          <strong>Nota:</strong> Esta es una demostración del sistema de gestión de sucursales. 
          En producción, incluiría características adicionales como autenticación, roles de usuario, 
          historial de cambios, y integración con APIs de mapas más avanzadas.
        </p>
      </div>
    </div>
  );
};

export default AdminPage;