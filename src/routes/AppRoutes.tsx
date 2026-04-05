import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PortalLayout from '../layouts/PortalLayout'; // 🔄 MainLayout renamed to PortalLayout
import AuthLayout from '../layouts/AuthLayout';
import PublicLayout from '../layouts/PublicLayout';

// Security Gatekeeper
import ProtectedRoute from './ProtectedRoute';

// --- Pages ---

// Public Zone
import Landing from '../pages/public/Landing';
import PublicLedger from '../pages/public/PublicLedger'; 
import GlobalVerify from '../pages/public/GlobalVerify';

// Auth Zone
import Login from '../pages/auth/Login';

// Portal Zone (Protected) - 🔄 All renamed components updated here
import InstitutionDashboard from '../pages/portal/InstitutionDashboard';
import IssueCredential from '../pages/portal/IssueCredential';
import ShareCredential from '../pages/portal/ShareCredential';
import CredentialDetails from '../pages/portal/CredentialDetails';
import IssuanceHistory from '../pages/portal/IssuanceHistory';

// Common
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      
      {/* 1. PUBLIC EXPLORER ZONE */}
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

      {/* 3. PROTECTED PORTAL ZONE (BhoomiNet Edition) */}
      <Route 
        element={
          <ProtectedRoute>
            <PortalLayout />
          </ProtectedRoute>
        }
      >
        {/* Main Dashboard */}
        <Route path="/dashboard" element={<InstitutionDashboard />} />
        
        {/* Credential Operations (Paths also updated for better SEO/Clarity) */}
        <Route path="/issue" element={<IssueCredential />} />
        <Route path="/share" element={<ShareCredential />} />
        <Route path="/credential/:id" element={<CredentialDetails />} />
        
        {/* History */}
        <Route path="/history" element={<IssuanceHistory />} />
        
        {/* Internal Verify */}
        <Route path="/portal-verify" element={<GlobalVerify />} />
      </Route>

      {/* 4. ERROR HANDLING */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />

    </Routes>
  );
}