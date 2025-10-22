import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Filter } from "lucide-react";

interface FiltrosRapidosProps {
  onAplicarFiltros: (filtros: FiltrosState) => void;
  isLoading?: boolean;
}

export interface FiltrosState {
  localizacao: string;
  tiposVaga: string[];
}

export function FiltrosRapidos({ onAplicarFiltros, isLoading = false }: FiltrosRapidosProps) {
  const [filtros, setFiltros] = useState<FiltrosState>({
    localizacao: "",
    tiposVaga: []
  });

  const tiposVagaOptions = [
    { value: "CLT", label: "CLT" },
    { value: "PJ", label: "PJ" },
    { value: "Estágio", label: "Estágio" }
  ];

  const handleTipoVagaChange = (tipo: string, checked: boolean) => {
    setFiltros(prev => ({
      ...prev,
      tiposVaga: checked 
        ? [...prev.tiposVaga, tipo]
        : prev.tiposVaga.filter(t => t !== tipo)
    }));
  };

  const handleAplicarFiltros = () => {
    onAplicarFiltros(filtros);
  };

  const handleLimparFiltros = () => {
    setFiltros({
      localizacao: "",
      tiposVaga: []
    });
    onAplicarFiltros({
      localizacao: "",
      tiposVaga: []
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Filtros Rápidos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <label className="text-sm font-medium mb-1 block">Localização</label>
          <Input 
            placeholder="Ex: São Paulo, SP" 
            value={filtros.localizacao}
            onChange={(e) => setFiltros(prev => ({ ...prev, localizacao: e.target.value }))}
          />
        </div>
        
        <div>
          <label className="text-sm font-medium mb-1 block">Tipo de vaga</label>
          <div className="space-y-2">
            {tiposVagaOptions.map((tipo) => (
              <label key={tipo.value} className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  className="rounded" 
                  checked={filtros.tiposVaga.includes(tipo.value)}
                  onChange={(e) => handleTipoVagaChange(tipo.value, e.target.checked)}
                />
                <span className="text-sm">{tipo.label}</span>
              </label>
            ))}
          </div>
        </div>
        
        <div className="space-y-2">
          <Button 
            variant="default" 
            className="w-full"
            onClick={handleAplicarFiltros}
            disabled={isLoading}
          >
            {isLoading ? "Aplicando..." : "Aplicar Filtros"}
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full"
            onClick={handleLimparFiltros}
            disabled={isLoading}
          >
            Limpar Filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


