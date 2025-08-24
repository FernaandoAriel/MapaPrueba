import React, { useState, useEffect } from 'react';
import { BranchProvider } from './contexts/BranchContext';
import Navigation from './components/layout/Navigation';
import PublicMapPage from './pages/PublicMapPage';
import AdminPage from './pages/AdminPage';
import TestPage from './pages/TestPage';

// Importar fuentes de Google
const GoogleFonts = () => {
  useEffect(() => {
    // Cargar fuente Poppins
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Aplicar fuente al body
    document.body.style.fontFamily = 'Poppins, sans-serif';
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return null;
};

function App() {
  const [currentView, setCurrentView] = useState('test'); // Vista por defecto para pruebas

  const renderCurrentView = () => {
    switch (currentView) {
      case 'public':
        return <PublicMapPage className="container mx-auto px-4" />;
      case 'admin':
        return <AdminPage className="container mx-auto px-4" />;
      case 'test':
      default:
        return <TestPage className="container mx-auto px-4" />;
    }
  };

  return (
    <BranchProvider>
      <GoogleFonts />
      <div className="min-h-screen bg-gray-50">
        {/* Navegación principal */}
        <div className="container mx-auto px-4 py-6">
          <Navigation 
            activeView={currentView}
            onViewChange={setCurrentView}
            className="mb-6"
          />
        </div>

        {/* Contenido principal */}
        <main className="pb-12">
          {renderCurrentView()}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-600 font-poppins text-sm">
              Sistema de Sucursales • Demo Completa • 
              <span className="text-blue-600 font-medium"> React + Leaflet + Tailwind CSS</span>
            </p>
            <p className="text-gray-500 font-poppins text-xs mt-1">
              Incluye vista pública para clientes y panel administrativo para gestión
            </p>
          </div>
        </footer>
      </div>
    </BranchProvider>
  );
}

export default App;