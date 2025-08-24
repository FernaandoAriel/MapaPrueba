import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye, Search, Filter } from 'lucide-react';
import { useBranches } from '../../hooks/useBranches';
import BranchForm from './BranchForm';
import Modal from '../common/Modal';
import LoadingSpinner from '../common/LoadingSpinner';
import { mapUtils } from '../../utils/mapUtils';

const BranchManagement = ({ className = '' }) => {
  const {
    branches,
    isLoading,
    error,
    addBranch,
    updateBranch,
    deleteBranch,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy
  } = useBranches();

  const [showForm, setShowForm] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState(null);
  const [viewingBranch, setViewingBranch] = useState(null);

  const handleCreateBranch = () => {
    setEditingBranch(null);
    setShowForm(true);
  };

  const handleEditBranch = (branch) => {
    setEditingBranch(branch);
    setShowForm(true);
  };

  const handleDeleteBranch = (branch) => {
    setBranchToDelete(branch);
    setShowDeleteConfirm(true);
  };

  const handleViewBranch = (branch) => {
    setViewingBranch(branch);
  };

  const confirmDelete = () => {
    if (branchToDelete) {
      deleteBranch(branchToDelete.id);
      setShowDeleteConfirm(false);
      setBranchToDelete(null);
    }
  };

  const handleFormSubmit = async (formData) => {
    if (editingBranch) {
      await updateBranch(editingBranch.id, formData);
    } else {
      await addBranch(formData);
    }
    setShowForm(false);
    setEditingBranch(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBranch(null);
  };

  const getStatusBadge = (isActive) => {
    return isActive ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        Activa
      </span>
    ) : (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
        Inactiva
      </span>
    );
  };

  if (error) {
    return (
      <div className={`bg-red-50 border border-red-200 rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-medium text-red-900 font-poppins mb-2">
          Error al cargar sucursales
        </h3>
        <p className="text-red-700 font-poppins">{error}</p>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-poppins">
            Gestión de Sucursales
          </h1>
          <p className="mt-1 text-sm text-gray-600 font-poppins">
            Administra las ubicaciones de tu negocio
          </p>
        </div>
        
        <button
          onClick={handleCreateBranch}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-poppins"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nueva Sucursal
        </button>
      </div>

      {/* Controles de búsqueda y filtrado */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar sucursales..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-poppins"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-poppins bg-white min-w-[180px]"
            >
              <option value="name">Ordenar por nombre</option>
              <option value="address">Ordenar por dirección</option>
              <option value="phone">Ordenar por teléfono</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 text-sm text-gray-600 font-poppins">
          Mostrando {branches.length} sucursal{branches.length !== 1 ? 'es' : ''}
        </div>
      </div>

      {/* Lista de sucursales */}
      {isLoading ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <LoadingSpinner size="lg" text="Cargando sucursales..." />
        </div>
      ) : branches.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <div className="text-gray-400 mb-4">
            <Plus className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 font-poppins mb-2">
            No hay sucursales
          </h3>
          <p className="text-gray-600 font-poppins mb-4">
            Comienza agregando tu primera sucursal
          </p>
          <button
            onClick={handleCreateBranch}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-poppins"
          >
            <Plus className="h-4 w-4 mr-2" />
            Crear Primera Sucursal
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-poppins">
                    Sucursal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-poppins">
                    Ubicación
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-poppins">
                    Contacto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-poppins">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider font-poppins">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {branches.map((branch) => (
                  <tr key={branch.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900 font-poppins">
                          {branch.name}
                        </div>
                        <div className="text-sm text-gray-500 font-poppins">
                          {branch.openingHours}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 font-poppins">
                        {branch.address}
                      </div>
                      <div className="text-xs text-gray-500 font-poppins">
                        {mapUtils.formatCoordinates(branch.coordinates)}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-poppins">
                        {branch.phone}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(branch.isActive)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleViewBranch(branch)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                          title="Ver detalles"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        
                        <button
                          onClick={() => handleEditBranch(branch)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
                          title="Editar"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        
                        <button
                          onClick={() => handleDeleteBranch(branch)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal de formulario */}
      <Modal
        isOpen={showForm}
        onClose={handleFormCancel}
        title={editingBranch ? 'Editar Sucursal' : 'Nueva Sucursal'}
        size="lg"
      >
        <BranchForm
          branch={editingBranch}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isLoading={isLoading}
        />
      </Modal>

      {/* Modal de confirmación de eliminación */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Confirmar Eliminación"
        size="sm"
      >
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Trash2 className="h-6 w-6 text-red-600" />
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 font-poppins mb-2">
            ¿Eliminar sucursal?
          </h3>
          
          <p className="text-sm text-gray-600 font-poppins mb-6">
            Esta acción no se puede deshacer. La sucursal{' '}
            <strong>{branchToDelete?.name}</strong> será eliminada permanentemente.
          </p>
          
          <div className="flex space-x-4">
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-poppins transition-colors"
            >
              Cancelar
            </button>
            
            <button
              onClick={confirmDelete}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-poppins transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal de vista de detalles */}
      <Modal
        isOpen={Boolean(viewingBranch)}
        onClose={() => setViewingBranch(null)}
        title="Detalles de Sucursal"
        size="md"
      >
        {viewingBranch && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 font-poppins mb-2">
                {viewingBranch.name}
              </h3>
              {getStatusBadge(viewingBranch.isActive)}
            </div>
            
            <div className="grid grid-cols-1 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700 font-poppins">Dirección:</span>
                <p className="text-gray-900 font-poppins mt-1">{viewingBranch.address}</p>
              </div>
              
              <div>
                <span className="font-medium text-gray-700 font-poppins">Teléfono:</span>
                <p className="text-gray-900 font-poppins mt-1">{viewingBranch.phone}</p>
              </div>
              
              <div>
                <span className="font-medium text-gray-700 font-poppins">Horario:</span>
                <p className="text-gray-900 font-poppins mt-1">{viewingBranch.openingHours}</p>
              </div>
              
              <div>
                <span className="font-medium text-gray-700 font-poppins">Coordenadas:</span>
                <p className="text-gray-900 font-poppins mt-1">
                  {mapUtils.formatCoordinates(viewingBranch.coordinates)}
                </p>
              </div>
              
              <div>
                <span className="font-medium text-gray-700 font-poppins">Departamento:</span>
                <p className="text-gray-900 font-poppins mt-1">
                  {mapUtils.getDepartment(viewingBranch.coordinates)}
                </p>
              </div>
            </div>
            
            <div className="flex space-x-2 pt-4">
              <button
                onClick={() => {
                  setViewingBranch(null);
                  handleEditBranch(viewingBranch);
                }}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-poppins"
              >
                Editar
              </button>
              
              <button
                onClick={() => {
                  const url = mapUtils.getGoogleMapsUrl(viewingBranch.address, viewingBranch.coordinates);
                  window.open(url, '_blank');
                }}
                className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-poppins"
              >
                Ver en Maps
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BranchManagement;