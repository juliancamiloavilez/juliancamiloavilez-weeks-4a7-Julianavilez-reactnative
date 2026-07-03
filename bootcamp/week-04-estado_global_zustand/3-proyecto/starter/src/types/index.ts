// src/types/index.ts
// Interface del dominio Arcade.

export interface Game {
  id: string;
  title: string;
  genre: 'shooter' | 'puzzle' | 'fighting' | 'racing' | 'platform' | 'action' | 'sports';
  year: number;
  manufacturer: string;
  players: number;
  description: string;
}
