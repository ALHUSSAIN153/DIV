import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import SignInPage from './pages/login/SignInPage';
import SignUpPage from './pages/login/SignUpPage';
import { AdminDashboard } from './pages/dashboard/admin/AdminDashboard';
import { ClientDashboard } from './pages/dashboard/client/ClientDashboard';
import SignOutPage from './pages/login/SignOutPage';
import SelectionPage from './pages/login/SelectionPage';

export default function App() {
  return (
    <Router>
      <Routes>

        {/* الحسابات */}
        <Route path="/" element={<SignUpPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signOut" element={<SignOutPage />} />
        <Route path="/selection" element={<SelectionPage />} />
        

        {/* لوحة تحكم المدير (الأدمن) */}
        <Route
          path="/dashboard/admin/*"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* لوحة تحكم العميل */}
        <Route
          path="/dashboard/client/*"
          element={
            <ProtectedRoute allowedRole="client">
              <ClientDashboard />
            </ProtectedRoute>
          }
        />

        {/* التوجيه الافتراضي */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}