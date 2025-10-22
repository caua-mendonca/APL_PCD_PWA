import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, 
  Clock, 
  Star, 
  Heart, 
  Building,
  Eye
} from "lucide-react";
import { Vaga } from "@/services/jobs";

interface VagaCardProps {
  vaga: Vaga;
  onCandidatar: (vagaId: string) => void;
  onVisualizar?: (vaga: Vaga) => void;
  isCandidatado?: boolean;
  isLoading?: boolean;
}

export function VagaCard({ 
  vaga, 
  onCandidatar, 
  onVisualizar, 
  isCandidatado = false, 
  isLoading = false 
}: VagaCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg text-foreground">{vaga.titulo || "Título não informado"}</h3>
              {vaga.status && (
                <Badge variant="default" className="text-xs">
                  Ativa
                </Badge>
              )}
            </div>
            
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {vaga.descricao || "Descrição não informada"}
            </p>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {vaga.localidade || "Local não informado"}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {formatCurrency(vaga.salario || 0)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Até {formatDate(vaga.data_fim || new Date().toISOString())}
              </span>
            </div>

            {vaga.acessibilidade && (
              <div className="mb-3">
                <Badge variant="outline" className="text-xs">
                  <Building className="w-3 h-3 mr-1" />
                  {vaga.acessibilidade}
                </Badge>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            {onVisualizar && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onVisualizar(vaga)}
                className="gap-1"
              >
                <Eye className="w-4 h-4" />
                Ver
              </Button>
            )}
            
            <Button 
              size="sm"
              onClick={() => onCandidatar(vaga.id)}
              disabled={isCandidatado || isLoading}
              className="gap-2"
              variant={isCandidatado ? "secondary" : "default"}
            >
              <Heart className="w-4 h-4" />
              {isLoading ? "Candidatando..." : isCandidatado ? "Candidatado" : "Candidatar-se"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


