import { useAuth } from './useAuth';

export function usePermissions() {
  const { user } = useAuth();
  
  const isAdmin = user?.role === 'admin';
  const isMembre = user?.role === 'membre' || !user?.role;
  
  return {
    isAdmin,
    isMembre,
    role: user?.role
  };
}