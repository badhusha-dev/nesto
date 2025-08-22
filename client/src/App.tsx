import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import UsersPage from "./pages/admin/UsersPage";
import VendorsPage from "./pages/admin/VendorsPage";

// Vendor pages
import VendorDashboard from "./pages/vendor/Dashboard";
import StaffPage from "./pages/vendor/StaffPage";
import ProductsPage from "./pages/vendor/ProductsPage";
import OrdersPage from "./pages/vendor/OrdersPage";

// User pages
import UserHome from "./pages/user/Home";
import Shop from "./pages/user/Shop";
import Cart from "./pages/user/Cart";
import Orders from "./pages/user/Orders";

import NotFound from "@/pages/not-found";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Admin Routes */}
      <Route 
        path="/admin/dashboard" 
        element={
          <ProtectedRoute requiredRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/users" 
        element={
          <ProtectedRoute requiredRoles={['admin']}>
            <UsersPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/vendors" 
        element={
          <ProtectedRoute requiredRoles={['admin']}>
            <VendorsPage />
          </ProtectedRoute>
        } 
      />
      
      {/* Vendor Routes */}
      <Route 
        path="/vendor/dashboard" 
        element={
          <ProtectedRoute requiredRoles={['vendor']}>
            <VendorDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/vendor/staff" 
        element={
          <ProtectedRoute requiredRoles={['vendor']}>
            <StaffPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/vendor/products" 
        element={
          <ProtectedRoute requiredRoles={['vendor']}>
            <ProductsPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/vendor/orders" 
        element={
          <ProtectedRoute requiredRoles={['vendor']}>
            <OrdersPage />
          </ProtectedRoute>
        } 
      />
      
      {/* User Routes */}
      <Route 
        path="/home" 
        element={
          <ProtectedRoute requiredRoles={['user']}>
            <UserHome />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/shop" 
        element={
          <ProtectedRoute requiredRoles={['user']}>
            <Shop />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/cart" 
        element={
          <ProtectedRoute requiredRoles={['user']}>
            <Cart />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/orders" 
        element={
          <ProtectedRoute requiredRoles={['user']}>
            <Orders />
          </ProtectedRoute>
        } 
      />
      
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Router>
            <AppRoutes />
            <Toaster />
          </Router>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}