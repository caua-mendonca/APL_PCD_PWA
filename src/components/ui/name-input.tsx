import React, { forwardRef } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface NameInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder?: string;
  icon?: React.ReactNode;
}

const NameInput = forwardRef<HTMLInputElement, NameInputProps>(
  ({ label, placeholder, icon, className, onChange, value, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let newValue = e.target.value;

      // Aplicar máscara de nome: remover apenas números e caracteres especiais, manter letras (incluindo acentos) e espaços
      newValue = newValue.replace(/[^A-Za-zÀ-ÿ\s]/g, '');

      // Criar um novo evento com o valor limpo
      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: newValue
        }
      };

      // Chamar onChange com o evento modificado
      onChange?.(syntheticEvent);
    };

    return (
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-3 w-4 h-4 text-muted-foreground">
            {icon}
          </div>
        )}
        <Input
          ref={ref}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            icon && "pl-10",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

NameInput.displayName = 'NameInput';

export { NameInput };
