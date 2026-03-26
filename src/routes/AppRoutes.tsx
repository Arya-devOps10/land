import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import PublicLayout from '../layouts/PublicLayout'; // NEW

// Security Gatekeeper
import ProtectedRoute from './ProtectedRoute';

// --- Pages ---

// Public Zone
import Landing from '../pages/public/Landing';
import PublicLedger from '../pages/public/PublicLedger'; // NEW
import GlobalVerify from '../pages/public/GlobalVerify';

// Auth Zone
import Login from '../pages/auth/Login';

// Portal Zone (Protected)
import UserDashboard from '../pages/portal/UserDashboard';
import RegisterProperty from '../pages/portal/RegisterProperty';
import TransferAssets from '../pages/portal/TransferAssets';
import PropertyDetails from '../pages/portal/PropertyDetails';
import UserHistory from '../pages/portal/UserHistory';

// Common
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      
      {/* 1. PUBLIC EXPLORER ZONE (No Sidebar, Top Nav) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/ledger" element={<PublicLedger />} />
        <Route path="/verify" element={<GlobalVerify />} />
      </Route>

      {/* 2. AUTHENTICATION ZONE */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<Login />} />
      </Route>

      {/* 3. PROTECTED PORTAL ZONE (Sidebar + User Header) */}
      <Route 
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        {/* Redirect base /portal or similar if needed, or just use /dashboard */}
        <Route path="/dashboard" element={<UserDashboard />} />
        
        {/* Property Operations */}
        <Route path="/register" element={<RegisterProperty />} />
        <Route path="/transfer" element={<TransferAssets />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        
        {/* Personal Activity */}
        <Route path="/history" element={<UserHistory />} />
        
        {/* Verify can also exist here if you want it inside the sidebar too */}
        <Route path="/portal-verify" element={<GlobalVerify />} />
      </Route>

      {/* 4. ERROR HANDLING */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />

    </Routes>
  );
}