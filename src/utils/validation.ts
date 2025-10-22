// Utilitários de validação para dados da API

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateCPF = (cpf: string): boolean => {
  const cleanCPF = cpf.replace(/\D/g, '');
  
  if (cleanCPF.length !== 11) return false;
  
  // Verificar se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
  
  // Validar dígitos verificadores
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(10))) return false;
  
  return true;
};

export const validateCNPJ = (cnpj: string): boolean => {
  const cleanCNPJ = cnpj.replace(/\D/g, '');
  
  if (cleanCNPJ.length !== 14) return false;
  
  // Verificar se todos os dígitos são iguais
  if (/^(\d)\1{13}$/.test(cleanCNPJ)) return false;
  
  // Validar primeiro dígito verificador
  let sum = 0;
  let weight = 2;
  for (let i = 11; i >= 0; i--) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  let remainder = sum % 11;
  const firstDigit = remainder < 2 ? 0 : 11 - remainder;
  if (firstDigit !== parseInt(cleanCNPJ.charAt(12))) return false;
  
  // Validar segundo dígito verificador
  sum = 0;
  weight = 2;
  for (let i = 12; i >= 0; i--) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  remainder = sum % 11;
  const secondDigit = remainder < 2 ? 0 : 11 - remainder;
  if (secondDigit !== parseInt(cleanCNPJ.charAt(13))) return false;
  
  return true;
};

export const validatePhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
};

export const validatePassword = (password: string): boolean => {
  // Pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 número, 1 especial
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const sanitizeString = (str: string): string => {
  return str?.trim() || '';
};

export const sanitizeEmail = (email: string): string => {
  return email?.trim().toLowerCase() || '';
};

export const sanitizePhone = (phone: string): string => {
  return phone?.replace(/\D/g, '') || '';
};

export const sanitizeCPF = (cpf: string): string => {
  return cpf?.replace(/\D/g, '') || '';
};

export const sanitizeCNPJ = (cnpj: string): string => {
  return cnpj?.replace(/\D/g, '') || '';
};

// Validação completa para candidato
export const validateCandidatoData = (data: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!data.name?.trim()) errors.push('Nome é obrigatório');
  if (!data.email?.trim()) errors.push('Email é obrigatório');
  if (!validateEmail(data.email)) errors.push('Email inválido');
  if (data.email !== data.confirme_email) errors.push('Emails não coincidem');
  if (!data.senha) errors.push('Senha é obrigatória');
  if (!validatePassword(data.senha)) errors.push('Senha deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 número e 1 caractere especial');
  if (data.senha !== data.confirme_senha) errors.push('Senhas não coincidem');
  if (!data.telefone) errors.push('Telefone é obrigatório');
  if (!validatePhone(data.telefone)) errors.push('Telefone inválido');
  if (!data.cpf) errors.push('CPF é obrigatório');
  if (!validateCPF(data.cpf)) errors.push('CPF inválido');
  if (!data.data_nascimento) errors.push('Data de nascimento é obrigatória');
  
  return { isValid: errors.length === 0, errors };
};

// Validação completa para empresa
export const validateEmpresaData = (data: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!data.nome_fantasia?.trim()) errors.push('Nome fantasia é obrigatório');
  if (!data.razao_social?.trim()) errors.push('Razão social é obrigatória');
  if (!data.email?.trim()) errors.push('Email é obrigatório');
  if (!validateEmail(data.email)) errors.push('Email inválido');
  if (data.email !== data.confirme_email) errors.push('Emails não coincidem');
  if (!data.senha) errors.push('Senha é obrigatória');
  if (!validatePassword(data.senha)) errors.push('Senha deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 número e 1 caractere especial');
  if (data.senha !== data.confirme_senha) errors.push('Senhas não coincidem');
  if (!data.cnpj) errors.push('CNPJ é obrigatório');
  if (!validateCNPJ(data.cnpj)) errors.push('CNPJ inválido');
  if (!data.telefone) errors.push('Telefone é obrigatório');
  if (!validatePhone(data.telefone)) errors.push('Telefone inválido');
  
  return { isValid: errors.length === 0, errors };
};
