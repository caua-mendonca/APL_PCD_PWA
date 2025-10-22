import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, 
  Clock, 
  Star, 
  Building,
  Calendar
} from "lucide-react";
import { Vaga } from "@/services/jobs";

interface CandidaturaCardProps {
  candidatura: Vaga;
  onVisualizar?: (candidatura: Vaga) => void;
}

export function CandidaturaCard({ candidatura, onVisualizar }: CandidaturaCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'aprovado':
      case 'aceito':
        return 'default';
      case 'rejeitado':
      case 'recusado':
        return 'destructive';
      case 'em análise':
      case 'pendente':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg text-foreground">
                {candidatura.titulo || "Título não informado"}
              </h3>
              <Badge variant={getStatusColor(candidatura.status_inscricao)} className="text-xs">
                {candidatura.status_inscricao || "Em análise"}
              </Badge>
            </div>
            
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {candidatura.descricao || "Descrição não informada"}
            </p>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {candidatura.localidade || "Local não informado"}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {formatCurrency(candidatura.salario || 0)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Até {formatDate(candidatura.data_fim || new Date().toISOString())}
              </span>
            </div>

            {candidatura.acessibilidade && (
              <div className="mb-3">
                <Badge variant="outline" className="text-xs">
                  <Building className="w-3 h-3 mr-1" />
                  {candidatura.acessibilidade}
                </Badge>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>Candidatura realizada em {formatDate(candidatura.data_inicio || new Date().toISOString())}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


