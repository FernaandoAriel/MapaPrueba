import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Save, X, Search } from 'lucide-react';
import { mapUtils } from '../../utils/mapUtils';
import LoadingSpinner from '../common/LoadingSpinner';

const BranchForm = ({ 
  branch = null, 
  onSubmit, 
  onCancel, 
  isLoading = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    coordinates: [13.6929, -89.2182], // San Salvador por defecto
    openingHours: '',
    isActive: true
  });
  
  const [errors, setErrors] = useState({});
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [manualCoords, setManualCoords] = useState({
    lat: '',
    lng: ''
  });

  // Cargar datos si es edición
  useEffect(() => {
    if (branch) {
      setFormData({
        name: branch.name || '',
        address: branch.address || '',
        phone: branch.phone || '',
        coordinates: branch.coordinates || [13.6929, -89.2182],
        openingHours: branch.openingHours || '',
        isActive: branch.isActive !== undefined ? branch.isActive : true
      });
      
      if (branch.coordinates) {
        setManualCoords({
          lat: branch.coordinates[0].toString(),
          lng: branch.coordinates[1].toString()
        });
      }
    }
  }, [branch]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'La dirección es requerida';
    } else if (formData.address.trim().length < 10) {
      newErrors.address = 'La dirección debe ser más específica';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^\+?[\d\s\-\(\)]{8,}$/.test(formData.phone)) {
      newErrors.phone = 'Formato de teléfono inválido';
    }

    if (!formData.openingHours.trim()) {
      newErrors.openingHours = 'El horario de atención es requerido';
    }

    if (!mapUtils.isValidCoordinate(formData.coordinates[0], formData.coordinates[1])) {
      newErrors.coordinates = 'Las coordenadas son inválidas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleCoordinateChange = (field, value) => {
    setManualCoords(prev => ({
      ...prev,
      [field]: value
    }));

    const lat = field === 'lat' ? parseFloat(value) : parseFloat(manualCoords.lat);
    const lng = field === 'lng' ? parseFloat(value) : parseFloat(manualCoords.lng);

    if (!isNaN(lat) && !isNaN(lng)) {
      setFormData(prev => ({
        ...prev,
        coordinates: [lat, lng]
      }));
    }
  };

  const geocodeAddress = async () => {
    if (!formData.address.trim()) {
      setErrors(prev => ({ ...prev, address: 'Ingresa una dirección primero' }));
      return;
    }

    setIsGeocoding(true);
    try {
      const result = await mapUtils.geocodeAddress(formData.address);
      
      if (result.coordinates) {
        setFormData(prev => ({
          ...prev,
          coordinates: result.coordinates
        }));
        
        setManualCoords({
          lat: result.coordinates[0].toString(),
          lng: result.coordinates[1].toString()
        });

        if (!result.found) {
          setErrors(prev => ({ 
            ...prev, 
            coordinates: 'No se pudo geocodificar automáticamente. Verifica las coordenadas.' 
          }));
        } else {
          setErrors(prev => ({ ...prev, coordinates: '' }));
        }
      }
    } catch (error) {
      setErrors(prev => ({ 
        ...prev, 
        coordinates: 'Error al obtener coordenadas' 
      }));
    } finally {
      setIsGeocoding(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      if (error.message.startsWith('{')) {
        const validationErrors = JSON.parse(error.message);
        setErrors(validationErrors);
      } else {
        setErrors({ general: error.message });
      }
    }
  };

  const isEditMode = Boolean(branch);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 font-poppins">
            {isEditMode ? 'Editar Sucursal' : 'Nueva Sucursal'}
          </h2>
          
          {onCancel && (
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          )}
        </div>

        {errors.general && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm font-poppins">{errors.general}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              Nombre de la sucursal *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins ${
                errors.name ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: Sucursal Centro"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600 font-poppins">{errors.name}</p>
            )}
          </div>

          {/* Dirección */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              Dirección completa *
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins ${
                  errors.address ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
                }`}
                placeholder="Calle Delgado 123, San Salvador, El Salvador"
              />
              <button
                type="button"
                onClick={geocodeAddress}
                disabled={isGeocoding || !formData.address.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center space-x-2"
              >
                {isGeocoding ? (
                  <LoadingSpinner size="sm" text="" />
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    <span className="font-poppins text-sm">Buscar</span>
                  </>
                )}
              </button>
            </div>
            {errors.address && (
              <p className="mt-1 text-sm text-red-600 font-poppins">{errors.address}</p>
            )}
          </div>

          {/* Coordenadas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              Coordenadas *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 font-poppins mb-1">
                  Latitud
                </label>
                <input
                  type="number"
                  step="any"
                  value={manualCoords.lat}
                  onChange={(e) => handleCoordinateChange('lat', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins text-sm"
                  placeholder="13.6929"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 font-poppins mb-1">
                  Longitud
                </label>
                <input
                  type="number"
                  step="any"
                  value={manualCoords.lng}
                  onChange={(e) => handleCoordinateChange('lng', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins text-sm"
                  placeholder="-89.2182"
                />
              </div>
            </div>
            {errors.coordinates && (
              <p className="mt-1 text-sm text-red-600 font-poppins">{errors.coordinates}</p>
            )}
            <p className="mt-1 text-xs text-gray-500 font-poppins">
              Usa el botón "Buscar" para obtener coordenadas automáticamente
            </p>
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              <Phone className="inline h-4 w-4 mr-1" />
              Teléfono *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins ${
                errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
              }`}
              placeholder="+503 2222-3333"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600 font-poppins">{errors.phone}</p>
            )}
          </div>

          {/* Horario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              <Clock className="inline h-4 w-4 mr-1" />
              Horario de atención *
            </label>
            <input
              type="text"
              value={formData.openingHours}
              onChange={(e) => handleInputChange('openingHours', e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 font-poppins ${
                errors.openingHours ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
              }`}
              placeholder="8:00 AM - 6:00 PM"
            />
            {errors.openingHours && (
              <p className="mt-1 text-sm text-red-600 font-poppins">{errors.openingHours}</p>
            )}
          </div>

          {/* Estado activo */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => handleInputChange('isActive', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-700 font-poppins">
              Sucursal activa
            </label>
          </div>

          {/* Botones */}
          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-poppins transition-colors"
              >
                Cancelar
              </button>
            )}
            
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-poppins transition-colors flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" text="" />
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>{isEditMode ? 'Actualizar' : 'Crear'} Sucursal</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BranchForm;