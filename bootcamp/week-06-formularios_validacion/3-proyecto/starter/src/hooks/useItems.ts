// src/hooks/useItems.ts
// Custom hooks para CRUD de juegos arcade.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient } from '../services/api';
import type { CreateGamePayload, Game, UpdateGamePayload } from '../types';

export const GAMES_QUERY_KEY = ['games'] as const;

export function useGames() {
  return useQuery<Game[]>({
    queryKey: GAMES_QUERY_KEY,
    queryFn: () => apiClient.get<Game[]>('/games').then(r => r.data),
  });
}

export function useGameById(id: number | string) {
  return useQuery<Game>({
    queryKey: [...GAMES_QUERY_KEY, id],
    queryFn: () => apiClient.get<Game>(`/games/${id}`).then(r => r.data),
    enabled: !!id,
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();
  return useMutation<Game, Error, CreateGamePayload>({
    mutationFn: (payload) =>
      apiClient.post<Game>('/games', payload).then(r => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
    },
  });
}

export function useUpdateGame() {
  const queryClient = useQueryClient();
  return useMutation<Game, Error, UpdateGamePayload>({
    mutationFn: (payload) =>
      apiClient.put<Game>(`/games/${payload.id}`, payload).then(r => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...GAMES_QUERY_KEY, variables.id] });
    },
  });
}
