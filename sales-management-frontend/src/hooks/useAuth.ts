import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { User } from '@/types/auth.types';

/**
 * Custom hook for accessing auth state
 * @returns Auth state and helper functions
 */
export const useAuth = () => {
  const { user, accessToken, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const isAdmin = user?.role === 'ADMIN';
  const isCustomer = user?.role === 'CUSTOMER';

  return {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    error,
    isAdmin,
    isCustomer,
  };
};