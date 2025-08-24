import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { useMap as useMapHook } from '../../hooks/useMap';
import { mapUtils } from '../../utils/mapUtils';
import 'leaflet/dist/leaflet.css';

// Fix para los iconos de Leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Componente para manejar la referencia del mapa
const MapController = ({ mapRef, selectedBranch }) => {
  const map = useMap();
  
  useEffect(() => {
    if (mapRef) {
      mapRef.current = map;
    }
  }, [map, mapRef]);

  useEffect(() => {
    if (selectedBranch && map) {
      map.flyTo(selectedBranch.coordinates, 15, {
        duration: 1.5,
        easeLinearity: 0.1
      });
    }
  }, [selectedBranch, map]);

  return null;
};

const BranchMapContainer = ({ branches, selectedBranch, onBranchSelect, className = '' }) => {
  const { mapRef, isAnimating } = useMapHook();

  const defaultCenter = [13.6929, -89.2182]; // San Salvador
  const defaultZoom = 9;

  const handleMarkerClick = (branch) => {
    if (onBranchSelect) {
      onBranchSelect(branch);
    }
  };

  const openInMaps = (branch, type = 'google') => {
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

  return (
    <div className={`relative ${className}`}>
      {isAnimating && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center space-x-2">
            <Navigation className="h-4 w-4 animate-pulse" />
            <span className="font-poppins text-sm">Navegando...</span>
          </div>
        </div>
      )}
      
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className="w-full h-full rounded-lg z-0"
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <MapController mapRef={mapRef} selectedBranch={selectedBranch} />
        
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {branches.map((branch) => (
          <Marker
            key={branch.id}
            position={branch.coordinates}
            eventHandlers={{
              click: () => handleMarkerClick(branch),
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[250px]">
                <h3 className="font-poppins font-semibold text-lg text-gray-900 mb-2">
                  {branch.name}
                </h3>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{branch.address}</span>
                  </div>
                  
                  {branch.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-blue-500 flex-shrink-0" />
                      <span className="text-gray-700">{branch.phone}</span>
                    </div>
                  )}
                  
                  {branch.openingHours && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{branch.openingHours}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2 mt-3">
                  <button
                    onClick={() => openInMaps(branch, 'google')}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-poppins transition-colors"
                  >
                    Google Maps
                  </button>
                  <button
                    onClick={() => openInMaps(branch, 'waze')}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded text-xs font-poppins transition-colors"
                  >
                    Waze
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default BranchMapContainer;