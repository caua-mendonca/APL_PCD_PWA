import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  User, 
  MapPin, 
  Briefcase, 
  Edit
} from "lucide-react";

interface PerfilResumoProps {
  nome: string;
  profissao: string;
  localizacao: string;
  nivelExperiencia: string;
  completude: number;
  onEditProfile: () => void;
}

export function PerfilResumo({ 
  nome, 
  profissao, 
  localizacao, 
  nivelExperiencia, 
  completude, 
  onEditProfile 
}: PerfilResumoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Meu Perfil
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm">
            <span>Completude do perfil</span>
            <span className="font-medium">{completude}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-1">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${completude}%` }}
            />
          </div>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span>{localizacao}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-muted-foreground" />
            <span>{nivelExperiencia}</span>
          </div>
        </div>
        
        <Button 
          variant="outline" 
          className="w-full gap-2"
          onClick={onEditProfile}
        >
          <Edit className="w-4 h-4" />
          Editar Perfil
        </Button>
      </CardContent>
    </Card>
  );
}


