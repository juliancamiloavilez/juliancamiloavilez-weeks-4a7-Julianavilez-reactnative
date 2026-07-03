// src/hooks/useItems.ts
// Custom hooks para el catálogo de juegos arcade.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateGamePayload, Game } from '../types';

export const GAMES_QUERY_KEY = ['games'] as const;

export function useGames() {
  return useQuery<Game[]>({
    queryKey: GAMES_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<Game[]>('/games');
      return data;
    },
  });
}

export function useGameById(id: string | number) {
  return useQuery<Game>({
    queryKey: [...GAMES_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<Game>(`/games/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();

  return useMutation<Game, Error, CreateGamePayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<Game>('/games', payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Error al crear juego:', error.message);
    },
  });
}

export function useDeleteGame() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/games/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
    },
  });
}
