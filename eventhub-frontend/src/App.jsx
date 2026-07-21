import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './layouts/Layout';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';

// User pages
import UserDashboard from './pages/UserDashboard';
import MyEvents from './pages/MyEvents';
import Profile from './pages/Profile';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import EventForm from './pages/admin/EventForm';
import UsersList from './pages/admin/UsersList';
import RegistrationsList from './pages/admin/RegistrationsList';
import ContactMessagesList from './pages/admin/ContactMessagesList';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastContainer
          position="top-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
          toastClassName="!rounded-xl !shadow-card !text-sm"
        />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/events" element={<Layout><Events /></Layout>} />
          <Route path="/events/:id" element={<Layout><EventDetails /></Layout>} />
          <Route path="/login" element={<Layout><Login /></Layout>} />
          <Route path="/register" element={<Layout><Register /></Layout>} />
          <Route path="/unauthorized" element={<Layout><Unauthorized /></Layout>} />

          {/* User protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['ROLE_USER']}>
              <Layout><UserDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/my-events" element={
            <ProtectedRoute allowedRoles={['ROLE_USER']}>
              <Layout><MyEvents /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute allowedRoles={['ROLE_USER', 'ROLE_ADMIN']}>
              <Layout><Profile /></Layout>
            </ProtectedRoute>
          } />

          {/* Admin protected routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><AdminDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/events" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><ManageEvents /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/events/new" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><EventForm /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/events/edit/:id" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><EventForm /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><UsersList /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/registrations" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><RegistrationsList /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/messages" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
              <Layout><ContactMessagesList /></Layout>
            </ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
