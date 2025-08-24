import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';
import { mapUtils } from '../../utils/mapUtils';

const BranchCard = ({ 
  branch, 
  isSelected = false, 
  onClick, 
  showActions = true,
  className = '' 
}) => {
  const handleCardClick = () => {
    if (onClick) {
      onClick(branch);
    }
  };

  const openInMaps = (e, type = 'google') => {
    e.stopPropagation();
    let url;
    switch (type) {
      case 'google':
        url = mapUtils.getGoogleMapsUrl(branch.address, branch.coordinates);
        break;
      case 'waze':
        url = mapUtils.getWazeUrl(branch.coordinates);
        break;
      default:
        url = mapUtils.getGoogleMapsUrl(branch.address, branch.coordinates);
    }
    window.open(url, '_blank');
  };

  const department = mapUtils.getDepartment(branch.coordinates);

  return (
    <div 
      className={`
        bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer
        border-2 ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}
        transform hover:-translate-y-1 ${className}
      `}
      onClick={handleCardClick}
    >
      <div className="p-6">
        {/* Header con nombre y status */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-poppins font-semibold text-lg text-gray-900 mb-1">
              {branch.name}
            </h3>
            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-poppins">
              {department}
            </span>
          </div>
          
          {branch.isActive && (
            <div className="flex items-center space-x-1">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-600 font-poppins">Activa</span>
            </div>
          )}
        </div>

        {/* Información de contacto */}
        <div className="space-y-3 mb-4">
          <div className="flex items-start space-x-3">
            <MapPin className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-gray-700 font-poppins leading-relaxed">
              {branch.address}
            </p>
          </div>
          
          {branch.phone && (
            <div className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-blue-500 flex-shrink-0" />
              <a 
                href={`tel:${branch.phone}`}
                className="text-sm text-blue-600 hover:text-blue-800 font-poppins transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                {branch.phone}
              </a>
            </div>
          )}
          
          {branch.openingHours && (
            <div className="flex items-center space-x-3">
              <Clock className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span className="text-sm text-gray-700 font-poppins">
                {branch.openingHours}
              </span>
            </div>
          )}
        </div>

        {/* Coordenadas */}
        <div className="text-xs text-gray-500 font-poppins mb-4">
          <span className="font-medium">Coordenadas:</span> {mapUtils.formatCoordinates(branch.coordinates)}
        </div>

        {/* Acciones */}
        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={handleCardClick}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-poppins transition-colors flex items-center justify-center space-x-2"
            >
              <Navigation className="h-4 w-4" />
              <span>Ver en Mapa</span>
            </button>
            
            <button
              onClick={(e) => openInMaps(e, 'google')}
              className="flex items-center justify-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Abrir en Google Maps"
            >
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Indicador visual de selección */}
      {isSelected && (
        <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-b-xl"></div>
      )}
    </div>
  );
};

export default BranchCard;