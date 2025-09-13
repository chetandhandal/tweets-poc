import { useAuth as useAuthContext } from '../contexts/AuthContext';

export { useAuth } from '../contexts/AuthContext';

// Additional auth-related hooks can be added here
export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useAuthContext();
  
  return {
    isAuthenticated,
    isLoading,
    isReady: !isLoading,
  };
}

export function useUser() {
  const { user } = useAuthContext();
  return user;
}
