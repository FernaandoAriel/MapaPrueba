import { useState, useRef, useCallback } from 'react';

export const useMap = () => {
  const mapRef = useRef(null);
  const [mapCenter, setMapCenter] = useState([13.6929, -89.2182]); // San Salvador por defecto
  const [mapZoom, setMapZoom] = useState(9);
  const [isAnimating, setIsAnimating] = useState(false);

  const flyToBranch = useCallback(async (branch) => {
    if (!mapRef.current || !branch.coordinates) return;

    setIsAnimating(true);
    
    try {
      const map = mapRef.current;
      
      // Animación suave hacia la sucursal
      map.flyTo(branch.coordinates, 15, {
        duration: 1.5,
        easeLinearity: 0.1
      });

      // Actualizar el estado local
      setMapCenter(branch.coordinates);
      setMapZoom(15);

      // Esperar a que termine la animación
      setTimeout(() => {
        setIsAnimating(false);
      }, 1500);

    } catch (error) {
      console.error('Error al navegar hacia la sucursal:', error);
      setIsAnimating(false);
    }
  }, []);

  const resetMapView = useCallback(() => {
    if (!mapRef.current) return;

    setIsAnimating(true);
    
    const map = mapRef.current;
    map.flyTo([13.6929, -89.2182], 9, {
      duration: 1,
      easeLinearity: 0.1
    });

    setMapCenter([13.6929, -89.2182]);
    setMapZoom(9);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  }, []);

  const fitBoundsToAllBranches = useCallback((branches) => {
    if (!mapRef.current || !branches.length) return;

    const map = mapRef.current;
    const group = new L.featureGroup(
      branches.map(branch => L.marker(branch.coordinates))
    );

    map.fitBounds(group.getBounds().pad(0.1), {
      duration: 1.5,
      easeLinearity: 0.1
    });
  }, []);

  const getCurrentMapBounds = useCallback(() => {
    if (!mapRef.current) return null;
    return mapRef.current.getBounds();
  }, []);

  const isValidCoordinate = useCallback((coordinates) => {
    if (!Array.isArray(coordinates) || coordinates.length !== 2) return false;
    
    const [lat, lng] = coordinates;
    return (
      typeof lat === 'number' && 
      typeof lng === 'number' &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180
    );
  }, []);

  return {
    mapRef,
    mapCenter,
    mapZoom,
    isAnimating,
    flyToBranch,
    resetMapView,
    fitBoundsToAllBranches,
    getCurrentMapBounds,
    isValidCoordinate,
    setMapCenter,
    setMapZoom
  };
};