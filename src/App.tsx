import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ColorblindModeProvider } from "@/hooks/use-colorblind-mode";
import { AccessibilityProvider } from "@/hooks/use-accessibility";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import ApiIntegrationExample from "@/components/ApiIntegrationExample";
import VagasDebug from "@/components/VagasDebug";
import FormularioRefatorado from "@/components/FormularioRefatorado";
import ApiTest from "@/components/ApiTest";
import Index from "./pages/Index";
import Login from "./pages/Login";
import LoginAdmin from "./pages/LoginAdmin";
import Vagas from "./pages/Vagas";
import DashboardEmpresa from "./pages/DashboardEmpresa";
import DashboardPcd from "./pages/DashboardPcd";
import DashboardAdmin from "./pages/DashboardAdmin";
import PoliticasTermos from "./pages/PoliticasTermos";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ColorblindModeProvider>
        <AccessibilityProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/login-admin" element={<LoginAdmin />} />
              <Route path="/vagas" element={<Vagas />} />
              <Route 
                path="/dashboard-empresa" 
                element={
                  <ProtectedRoute userType="empresa">
                    <DashboardEmpresa />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard-pcd" 
                element={
                  <ProtectedRoute userType="candidato">
                    <DashboardPcd />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard-admin" 
                element={
                  <ProtectedRoute userType="admin">
                    <DashboardAdmin />
                  </ProtectedRoute>
                } 
              />
              <Route path="/politicas-termos" element={<PoliticasTermos />} />
              <Route path="/api-test" element={<ApiIntegrationExample />} />
              <Route path="/vagas-debug" element={<VagasDebug />} />
              <Route path="/formulario-refatorado" element={<FormularioRefatorado />} />
              <Route path="/api-test-simple" element={<ApiTest />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AccessibilityProvider>
      </ColorblindModeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
