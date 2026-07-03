// src/types/index.ts
// Tipos del dominio Arcade.

export interface Game {
  id: number;
  title: string;
  genre: string;
  year: number;
  manufacturer: string;
  players: number;
  description?: string;
}

export interface CreateGamePayload {
  title: string;
  genre: string;
  year: number;
  manufacturer: string;
  players: number;
  description?: string;
}

export interface UpdateGamePayload {
  id: number;
  title: string;
  genre: string;
  year: number;
  manufacturer: string;
  players: number;
  description?: string;
}
