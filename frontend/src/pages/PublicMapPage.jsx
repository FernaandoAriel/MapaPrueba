import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useBranches } from '../hooks/useBranches';
import { useMap } from '../hooks/useMap';
import BranchMapContainer from '../components/map/MapContainer';
import BranchList from '../components/map/BranchList';
import LoadingSpinner from '../components/common/LoadingSpinner';

const PublicMapPage = ({ className = '' }) => {
  const { activeBranches, isLoading, error } = useBranches();
  const { flyToBranch } = useMap();
  const [selectedBranch, setSelectedBranch] = useState(null);

  const handleBranchSelect = (branch) => {
    setSelectedBranch(branch);
    flyToBranch(branch);
  };

  if (error) {
    return (
      <div className={`bg-red-50 border border-red-200 rounded-lg p-6 ${className}`}>
        <div className="flex items-center space-x-2">
          <MapPin className="h-6 w-6 text-red-600" />
          <h3 className="text-lg font-medium text-red-900 font-poppins">
            Error al cargar las sucursales
          </h3>
        </div>
        <p className="mt-2 text-red-700 font-poppins">{error}</p>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <MapPin className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900 font-poppins">
            Encuentra Nuestras Sucursales
          </h1>
        </div>
        <p className="text-gray-600 font-poppins">
          Visítanos en cualquiera de nuestras ubicaciones. Haz clic en una sucursal para ver su ubicación en el mapa.
        </p>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <LoadingSpinner size="lg" text="Cargando sucursales..." />
        </div>
      ) : activeBranches.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 font-poppins mb-2">
            No hay sucursales disponibles
          </h3>
          <p className="text-gray-600 font-poppins">
            Actualmente no tenemos sucursales activas para mostrar.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Lista de sucursales */}
          <div className="lg:col-span-1 space-y-4">
            <BranchList
              branches={activeBranches}
              selectedBranch={selectedBranch}
              onBranchSelect={handleBranchSelect}
              isLoading={isLoading}
              showSearch={true}
            />
          </div>

          {/* Mapa */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 font-poppins">
                  Ubicaciones en el Mapa
                </h2>
                
                <div className="text-sm text-gray-600 font-poppins">
                  {selectedBranch ? (
                    <span className="text-blue-600 font-medium">
                      Mostrando: {selectedBranch.name}
                    </span>
                  ) : (
                    <span>
                      {activeBranches.length} sucursal{activeBranches.length !== 1 ? 'es' : ''} disponible{activeBranches.length !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="h-[500px] rounded-lg overflow-hidden border border-gray-200">
                <BranchMapContainer
                  branches={activeBranches}
                  selectedBranch={selectedBranch}
                  onBranchSelect={handleBranchSelect}
                  className="h-full"
                />
              </div>
              
              {/* Leyenda y controles */}
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="font-poppins">Sucursal disponible</span>
                  </div>
                </div>
                
                <p className="font-poppins">
                  Haz clic en los marcadores para más información
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Información adicional */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 font-poppins mb-2">
          ¿Necesitas ayuda para llegar?
        </h3>
        <p className="text-blue-800 font-poppins mb-4">
          Cada sucursal tiene enlaces directos a Google Maps y Waze para que puedas obtener direcciones precisas.
        </p>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
          <div>
            <h4 className="font-medium font-poppins mb-1">📍 Ubicaciones verificadas</h4>
            <p className="font-poppins">Todas nuestras direcciones están actualizadas y verificadas.</p>
          </div>
          <div>
            <h4 className="font-medium font-poppins mb-1">🕒 Horarios actuales</h4>
            <p className="font-poppins">Los horarios mostrados corresponden al día actual.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicMapPage;