// src/stores/savedStore.ts
// Store Zustand para gestionar los juegos favoritos del arcade.

import { create } from 'zustand';
import type { Game } from '../types';

interface FavoritesStore {
  favorites: Game[];

  addFavorite: (game: Game) => void;

  removeFavorite: (id: string) => void;

  clearAll: () => void;

  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
  favorites: [],

  addFavorite: (game) => {
    const alreadySaved = get().favorites.some((g) => g.id === game.id);
    if (alreadySaved) return;
    set((state) => ({ favorites: [...state.favorites, game] }));
  },

  removeFavorite: (id) => {
    set((state) => ({ favorites: state.favorites.filter((g) => g.id !== id) }));
  },

  clearAll: () => {
    set({ favorites: [] });
  },

  isFavorite: (id) => {
    return get().favorites.some((g) => g.id === id);
  },
}));
