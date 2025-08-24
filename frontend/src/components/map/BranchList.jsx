import React, { useState } from 'react';
import { Search, Filter, MapPin, RotateCcw } from 'lucide-react';
import BranchCard from './BranchCard';
import LoadingSpinner from '../common/LoadingSpinner';

const BranchList = ({ 
  branches, 
  selectedBranch, 
  onBranchSelect, 
  isLoading = false,
  showSearch = true,
  className = '' 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const filteredAndSortedBranches = React.useMemo(() => {
    let filtered = branches;

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = branches.filter(branch =>
        branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.phone?.includes(searchTerm)
      );
    }

    // Ordenar
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'address':
          return a.address.localeCompare(b.address);
        case 'phone':
          return (a.phone || '').localeCompare(b.phone || '');
        default:
          return 0;
      }
    });
  }, [branches, searchTerm, sortBy]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        <LoadingSpinner size="lg" text="Cargando sucursales..." />
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header y controles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900 font-poppins">
              Nuestras Sucursales
            </h2>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 font-poppins">
            <span>{filteredAndSortedBranches.length} sucursal{filteredAndSortedBranches.length !== 1 ? 'es' : ''}</span>
            {searchTerm && (
              <span className="text-blue-600">• Filtrado</span>
            )}
          </div>
        </div>

        {/* Controles de búsqueda y filtros */}
        {showSearch && (
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Barra de búsqueda */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nombre, dirección o teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-poppins text-sm"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <RotateCcw className="h-4 w-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* Filtro de ordenamiento */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-poppins text-sm bg-white min-w-[150px]"
              >
                <option value="name">Ordenar por nombre</option>
                <option value="address">Ordenar por dirección</option>
                <option value="phone">Ordenar por teléfono</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Lista de sucursales */}
      {filteredAndSortedBranches.length === 0 ? (
        <div className="text-center py-12">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 font-poppins mb-2">
            {searchTerm ? 'No se encontraron sucursales' : 'No hay sucursales disponibles'}
          </h3>
          <p className="text-gray-600 font-poppins">
            {searchTerm 
              ? 'Intenta con otros términos de búsqueda'
              : 'Aún no se han agregado sucursales al sistema'
            }
          </p>
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-poppins text-sm"
            >
              Limpiar búsqueda
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          {filteredAndSortedBranches.map((branch) => (
            <BranchCard
              key={branch.id}
              branch={branch}
              isSelected={selectedBranch?.id === branch.id}
              onClick={onBranchSelect}
              showActions={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BranchList;