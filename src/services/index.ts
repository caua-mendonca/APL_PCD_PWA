// Exportar todos os serviços
export { authService } from './auth';
export { candidatesService } from './candidates';
export { contractorsService } from './contractors';
export { jobsService } from './jobs';
export { eventsService } from './events';
export { calendarService } from './calendar';

// Exportar tipos
export type { LoginRequest, LoginResponse, CandidatoSignupRequest, EmpresaSignupRequest } from './auth';
export type { Candidato, CandidatoCreateRequest, CandidatoUpdateRequest, CandidaturaRequest } from './candidates';
export type { Contratante, ContratanteCreateRequest, ContratanteUpdateRequest, Colaborador, ColaboradorCreateRequest } from './contractors';
export type { Vaga, VagaCreateRequest, VagaUpdateRequest } from './jobs';
export type { Evento, EventoCreateRequest, EventoResponse, EventosListResponse, EventoDeleteResponse } from './events';
export type { Calendario, CalendarioCreateResponse, CalendarioGetResponse } from './calendar';
