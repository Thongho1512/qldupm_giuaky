import { Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

// Auth Pages
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';

ementPage';
// import { CategoryManagementPage } from '@/features/admin/pages/CategoryManagementPage';
// import { OrderManagementPage } from '@/features/admin/pages/OrderManagementPage';

// Customer Layout
const CustomerLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Customer Routes */}
      <Route
        path="/"
        element={
          <CustomerLayout>
            <HomePage />
          </CustomerLayout>
        }
      />
      
      <Route
        path="/cart"
        element={
          <CustomerLayout>
            <CartPage />
          </CustomerLayout>
        }
      />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <CheckoutPage />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <AdminLayout>
              <Routes>
                <Route path="/" element={<div>Dashboard Page - Coming Soon</div>} />
                <Route path="/users" element={<div>User Management - Coming Soon</div>} />
                <Route path="/categories" element={<div>Category Management - Coming Soon</div>} />
                <Route path="/products" element={<div>Product Management - Coming Soon</div>} />
                <Route path="/orders" element={<div>Order Management - Coming Soon</div>} />
                <Route path="/statistics" element={<div>Statistics - Coming Soon</div>} />
              </Routes>
            </AdminLayout>
          </AdminRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <CustomerLayout>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-xl text-gray-600">Trang không tồn tại</p>
              </div>
            </div>
          </CustomerLayout>
        }
      />
    </Routes>
  );
};