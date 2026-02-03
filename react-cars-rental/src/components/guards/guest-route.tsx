import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Loading from '../screens/loading';
import { UserRole } from '@/types/users';


interface GuestRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function GuestRoute({ 
  children, 
  // redirectTo = '/home' 
}: GuestRouteProps) {
  const { user, loading } = useAuth();
  console.log('GEST USER : ',user)
  // Show loading while checking auth status
  if (loading) {
    return <Loading />;
  }

  // If user is logged in, redirect to dashboard
  if (user) {
    const redirectTo = user.role === UserRole.Admin ? '/admin' : '/' 
    return <Navigate to={redirectTo} replace />;
  }

  // User is not logged in, show login/register page
  return <>{children}</>;
}