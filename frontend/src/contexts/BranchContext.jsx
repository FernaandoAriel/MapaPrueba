import React, { createContext, useContext, useState, useEffect } from 'react';

const BranchContext = createContext();

export const useBranchContext = () => {
  const context = useContext(BranchContext);
  if (!context) {
    throw new Error('useBranchContext must be used within a BranchProvider');
  }
  return context;
};

// Datos iniciales de ejemplo
const initialBranches = [
  {
    id: 1,
    name: 'Sucursal Centro',
    address: 'Calle Delgado 123, San Salvador, El Salvador',
    phone: '+503 2222-3333',
    coordinates: [13.6929, -89.2182],
    isActive: true,
    openingHours: '8:00 AM - 6:00 PM'
  },
  {
    id: 2,
    name: 'Sucursal Santa Ana',
    address: 'Avenida Independencia Sur 456, Santa Ana, El Salvador',
    phone: '+503 2440-5566',
    coordinates: [13.9942, -89.5598],
    isActive: true,
    openingHours: '9:00 AM - 7:00 PM'
  },
  {
    id: 3,
    name: 'Sucursal San Miguel',
    address: 'Boulevard Roosevelt 789, San Miguel, El Salvador',
    phone: '+503 2661-7788',
    coordinates: [13.4833, -88.1833],
    isActive: true,
    openingHours: '8:30 AM - 6:30 PM'
  }
];

export const BranchProvider = ({ children }) => {
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar datos del localStorage o usar datos iniciales
  useEffect(() => {
    const storedBranches = localStorage.getItem('branches');
    if (storedBranches) {
      setBranches(JSON.parse(storedBranches));
    } else {
      setBranches(initialBranches);
      localStorage.setItem('branches', JSON.stringify(initialBranches));
    }
  }, []);

  // Guardar en localStorage cuando cambien las sucursales
  useEffect(() => {
    if (branches.length > 0) {
      localStorage.setItem('branches', JSON.stringify(branches));
    }
  }, [branches]);

  const addBranch = (branchData) => {
    setIsLoading(true);
    try {
      const newBranch = {
        ...branchData,
        id: Date.now(),
        isActive: true,
      };
      setBranches(prev => [...prev, newBranch]);
      setError(null);
    } catch (err) {
      setError('Error al agregar sucursal');
    } finally {
      setIsLoading(false);
    }
  };

  const updateBranch = (id, branchData) => {
    setIsLoading(true);
    try {
      setBranches(prev => 
        prev.map(branch => 
          branch.id === id ? { ...branch, ...branchData } : branch
        )
      );
      setError(null);
    } catch (err) {
      setError('Error al actualizar sucursal');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteBranch = (id) => {
    setIsLoading(true);
    try {
      setBranches(prev => prev.filter(branch => branch.id !== id));
      if (selectedBranch && selectedBranch.id === id) {
        setSelectedBranch(null);
      }
      setError(null);
    } catch (err) {
      setError('Error al eliminar sucursal');
    } finally {
      setIsLoading(false);
    }
  };

  const selectBranch = (branch) => {
    setSelectedBranch(branch);
  };

  const getActiveBranches = () => {
    return branches.filter(branch => branch.isActive);
  };

  const value = {
    branches,
    selectedBranch,
    isLoading,
    error,
    addBranch,
    updateBranch,
    deleteBranch,
    selectBranch,
    getActiveBranches,
    setError
  };

  return (
    <BranchContext.Provider value={value}>
      {children}
    </BranchContext.Provider>
  );
};