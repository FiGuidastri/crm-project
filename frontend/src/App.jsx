import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import ClienteForm from './pages/ClienteForm';
import ClienteEdit from './pages/ClienteEdit';  // ← Certifique-se que está importado
import ClienteDetalhes from './pages/ClienteDetalhes';
import Importar from './pages/Importar';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/clientes"
            element={
              <ProtectedRoute>
                <Clientes />
              </ProtectedRoute>
            }
          />
          
          {/* IMPORTANTE: /novo antes de /:id */}
          <Route
            path="/clientes/novo"
            element={
              <ProtectedRoute>
                <ClienteForm />
              </ProtectedRoute>
            }
          />
          
          {/* IMPORTANTE: /:id/editar antes de /:id */}
          <Route
            path="/clientes/:id/editar"
            element={
              <ProtectedRoute>
                <ClienteEdit />
              </ProtectedRoute>
            }
          />
          
          {/* /:id por último */}
          <Route
            path="/clientes/:id"
            element={
              <ProtectedRoute>
                <ClienteDetalhes />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/importar"
            element={
              <ProtectedRoute>
                <Importar />
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
