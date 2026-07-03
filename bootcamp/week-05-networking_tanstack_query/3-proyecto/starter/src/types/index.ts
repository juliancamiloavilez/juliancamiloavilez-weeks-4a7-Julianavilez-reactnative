// src/types/index.ts
// Interfaces del dominio Arcade.

export interface Game {
  id: number;
  title: string;
  genre: 'shooter' | 'puzzle' | 'fighting' | 'racing' | 'platform' | 'action' | 'sports';
  year: number;
  manufacturer: string;
  players: number;
  description?: string;
}

export type CreateGamePayload = Omit<Game, 'id'>;