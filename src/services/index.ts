// Exportar todos os serviços
export { apiClient, ApiClient } from './api';
export { candidatesService, CandidatesService } from './candidates';
export { companiesService, CompaniesService } from './companies';
export { authService } from './auth';
export { jobsService } from './jobs';
export { contractorsService } from './contractors';
export { eventsService } from './events';
export { calendarService } from './calendar';
export { adminService } from './admin';

// Exportar tipos
export type { ApiResponse, ApiError } from './api';
export type { 
  Candidato, 
  CandidatoCreateRequest, 
  CandidatoUpdateRequest, 
  CandidaturaRequest 
} from './candidates';
export type { 
  Contratante, 
  ContratanteCreateRequest, 
  ContratanteUpdateRequest, 
  Colaborador, 
  ColaboradorCreateRequest 
} from './companies';
export type { 
  LoginRequest, 
  LoginResponse, 
  CandidatoSignupRequest, 
  EmpresaSignupRequest 
} from './auth';
export type { 
  Vaga, 
  VagaCreateRequest, 
  VagaUpdateRequest 
} from './jobs';
export type { 
  Evento, 
  EventoCreateRequest, 
  EventoResponse, 
  EventosListResponse, 
  EventoDeleteResponse 
} from './events';
export type { 
  Calendario, 
  CalendarioCreateResponse, 
  CalendarioGetResponse 
} from './calendar';
export type { 
  Barreira, 
  Acessibilidade, 
  Subtipo, 
  BarreiraCreateRequest, 
  AcessibilidadeCreateRequest, 
  SubtipoCreateRequest 
} from './admin';
