// src/hooks/useItems.ts
// TanStack Query hooks con caché AsyncStorage para juegos arcade.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createGame, fetchGameById, fetchGames, updateGame } from '../services/api';
import type { Game, GamesWithSource } from '../types';

const GAMES_QUERY_KEY = ['games'] as const;

const CACHE_KEY = '@games_cache';

export function useGames() {
  return useQuery<GamesWithSource>({
    queryKey: GAMES_QUERY_KEY,
    queryFn: async (): Promise<GamesWithSource> => {
      try {
        const data = await fetchGames();
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
        return { games: data, source: 'network' };
      } catch {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          return { games: JSON.parse(cached) as Game[], source: 'cache' };
        }
        throw new Error('Sin red y sin caché disponible');
      }
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useGameById(id: number | string | undefined) {
  return useQuery({
    queryKey: [...GAMES_QUERY_KEY, id],
    queryFn: () => fetchGameById(id!),
    enabled: id !== undefined,
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<Game, 'id'>) => createGame(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
    },
  });
}

export function useUpdateGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: { id: number | string } & Partial<Omit<Game, 'id'>>) =>
      updateGame(id, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: GAMES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...GAMES_QUERY_KEY, variables.id] });
    },
  });
}
