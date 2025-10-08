import { useAppSelector } from '@/store/hooks';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth);

  const isAdmin = user?.role === 'ADMIN';
  const isCustomer = user?.role === 'CUSTOMER';

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin,
    isCustomer,
  };
};