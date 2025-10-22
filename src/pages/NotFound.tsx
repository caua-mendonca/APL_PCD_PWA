import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold text-destructive">404</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Página não encontrada
            </h2>
            <p className="text-muted-foreground">
              A página que você está procurando não existe ou foi movida.
            </p>
          </div>
          
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link to="/" className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                Voltar ao início
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full">
              <Link to="/vagas" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Ver vagas disponíveis
              </Link>
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground">
            <p>Código de erro: 404</p>
            <p>Rota tentada: {location.pathname}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
