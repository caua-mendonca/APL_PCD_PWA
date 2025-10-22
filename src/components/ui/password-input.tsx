import React, { useState, forwardRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Eye, EyeOff, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { validatePassword, PasswordValidationResult } from '@/utils/passwordValidation';

export interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: string;
  onChange?: (value: string, validation: PasswordValidationResult) => void;
  showStrength?: boolean;
  showRequirements?: boolean;
  error?: boolean;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ 
    value = '', 
    onChange, 
    showStrength = true, 
    showRequirements = true, 
    error = false, 
    className, 
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [validation, setValidation] = useState<PasswordValidationResult | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      const validationResult = validatePassword(newValue);
      
      setValidation(validationResult);
      onChange?.(newValue, validationResult);
    };

    const getStrengthColor = (strength: string) => {
      switch (strength) {
        case 'strong': return 'bg-green-500';
        case 'medium': return 'bg-yellow-500';
        case 'weak': return 'bg-red-500';
        default: return 'bg-gray-300';
      }
    };

    const getStrengthText = (strength: string) => {
      switch (strength) {
        case 'strong': return 'Forte';
        case 'medium': return 'Média';
        case 'weak': return 'Fraca';
        default: return '';
      }
    };

    return (
      <div className="space-y-3">
        <div className="relative">
          <Input
            ref={ref}
            type={showPassword ? 'text' : 'password'}
            value={value}
            onChange={handleChange}
            className={cn(
              error || (validation && !validation.isValid) ? 'border-red-500 focus:border-red-500' : '',
              'pr-20',
              className
            )}
            {...props}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>

        {/* Indicador de força da senha */}
        {showStrength && validation && value.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Força da senha:</span>
              <Badge 
                variant={validation.strength === 'strong' ? 'default' : validation.strength === 'medium' ? 'secondary' : 'destructive'}
                className="text-xs"
              >
                {getStrengthText(validation.strength)}
              </Badge>
            </div>
            <Progress 
              value={(validation.score / 5) * 100} 
              className="h-2"
            />
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", getStrengthColor(validation.strength))} />
              <span className="text-xs text-muted-foreground">
                {validation.score}/5 critérios atendidos
              </span>
            </div>
          </div>
        )}

        {/* Lista de requisitos */}
        {showRequirements && validation && (
          <div className="space-y-1">
            <div className="text-sm font-medium">Requisitos da senha:</div>
            <ul className="space-y-1 text-xs">
              <li className={cn(
                "flex items-center gap-2",
                value.length >= 8 ? "text-green-600" : "text-red-600"
              )}>
                {value.length >= 8 ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                Pelo menos 8 caracteres
              </li>
              <li className={cn(
                "flex items-center gap-2",
                /[A-Z]/.test(value) ? "text-green-600" : "text-red-600"
              )}>
                {/[A-Z]/.test(value) ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                Uma letra maiúscula
              </li>
              <li className={cn(
                "flex items-center gap-2",
                /[a-z]/.test(value) ? "text-green-600" : "text-red-600"
              )}>
                {/[a-z]/.test(value) ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                Uma letra minúscula
              </li>
              <li className={cn(
                "flex items-center gap-2",
                /\d/.test(value) ? "text-green-600" : "text-red-600"
              )}>
                {/\d/.test(value) ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                Um número
              </li>
              <li className={cn(
                "flex items-center gap-2",
                (() => {
                  const specialCharCount = (value.match(/[@$!%*?&]/g) || []).length;
                  return specialCharCount === 1 ? "text-green-600" : "text-red-600";
                })()
              )}>
                {(() => {
                  const specialCharCount = (value.match(/[@$!%*?&]/g) || []).length;
                  return specialCharCount === 1 ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />;
                })()}
                Exatamente um caractere especial (@$!%*?&)
              </li>
            </ul>
          </div>
        )}

        {/* Mensagens de erro */}
        {validation && validation.errors.length > 0 && (
          <div className="space-y-1">
            {validation.errors.map((error, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="h-3 w-3" />
                {error}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export { PasswordInput };
