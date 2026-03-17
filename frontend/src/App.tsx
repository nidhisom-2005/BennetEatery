import { Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthPage } from './pages/AuthPage';
import { StudentPage } from './pages/StudentPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { VendorPage } from './pages/VendorPage';
import { AdminPage } from './pages/AdminPage';
import { useAuth } from './context/AuthContext';

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <AuthPage />;

  if (user.role === 'student') return <Navigate to="/student" replace />;
  if (user.role === 'vendor') return <Navigate to="/vendor" replace />;
  return <Navigate to="/admin" replace />;
};

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomeRedirect />} />
          <Route
            path="student"
            element={
              <ProtectedRoute roles={['student']}>
                <StudentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="orders"
            element={
              <ProtectedRoute roles={['student']}>
                <MyOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="vendor"
            element={
              <ProtectedRoute roles={['vendor', 'admin']}>
                <VendorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
