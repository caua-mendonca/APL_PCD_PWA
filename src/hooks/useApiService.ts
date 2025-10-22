import { useState, useCallback } from 'react';
import { 
  authService, 
  candidatesService, 
  contractorsService, 
  jobsService, 
  eventsService,
  calendarService
} from '@/services';
import type { 
  LoginRequest, 
  CandidatoSignupRequest, 
  EmpresaSignupRequest,
  Candidato,
  CandidatoUpdateRequest,
  CandidaturaRequest,
  Contratante,
  ContratanteUpdateRequest,
  Colaborador,
  ColaboradorCreateRequest,
  Vaga,
  VagaCreateRequest,
  VagaUpdateRequest,
  Evento,
  EventoCreateRequest,
  Calendario
} from '@/services';

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApiService = () => {
  const [state, setState] = useState<ApiState<unknown>>({
    data: null,
    loading: false,
    error: null
  });

  const execute = useCallback(async <T>(apiCall: () => Promise<T>): Promise<{ success: boolean; data?: T; error?: string }> => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const data = await apiCall();
      setState({ data, loading: false, error: null });
      return { success: true, data };
    } catch (error: unknown) {
      const apiError = error as ApiError;
      const errorMessage = apiError.response?.data?.message || apiError.message || 'Erro desconhecido';
      setState({ data: null, loading: false, error: errorMessage });
      return { success: false, error: errorMessage };
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
    
    // Autenticação
    auth: {
      loginCandidato: (data: LoginRequest) => execute(() => authService.loginCandidato(data)),
      loginEmpresa: (data: LoginRequest) => execute(() => authService.loginEmpresa(data)),
      createCandidato: (data: CandidatoSignupRequest) => execute(() => authService.createCandidato(data)),
      createEmpresa: (data: EmpresaSignupRequest) => execute(() => authService.createEmpresa(data)),
      logout: () => authService.logout(),
      isAuthenticated: () => authService.isAuthenticated(),
      getUserData: () => authService.getUserData(),
      saveAuthData: (token: string, user:  unknown) => authService.saveAuthData(token, user)
    },

    // Candidatos
    candidates: {
      getAll: () => execute(() => candidatesService.getAllCandidatos()),
      getById: (id: string) => execute(() => candidatesService.getCandidatoById(id)),
      update: (id: string, data: CandidatoUpdateRequest) => execute(() => candidatesService.updateCandidato(id, data)),
      delete: (id: string) => execute(() => candidatesService.deleteCandidato(id)),
      candidatarVaga: (candidatoId: string, data: CandidaturaRequest) => execute(() => candidatesService.candidatarVaga(candidatoId, data))
    },

    // Contratantes
    contractors: {
      getAll: () => execute(() => contractorsService.getAllContratantes()),
      getById: (id: string) => execute(() => contractorsService.getContratanteById(id)),
      update: (id: string, data: ContratanteUpdateRequest) => execute(() => contractorsService.updateContratante(id, data)),
      delete: (id: string) => execute(() => contractorsService.deleteContratante(id)),
      createColaborador: (empresaId: string, data: ColaboradorCreateRequest) => execute(() => contractorsService.createColaborador(empresaId, data)),
      getColaboradores: (empresaId: string) => execute(() => contractorsService.getColaboradores(empresaId))
    },

    // Vagas
    jobs: {
      create: (empresaId: string, data: VagaCreateRequest) => execute(() => jobsService.createVaga(empresaId, data)),
      getAll: () => execute(() => jobsService.getAllVagas()),
      getById: (id: string) => execute(() => jobsService.getVagaById(id)),
      update: (id: string, data: VagaUpdateRequest) => execute(() => jobsService.updateVaga(id, data)),
      delete: (id: string) => execute(() => jobsService.deleteVaga(id)),
      getByCandidato: (candidatoId: string) => execute(() => jobsService.getVagasByCandidato(candidatoId))
    },

    // Eventos
    events: {
      create: (calendarioId: string, data: EventoCreateRequest) => execute(() => eventsService.createEvento(calendarioId, data)),
      getByCalendario: (calendarioId: string) => execute(() => eventsService.getEventos(calendarioId)),
      delete: (eventoId: string) => execute(() => eventsService.deleteEvento(eventoId))
    },

    // Calendários
    calendar: {
      create: (empresaId: string) => execute(() => calendarService.createCalendario(empresaId)),
      get: (empresaId: string) => execute(() => calendarService.getCalendario(empresaId))
    }
  };
};
