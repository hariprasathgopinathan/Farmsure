import React from 'react';
import { useApp } from '../../context/AppContext';
import { FarmerDashboard } from './FarmerDashboard';
import { BuyerDashboard } from './BuyerDashboard';
import { LandownerDashboard } from './LandownerDashboard';
import { AdminDashboard } from './AdminDashboard';

export const DashboardRouter: React.FC = () => {
  const { currentRole } = useApp();

  switch (currentRole) {
    case 'buyer':
      return <BuyerDashboard />;
    case 'landowner':
      return <LandownerDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'farmer':
    default:
      return <FarmerDashboard />;
  }
};
