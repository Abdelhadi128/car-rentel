import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Loading from '../screens/loading';


interface GuestRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function GuestRoute({ 
  children, 
  redirectTo = '/dashboard' 
}: GuestRouteProps) {
  const { user, loading } = useAuth();
  console.log('GEST USER : ',user)
  // Show loading while checking auth status
  if (loading) {
    return <Loading />;
  }

  // If user is logged in, redirect to dashboard
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  // User is not logged in, show login/register page
  return <>{children}</>;
}