import React, { forwardRef } from 'react';
import { Input } from '@/components/ui/input';
import { masks } from '@/utils/masks';
import { cn } from '@/lib/utils';

export interface MaskedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mask?: 'phone' | 'cpf' | 'cnpj' | 'cep' | 'name' | 'email' | 'houseNumber';
  validate?: boolean;
}

const MaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(
  ({ mask, validate = false, className, onChange, value, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let newValue = e.target.value;

      // Aplicar máscara se especificada
      if (mask && masks[mask]) {
        newValue = masks[mask](newValue);
      }

      // Criar um novo evento com o valor mascarado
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
      <Input
        ref={ref}
        value={value}
        onChange={handleChange}
        className={cn(className)}
        {...props}
      />
    );
  }
);

MaskedInput.displayName = 'MaskedInput';

export { MaskedInput };
