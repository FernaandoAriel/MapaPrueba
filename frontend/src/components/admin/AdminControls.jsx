import React, { useState } from 'react';
import { Settings, Download, Upload, RefreshCw, Database, AlertTriangle } from 'lucide-react';
import { useBranches } from '../../hooks/useBranches';
import Modal from '../common/Modal';

const AdminControls = ({ className = '' }) => {
  const { branches, addBranch } = useBranches();
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importData, setImportData] = useState('');
  const [importError, setImportError] = useState('');

  const exportData = () => {
    const dataStr = JSON.stringify(branches, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sucursales_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importBranches = () => {
    setImportError('');
    
    try {
      const data = JSON.parse(importData);
      
      if (!Array.isArray(data)) {
        throw new Error('El archivo debe contener un array de sucursales');
      }

      let importedCount = 0;
      
      data.forEach((branch, index) => {
        try {
          // Validar estructura básica
          if (!branch.name || !branch.address || !branch.coordinates) {
            throw new Error(`Sucursal en línea ${index + 1}: faltan campos requeridos`);
          }

          if (!Array.isArray(branch.coordinates) || branch.coordinates.length !== 2) {
            throw new Error(`Sucursal en línea ${index + 1}: coordenadas inválidas`);
          }

          // Agregar sucursal con ID único
          const branchData = {
            ...branch,
            id: Date.now() + Math.random(), // Nuevo ID único
            isActive: branch.isActive !== undefined ? branch.isActive : true
          };

          addBranch(branchData);
          importedCount++;
        } catch (error) {
          console.error(`Error importando sucursal ${index + 1}:`, error);
        }
      });

      setImportData('');
      setShowImportModal(false);
      
      alert(`Se importaron ${importedCount} sucursales exitosamente`);
      
    } catch (error) {
      setImportError(error.message);
    }
  };

  const clearAllData = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar TODAS las sucursales? Esta acción no se puede deshacer.')) {
      localStorage.removeItem('branches');
      window.location.reload();
    }
  };

  const resetToDefaults = () => {
    if (window.confirm('¿Restaurar datos de ejemplo? Esto eliminará todas las sucursales actuales.')) {
      localStorage.removeItem('branches');
      window.location.reload();
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Settings className="h-5 w-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900 font-poppins">
          Controles de Administración
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Exportar datos */}
        <button
          onClick={exportData}
          className="flex flex-col items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
        >
          <Download className="h-6 w-6 text-blue-600 mb-2" />
          <span className="text-sm font-medium text-blue-900 font-poppins">
            Exportar Datos
          </span>
          <span className="text-xs text-blue-600 font-poppins text-center">
            Descargar JSON
          </span>
        </button>

        {/* Importar datos */}
        <button
          onClick={() => setShowImportModal(true)}
          className="flex flex-col items-center justify-center p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition-colors"
        >
          <Upload className="h-6 w-6 text-green-600 mb-2" />
          <span className="text-sm font-medium text-green-900 font-poppins">
            Importar Datos
          </span>
          <span className="text-xs text-green-600 font-poppins text-center">
            Cargar JSON
          </span>
        </button>

        {/* Restaurar ejemplos */}
        <button
          onClick={resetToDefaults}
          className="flex flex-col items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors"
        >
          <RefreshCw className="h-6 w-6 text-purple-600 mb-2" />
          <span className="text-sm font-medium text-purple-900 font-poppins">
            Restaurar Ejemplos
          </span>
          <span className="text-xs text-purple-600 font-poppins text-center">
            Datos de prueba
          </span>
        </button>

        {/* Limpiar todo */}
        <button
          onClick={clearAllData}
          className="flex flex-col items-center justify-center p-4 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
        >
          <Database className="h-6 w-6 text-red-600 mb-2" />
          <span className="text-sm font-medium text-red-900 font-poppins">
            Limpiar Todo
          </span>
          <span className="text-xs text-red-600 font-poppins text-center">
            Eliminar datos
          </span>
        </button>
      </div>

      {/* Estadísticas */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 font-poppins mb-2">
          Estadísticas del Sistema
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600 font-poppins">Total de sucursales:</span>
            <p className="font-medium text-gray-900 font-poppins">{branches.length}</p>
          </div>
          <div>
            <span className="text-gray-600 font-poppins">Sucursales activas:</span>
            <p className="font-medium text-green-600 font-poppins">
              {branches.filter(b => b.isActive).length}
            </p>
          </div>
          <div>
            <span className="text-gray-600 font-poppins">Sucursales inactivas:</span>
            <p className="font-medium text-red-600 font-poppins">
              {branches.filter(b => !b.isActive).length}
            </p>
          </div>
          <div>
            <span className="text-gray-600 font-poppins">Almacenamiento:</span>
            <p className="font-medium text-gray-900 font-poppins">LocalStorage</p>
          </div>
        </div>
      </div>

      {/* Modal de importación */}
      <Modal
        isOpen={showImportModal}
        onClose={() => {
          setShowImportModal(false);
          setImportData('');
          setImportError('');
        }}
        title="Importar Sucursales"
        size="lg"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-blue-900 font-poppins">
                  Formato de archivo
                </h4>
                <p className="text-sm text-blue-700 font-poppins mt-1">
                  Pega aquí el contenido JSON de las sucursales. El archivo debe ser un array de objetos con los campos: name, address, coordinates, phone, openingHours.
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              Datos JSON:
            </label>
            <textarea
              value={importData}
              onChange={(e) => setImportData(e.target.value)}
              rows={10}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
              placeholder='[
  {
    "name": "Sucursal Example",
    "address": "Dirección completa",
    "coordinates": [13.6929, -89.2182],
    "phone": "+503 2222-3333",
    "openingHours": "8:00 AM - 6:00 PM",
    "isActive": true
  }
]'
            />
            {importError && (
              <p className="mt-2 text-sm text-red-600 font-poppins">{importError}</p>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => {
                setShowImportModal(false);
                setImportData('');
                setImportError('');
              }}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-poppins transition-colors"
            >
              Cancelar
            </button>
            
            <button
              onClick={importBranches}
              disabled={!importData.trim()}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 font-poppins transition-colors"
            >
              Importar Sucursales
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminControls;