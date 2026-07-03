// src/hooks/usePreferences.ts
// Hook de preferencias arcade almacenadas con MMKV.

import { useMMKVString, useMMKVBoolean, useMMKVNumber } from 'react-native-mmkv';
import { storage } from '../storage/mmkv';

const PREF_KEYS = {
  SORT_BY:       'pref_sortBy',
  COMPACT_MODE:  'pref_compactMode',
  GAMES_PER_PAGE: 'pref_gamesPerPage',
} as const;

export type SortBy = 'title' | 'year' | 'manufacturer';

export function usePreferences() {
  const [sortBy, setSortBy]         = useMMKVString(PREF_KEYS.SORT_BY, storage);
  const [compactMode, setCompactMode] = useMMKVBoolean(PREF_KEYS.COMPACT_MODE, storage);
  const [gamesPerPage, setGamesPerPage] = useMMKVNumber(PREF_KEYS.GAMES_PER_PAGE, storage);

  return {
    sortBy: (sortBy ?? 'title') as SortBy,
    setSortBy: (value: SortBy) => setSortBy(value),

    compactMode: compactMode ?? false,
    setCompactMode,

    gamesPerPage: gamesPerPage ?? 10,
    setGamesPerPage: (value: number) => setGamesPerPage(value),
  };
}
