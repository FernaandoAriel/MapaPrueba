// Utilidades para el manejo de mapas y coordenadas

export const mapUtils = {
  // Geocodificar una dirección (simulado para El Salvador)
  geocodeAddress: async (address) => {
    // En un proyecto real usarías un servicio como Nominatim o Google Geocoding API
    const salvadoranCities = {
      'san salvador': [13.6929, -89.2182],
      'santa ana': [13.9942, -89.5598],
      'san miguel': [13.4833, -88.1833],
      'soyapango': [13.7121, -89.1439],
      'santa tecla': [13.6793, -89.2794],
      'mejicanos': [13.7403, -89.2147],
      'apopa': [13.8069, -89.1794],
      'delgado': [13.7161, -89.1825],
      'san marcos': [13.6658, -89.1831],
      'ilopango': [13.7019, -89.0958]
    };

    const normalizedAddress = address.toLowerCase();
    
    for (const [city, coords] of Object.entries(salvadoranCities)) {
      if (normalizedAddress.includes(city)) {
        return {
          coordinates: coords,
          displayName: address,
          found: true
        };
      }
    }

    // Si no se encuentra, devolver coordenadas de San Salvador como fallback
    return {
      coordinates: [13.6929, -89.2182],
      displayName: address,
      found: false
    };
  },

  // Calcular distancia entre dos puntos
  calculateDistance: (coord1, coord2) => {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
    const dLon = (coord2[1] - coord1[1]) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distancia en km
  },

  // Validar coordenadas
  isValidCoordinate: (lat, lng) => {
    return (
      typeof lat === 'number' && 
      typeof lng === 'number' &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180 &&
      !isNaN(lat) && !isNaN(lng)
    );
  },

  // Formatear coordenadas para mostrar
  formatCoordinates: (coordinates) => {
    if (!Array.isArray(coordinates) || coordinates.length !== 2) return 'N/A';
    const [lat, lng] = coordinates;
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  },

  // Obtener el centro de múltiples puntos
  getCenter: (coordinatesArray) => {
    if (!coordinatesArray.length) return [13.6929, -89.2182];
    
    const sum = coordinatesArray.reduce((acc, coord) => {
      return [acc[0] + coord[0], acc[1] + coord[1]];
    }, [0, 0]);
    
    return [sum[0] / coordinatesArray.length, sum[1] / coordinatesArray.length];
  },

  // Generar bounds para múltiples puntos
  getBounds: (coordinatesArray) => {
    if (!coordinatesArray.length) return null;
    
    const lats = coordinatesArray.map(coord => coord[0]);
    const lngs = coordinatesArray.map(coord => coord[1]);
    
    return [
      [Math.min(...lats), Math.min(...lngs)],
      [Math.max(...lats), Math.max(...lngs)]
    ];
  },

  // Crear URL de Google Maps para direcciones
  getGoogleMapsUrl: (address, coordinates) => {
    if (coordinates) {
      return `https://www.google.com/maps?q=${coordinates[0]},${coordinates[1]}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  },

  // Crear URL de Waze
  getWazeUrl: (coordinates) => {
    return `https://waze.com/ul?ll=${coordinates[0]},${coordinates[1]}&navigate=yes`;
  },

  // Obtener información del departamento basado en coordenadas (El Salvador)
  getDepartment: (coordinates) => {
    const [lat, lng] = coordinates;
    
    // Rangos aproximados de departamentos de El Salvador
    const departments = [
      { name: 'San Salvador', bounds: { minLat: 13.6, maxLat: 13.8, minLng: -89.4, maxLng: -89.0 } },
      { name: 'Santa Ana', bounds: { minLat: 13.8, maxLat: 14.1, minLng: -89.8, maxLng: -89.4 } },
      { name: 'San Miguel', bounds: { minLat: 13.3, maxLat: 13.6, minLng: -88.3, maxLng: -87.9 } },
      { name: 'La Libertad', bounds: { minLat: 13.4, maxLat: 13.7, minLng: -89.4, maxLng: -89.1 } },
      { name: 'Usulután', bounds: { minLat: 13.2, maxLat: 13.5, minLng: -88.5, maxLng: -88.0 } }
    ];

    for (const dept of departments) {
      if (lat >= dept.bounds.minLat && lat <= dept.bounds.maxLat &&
          lng >= dept.bounds.minLng && lng <= dept.bounds.maxLng) {
        return dept.name;
      }
    }

    return 'El Salvador';
  }
};