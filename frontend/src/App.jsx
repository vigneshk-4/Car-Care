import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme, App as AntdApp } from 'antd';

// Auth & Landing
import Landing from './pages/Landing';
import UserLogin from './pages/auth/UserLogin';
import MechanicLogin from './pages/auth/MechanicLogin';
import AdminLogin from './pages/auth/AdminLogin';

// Layouts
import UserLayout from './layouts/UserLayout';
import MechanicLayout from './layouts/MechanicLayout';

// User Pages
import UserDashboard from './pages/Dashboard';
import VehicleSelection from './pages/VehicleSelection';
import DynamicQuestions from './pages/DynamicQuestions';
import BookingSummary from './pages/BookingSummary';
import LiveTracking from './pages/LiveTracking';
import AfterService from './pages/AfterService';
import Garage from './pages/user/Garage';
import ScheduledBookings from './pages/user/ScheduledBookings';
import ServiceHistory from './pages/user/ServiceHistory';
import Profile from './pages/user/Profile';
import ProfileSetup from './pages/auth/ProfileSetup';

// Mechanic Pages
import MechanicDashboard from './pages/mechanic/Dashboard';
import ActiveOrder from './pages/mechanic/ActiveOrder';
import MechanicShopRegistration from './pages/mechanic/ShopRegistration';
import MechanicProfile from './pages/mechanic/Profile';

// Admin Pages
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';

const App = () => {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#3b82f6',
          borderRadius: 8,
          colorBgContainer: '#0f172a',
          colorBgElevated: '#1e293b',
          fontFamily: "'Outfit', sans-serif"
        },
      }}
    >
      <AntdApp>
        <Router>
          <div className="app-container">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/auth/user" element={<UserLogin />} />
              <Route path="/auth/mechanic" element={<MechanicLogin />} />
              <Route path="/auth/admin" element={<AdminLogin />} />

              <Route path="/user" element={<UserLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<UserDashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="garage" element={<Garage />} />
                <Route path="scheduled" element={<ScheduledBookings />} />
                <Route path="history" element={<ServiceHistory />} />
                <Route path="profile-setup" element={<ProfileSetup />} />

                <Route path="vehicle/:serviceId" element={<VehicleSelection />} />
                <Route path="questions/:serviceId/:vehicleId" element={<DynamicQuestions />} />
                <Route path="summary" element={<BookingSummary />} />
                <Route path="tracking/:bookingId" element={<LiveTracking />} />
                <Route path="checkout/:bookingId" element={<AfterService />} />

                {/* Placeholders for sidebar unprovided routes */}
                <Route path="*" element={<div style={{ color: '#94a3b8', padding: '40px', textAlign: 'center' }}>Coming Soon</div>} />
              </Route>

              {/* Mechanic Portal */}
              <Route path="/mechanic/shop-registration" element={<MechanicShopRegistration />} />

              <Route path="/mechanic" element={<MechanicLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<MechanicDashboard />} />
                <Route path="order/:id" element={<ActiveOrder />} />
                <Route path="profile" element={<MechanicProfile />} />

                {/* Placeholders */}
                <Route path="*" element={<div style={{ color: '#94a3b8', padding: '40px', textAlign: 'center' }}>Earnings and Settings coming soon</div>} />
              </Route>

              {/* Admin Portal */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="*" element={<div style={{ color: '#94a3b8', padding: '40px', textAlign: 'center' }}>Settings coming soon</div>} />
              </Route>

            </Routes>
          </div>
        </Router>
      </AntdApp>
    </ConfigProvider>
  );
};

export default App;
