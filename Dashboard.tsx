import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ExporterDashboard } from '@/components/dashboards/ExporterDashboard';
import { QADashboard } from '@/components/dashboards/QADashboard';
import { ImporterDashboard } from '@/components/dashboards/ImporterDashboard';
import { AdminDashboard } from '@/components/dashboards/AdminDashboard';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case 'exporter':
      return <ExporterDashboard />;
    case 'qa':
      return <QADashboard />;
    case 'importer':
      return <ImporterDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default Dashboard;
