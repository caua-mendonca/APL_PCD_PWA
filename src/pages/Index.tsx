import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import LoginSection from "@/components/LoginSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  const { isAuthenticated, user, loading } = useAuth();

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Se não estiver autenticado, redirecionar para login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver autenticado, redirecionar para o dashboard apropriado
  if (user) {
    const isCandidato = user.name && !user.nome_fantasia;
    const isEmpresa = user.nome_fantasia && !user.name;
    
    if (isCandidato) {
      return <Navigate to="/dashboard-pcd" replace />;
    } else if (isEmpresa) {
      return <Navigate to="/dashboard-empresa" replace />;
    }
  }

  // Fallback: mostrar página inicial (caso raro onde user existe mas não tem tipo definido)
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <LoginSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
