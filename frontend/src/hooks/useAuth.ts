import { useMutation } from '@tanstack/react-query';
import api from '../utils/api';
import { AuthResponse, LoginRequest, RegisterRequest } from '../types/auth';

const AUTH_TOKEN_KEY = 'homesphere_token';

export function useAuth() {
  const login = useMutation<AuthResponse, Error, LoginRequest>({
    mutationFn: async (payload) => {
      const response = await api.post<AuthResponse>('/auth/login', payload);
      window.localStorage.setItem(AUTH_TOKEN_KEY, response.data.token);
      return response.data;
    },
  });

  const register = useMutation<AuthResponse, Error, RegisterRequest>({
    mutationFn: async (payload) => {
      const response = await api.post<AuthResponse>('/auth/register', payload);
      window.localStorage.setItem(AUTH_TOKEN_KEY, response.data.token);
      return response.data;
    },
  });

  const logout = () => {
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
  };

  return {
    login,
    register,
    logout,
    getToken: () => window.localStorage.getItem(AUTH_TOKEN_KEY),
  };
}
