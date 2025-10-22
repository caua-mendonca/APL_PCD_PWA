// ============================================================================
// PASSWORD VALIDATION UTILITIES
// ============================================================================

export interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
  strength: 'weak' | 'medium' | 'strong';
  score: number;
}

export interface PasswordRequirements {
  minLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSpecialChars: boolean;
  forbiddenPatterns?: RegExp[];
}

// Configuração padrão para validação de senha
export const DEFAULT_PASSWORD_REQUIREMENTS: PasswordRequirements = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  forbiddenPatterns: [
    /(.)\1{2,}/, // Sequências repetidas
    /123|234|345|456|567|678|789|890/, // Sequências numéricas
    /abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz/, // Sequências alfabéticas
  ]
};

/**
 * Valida uma senha baseada nos requisitos fornecidos
 */
export const validatePassword = (
  password: string,
  requirements: PasswordRequirements = DEFAULT_PASSWORD_REQUIREMENTS
): PasswordValidationResult => {
  const errors: string[] = [];
  let score = 0;

  // Verificar comprimento mínimo
  if (password.length < requirements.minLength) {
    errors.push(`Senha deve ter pelo menos ${requirements.minLength} caracteres`);
  } else {
    score += 1;
  }

  // Verificar letras maiúsculas
  if (requirements.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Senha deve conter pelo menos uma letra maiúscula');
  } else if (requirements.requireUppercase) {
    score += 1;
  }

  // Verificar letras minúsculas
  if (requirements.requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Senha deve conter pelo menos uma letra minúscula');
  } else if (requirements.requireLowercase) {
    score += 1;
  }

  // Verificar números
  if (requirements.requireNumbers && !/\d/.test(password)) {
    errors.push('Senha deve conter pelo menos um número');
  } else if (requirements.requireNumbers) {
    score += 1;
  }

  // Verificar caracteres especiais (apenas 1 necessário)
  if (requirements.requireSpecialChars) {
    const specialCharCount = (password.match(/[@$!%*?&]/g) || []).length;
    if (specialCharCount === 0) {
      errors.push('Senha deve conter pelo menos um caractere especial (@$!%*?&)');
    } else if (specialCharCount > 1) {
      errors.push('Senha deve conter apenas um caractere especial');
    } else {
      score += 1;
    }
  }

  // Verificar padrões proibidos
  if (requirements.forbiddenPatterns) {
    for (const pattern of requirements.forbiddenPatterns) {
      if (pattern.test(password)) {
        errors.push('Senha não pode conter sequências óbvias ou repetitivas');
        break;
      }
    }
  }

  // Calcular força da senha
  let strength: 'weak' | 'medium' | 'strong' = 'weak';
  if (score >= 4 && password.length >= 12) {
    strength = 'strong';
  } else if (score >= 3 && password.length >= 8) {
    strength = 'medium';
  }

  return {
    isValid: errors.length === 0,
    errors,
    strength,
    score
  };
};

/**
 * Gera uma senha forte baseada nos requisitos
 */
export const generateStrongPassword = (length: number = 12): string => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const special = '@$!%*?&';
  
  const allChars = lowercase + uppercase + numbers + special;
  
  let password = '';
  
  // Garantir pelo menos um de cada tipo
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  // Preencher o resto com caracteres aleatórios
  for (let i = 4; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Embaralhar a senha
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

/**
 * Hook para validação de senha em tempo real
 */
export const usePasswordValidation = (
  password: string,
  requirements: PasswordRequirements = DEFAULT_PASSWORD_REQUIREMENTS
) => {
  return validatePassword(password, requirements);
};
