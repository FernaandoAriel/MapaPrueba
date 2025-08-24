import { useState, useCallback } from 'react';
import { useBranchContext } from '../contexts/BranchContext';

export const useBranches = () => {
  const {
    branches,
    selectedBranch,
    isLoading,
    error,
    addBranch,
    updateBranch,
    deleteBranch,
    selectBranch,
    getActiveBranches
  } = useBranchContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const filteredBranches = useCallback(() => {
    let filtered = branches;

    if (searchTerm) {
      filtered = filtered.filter(branch =>
        branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'address':
          return a.address.localeCompare(b.address);
        default:
          return 0;
      }
    });
  }, [branches, searchTerm, sortBy]);

  const validateBranchData = (data) => {
    const errors = {};

    if (!data.name || data.name.trim().length < 2) {
      errors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!data.address || data.address.trim().length < 10) {
      errors.address = 'La dirección debe ser más específica';
    }

    if (!data.phone || !/^\+?[\d\s\-\(\)]{8,}$/.test(data.phone)) {
      errors.phone = 'Teléfono inválido';
    }

    if (!data.coordinates || data.coordinates.length !== 2) {
      errors.coordinates = 'Coordenadas requeridas';
    }

    if (!data.openingHours || data.openingHours.trim().length < 5) {
      errors.openingHours = 'Horario de atención requerido';
    }

    return errors;
  };

  const handleAddBranch = async (branchData) => {
    const errors = validateBranchData(branchData);
    if (Object.keys(errors).length > 0) {
      throw new Error(JSON.stringify(errors));
    }
    
    addBranch(branchData);
  };

  const handleUpdateBranch = async (id, branchData) => {
    const errors = validateBranchData(branchData);
    if (Object.keys(errors).length > 0) {
      throw new Error(JSON.stringify(errors));
    }
    
    updateBranch(id, branchData);
  };

  return {
    branches: filteredBranches(),
    allBranches: branches,
    activeBranches: getActiveBranches(),
    selectedBranch,
    isLoading,
    error,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    addBranch: handleAddBranch,
    updateBranch: handleUpdateBranch,
    deleteBranch,
    selectBranch,
    validateBranchData
  };
};