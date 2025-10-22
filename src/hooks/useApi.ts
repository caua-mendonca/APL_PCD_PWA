import { useState, useCallback, useRef } from 'react';

// Tipos para o estado da API
export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  success: boolean;
}

// Tipos para opções do hook
export interface UseApiOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

// Hook refatorado para gerenciar estado de API
export function useApi<T = any>(options: UseApiOptions = {}) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
    success: false
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  // Função para executar uma chamada de API
  const execute = useCallback(async (apiCall: () => Promise<T>) => {
    // Cancelar requisição anterior se existir
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Criar novo AbortController
    abortControllerRef.current = new AbortController();

    setState(prev => ({ 
      ...prev, 
      loading: true, 
      error: null,
      success: false
    }));
    
    try {
      const data = await apiCall();
      setState({ 
        data, 
        loading: false, 
        error: null,
        success: true
      });
      
      // Callback de sucesso
      if (options.onSuccess) {
        options.onSuccess(data);
      }
      
      return { success: true, data };
    } catch (error: any) {
      // Verificar se foi cancelado
      if (error.name === 'AbortError') {
        return { success: false, error: 'Requisição cancelada' };
      }

      const errorMessage = error.response?.data?.message || error.message || 'Erro desconhecido';
      setState({ 
        data: null, 
        loading: false, 
        error: errorMessage,
        success: false
      });
      
      // Callback de erro
      if (options.onError) {
        options.onError(errorMessage);
      }
      
      return { success: false, error: errorMessage };
    }
  }, [options.onSuccess, options.onError]);

  // Função para resetar o estado
  const reset = useCallback(() => {
    // Cancelar requisição em andamento
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    setState({ 
      data: null, 
      loading: false, 
      error: null,
      success: false
    });
  }, []);

  // Função para cancelar requisição
  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  // Função para definir dados manualmente
  const setData = useCallback((data: T) => {
    setState(prev => ({ 
      ...prev, 
      data, 
      error: null,
      success: true
    }));
  }, []);

  // Função para definir erro manualmente
  const setError = useCallback((error: string) => {
    setState(prev => ({ 
      ...prev, 
      error,
      success: false
    }));
  }, []);

  return {
    ...state,
    execute,
    reset,
    cancel,
    setData,
    setError
  };
}

// Hook específico para operações CRUD
export function useCrud<T = any>(options: UseApiOptions = {}) {
  const api = useApi<T>(options);

  const create = useCallback(async (createFn: () => Promise<T>) => {
    return await api.execute(createFn);
  }, [api]);

  const read = useCallback(async (readFn: () => Promise<T>) => {
    return await api.execute(readFn);
  }, [api]);

  const update = useCallback(async (updateFn: () => Promise<T>) => {
    return await api.execute(updateFn);
  }, [api]);

  const remove = useCallback(async (deleteFn: () => Promise<T>) => {
    return await api.execute(deleteFn);
  }, [api]);

  return {
    ...api,
    create,
    read,
    update,
    remove
  };
}
