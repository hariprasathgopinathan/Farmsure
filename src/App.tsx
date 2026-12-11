import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { ToastContainer } from './components/ui/ToastContainer';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AppLayout } from './layouts/AppLayout';

// Public pages
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Dashboards
import { DashboardRouter } from './pages/dashboard/DashboardRouter';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';

// Crops & Marketplace
import { MarketplacePage } from './pages/crops/MarketplacePage';
import { CropDetailPage } from './pages/crops/CropDetailPage';
import { MyCropsPage } from './pages/crops/MyCropsPage';

// Buyer Requirements & Matching
import { BuyerRequirementsPage } from './pages/requirements/BuyerRequirementsPage';
import { MatchingPage } from './pages/matching/MatchingPage';

// Contracts & Negotiation
import { ContractsListPage } from './pages/contracts/ContractsListPage';
import { ContractDetailPage } from './pages/contracts/ContractDetailPage';

// Payments
import { PaymentsPage } from './pages/payments/PaymentsPage';

// Farmland Access
import { FarmlandPage } from './pages/farmland/FarmlandPage';
import { LandDetailPage } from './pages/farmland/LandDetailPage';
import { LandListingsPage } from './pages/farmland/LandListingsPage';
import { LandRequestsPage } from './pages/farmland/LandRequestsPage';

// Notifications & Profile
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { ProfilePage } from './pages/profile/ProfilePage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Authenticated Application Shell */}
          <Route element={<AppLayout />}>
            {/* Unified Dashboard (switches based on active persona) */}
            <Route path="/dashboard" element={<DashboardRouter />} />

            {/* Produce Marketplace */}
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/marketplace/:id" element={<CropDetailPage />} />
            <Route path="/my-crops" element={<MyCropsPage />} />

            {/* Sourcing Requirements */}
            <Route path="/requirements" element={<BuyerRequirementsPage />} />

            {/* Farmer-Buyer Matching Engine */}
            <Route path="/matching" element={<MatchingPage />} />

            {/* Contracts, Negotiation & Delivery Tracking */}
            <Route path="/contracts" element={<ContractsListPage />} />
            <Route path="/contracts/:id" element={<ContractDetailPage />} />

            {/* Escrow & Payment Records */}
            <Route path="/payments" element={<PaymentsPage />} />

            {/* Farmland Access Feature */}
            <Route path="/farmland" element={<FarmlandPage />} />
            <Route path="/farmland/:id" element={<LandDetailPage />} />
            <Route path="/land-listings" element={<LandListingsPage />} />
            <Route path="/land-requests" element={<LandRequestsPage />} />

            {/* Governance Admin Desk */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Activity & Profile */}
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </LanguageProvider>
  </AppProvider>
  );
};

export default App;
