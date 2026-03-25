import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';

// Security Gatekeeper
import ProtectedRoute from './ProtectedRoute';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import RegisterProperty from '../pages/RegisterProperty';
import TransferOwnership from '../pages/TransferOwnership';
import VerifyProperty from '../pages/VerifyProperty';
import PropertyDetails from '../pages/PropertyDetails';
import History from '../pages/History';
import NotFound from '../pages/NotFound';

/**
 * AppRoutes: The Central Traffic Controller
 * ----------------------------------------
 * Public: Landing Page (/)
 * Auth: Login Identity Challenge (/auth/login)
 * Protected: All Dashboard & Registry features (Locked via ProtectedRoute)
 */
export default function AppRoutes() {
  return (
    <Routes>
      {/* 1. Public Route: Marketing & Intro */}
      <Route path="/" element={<Landing />} />

      {/* 2. Authentication Flow: Identity Verification */}
      <Route path="/auth" element={<AuthLayout />}>
        {/* Redirect /auth to /auth/login */}
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<Login />} />
      </Route>

      {/* 3. Protected App Routes: Registry Management */}
      <Route 
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Property Operations */}
        <Route path="/register" element={<RegisterProperty />} />
        <Route path="/transfer" element={<TransferOwnership />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        
        {/* Ledger & Verification */}
        <Route path="/verify" element={<VerifyProperty />} />
        <Route path="/history" element={<History />} />
      </Route>

      {/* 4. 404 Fallback */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}