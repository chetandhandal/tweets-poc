// Auth module exports
export { AuthProvider, useAuth } from './contexts/AuthContext';
export { default as ProtectedRoute } from './components/ProtectedRoute';
export { useRequireAuth, useUser } from './hooks/useAuth';
export { default as Login } from './pages/Login';
export { default as Register } from './pages/Register';
