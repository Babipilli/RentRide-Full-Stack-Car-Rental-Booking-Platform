import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import './index.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import HomePage from './pages/HomePage';
import VariantDetailsPage from './pages/VariantDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Customer Pages
import CustomerProfilePage from './pages/CustomerProfilePage';
import CustomerBookingsPage from './pages/CustomerBookingsPage';
import PaymentPage from './pages/PaymentPage';
import BookingDetailPage from './pages/BookingDetailPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage';
import AdminVariantsPage from './pages/admin/AdminVariantsPage';
import AdminVehiclesPage from './pages/admin/AdminVehiclesPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div id="root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main className="app-main">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/variant/:id" element={<VariantDetailsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Customer Protected Routes */}
              <Route path="/customer/profile" element={<ProtectedRoute><CustomerProfilePage /></ProtectedRoute>} />
              <Route path="/customer/bookings" element={<ProtectedRoute><CustomerBookingsPage /></ProtectedRoute>} />
              <Route path="/customer/pay/:bookingId" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
              <Route path="/customer/booking-detail/:bookingId" element={<ProtectedRoute><BookingDetailPage /></ProtectedRoute>} />

              {/* Admin Protected Routes */}
              <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
              <Route path="/admin/companies" element={<AdminRoute><AdminCompaniesPage /></AdminRoute>} />
              <Route path="/admin/variants" element={<AdminRoute><AdminVariantsPage /></AdminRoute>} />
              <Route path="/admin/vehicles" element={<AdminRoute><AdminVehiclesPage /></AdminRoute>} />
              <Route path="/admin/bookings" element={<AdminRoute><AdminBookingsPage /></AdminRoute>} />
              <Route path="/admin/customers" element={<AdminRoute><AdminCustomersPage /></AdminRoute>} />

              {/* Catch All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
