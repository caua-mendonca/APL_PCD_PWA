// Utilitários para máscaras de input
export const masks = {
  // Máscara para telefone/celular
  phone: (value: string): string => {
    // Remove tudo que não é dígito
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara baseada no tamanho
    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
  },

  // Máscara para CPF
  cpf: (value: string): string => {
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    } else if (numbers.length <= 9) {
      return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    } else {
      return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
    }
  },

  // Máscara para CNPJ
  cnpj: (value: string): string => {
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 5) {
      return `${numbers.slice(0, 2)}.${numbers.slice(2)}`;
    } else if (numbers.length <= 8) {
      return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5)}`;
    } else if (numbers.length <= 12) {
      return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5, 8)}/${numbers.slice(8)}`;
    } else {
      return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5, 8)}/${numbers.slice(8, 12)}-${numbers.slice(12, 14)}`;
    }
  },

  // Máscara para CEP
  cep: (value: string): string => {
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length <= 5) {
      return numbers;
    } else {
      return `${numbers.slice(0, 5)}-${numbers.slice(5, 8)}`;
    }
  },

  // Máscara para número de casa
  houseNumber: (value: string): string => {
    // Remove tudo que não é dígito ou letra
    return value.replace(/[^0-9A-Za-z]/g, '');
  },

  // Máscara para nome (apenas letras e espaços)
  name: (value: string): string => {
    // Remove números e caracteres especiais, mantém apenas letras e espaços
    return value.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
  },

  // Máscara para email (remove espaços)
  email: (value: string): string => {
    return value.replace(/\s/g, '').toLowerCase();
  }
};

// Funções para remover máscaras
export const unmask = {
  phone: (value: string): string => value.replace(/\D/g, ''),
  cpf: (value: string): string => value.replace(/\D/g, ''),
  cnpj: (value: string): string => value.replace(/\D/g, ''),
  cep: (value: string): string => value.replace(/\D/g, ''),
  name: (value: string): string => value.trim(),
  email: (value: string): string => value.trim().toLowerCase()
};

// Validações
export const validators = {
  phone: (value: string): boolean => {
    const numbers = unmask.phone(value);
    return numbers.length === 10 || numbers.length === 11;
  },

  cpf: (value: string): boolean => {
    const numbers = unmask.cpf(value);
    if (numbers.length !== 11) return false;
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(numbers)) return false;
    
    // Validação do CPF
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(numbers[i]) * (10 - i);
    }
    let digit1 = 11 - (sum % 11);
    if (digit1 >= 10) digit1 = 0;
    
    if (parseInt(numbers[9]) !== digit1) return false;
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(numbers[i]) * (11 - i);
    }
    let digit2 = 11 - (sum % 11);
    if (digit2 >= 10) digit2 = 0;
    
    return parseInt(numbers[10]) === digit2;
  },

  cnpj: (value: string): boolean => {
    const numbers = unmask.cnpj(value);
    if (numbers.length !== 14) return false;
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{13}$/.test(numbers)) return false;
    
    // Validação do CNPJ
    const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += parseInt(numbers[i]) * weights1[i];
    }
    let digit1 = 11 - (sum % 11);
    if (digit1 >= 10) digit1 = 0;
    
    if (parseInt(numbers[12]) !== digit1) return false;
    
    sum = 0;
    for (let i = 0; i < 13; i++) {
      sum += parseInt(numbers[i]) * weights2[i];
    }
    let digit2 = 11 - (sum % 11);
    if (digit2 >= 10) digit2 = 0;
    
    return parseInt(numbers[13]) === digit2;
  },

  cep: (value: string): boolean => {
    const numbers = unmask.cep(value);
    return numbers.length === 8;
  },

  name: (value: string): boolean => {
    const trimmed = value.trim();
    return trimmed.length >= 2 && /^[A-Za-zÀ-ÿ\s]+$/.test(trimmed);
  },

  email: (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }
};
