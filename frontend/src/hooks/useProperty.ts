import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';
import { Property } from '../types/property';

export function useProperty(id: string | undefined) {
  return useQuery<Property, Error>({
    queryKey: ['property', id],
    queryFn: async () => {
      const response = await api.get<Property>(`/properties/${id}`);
      return response.data;
    },
    enabled: Boolean(id),
  });
}
