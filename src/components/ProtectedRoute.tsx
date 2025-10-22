import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  userType?: 'candidato' | 'empresa' | 'admin';
}

export const ProtectedRoute = ({ children, userType }: ProtectedRouteProps) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Verificar tipo de usuário se especificado
  if (userType && user) {
    const isCandidato = user.name && !user.nome_fantasia;
    const isEmpresa = user.nome_fantasia && !user.name;
    
    if (userType === 'candidato' && !isCandidato) {
      return <Navigate to="/dashboard-empresa" replace />;
    }
    
    if (userType === 'empresa' && !isEmpresa) {
      return <Navigate to="/dashboard-pcd" replace />;
    }
  }

  return <>{children}</>;
};
