import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';
import { Property } from '../types/property';

export function useProperties() {
  return useQuery<Property[], Error>({
    queryKey: ['properties'],
    queryFn: async () => {
      const response = await api.get<Property[]>('/properties');
      return response.data;
    },
  });
}
