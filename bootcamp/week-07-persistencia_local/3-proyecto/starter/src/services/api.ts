// src/services/api.ts
import axios from 'axios';
import type { Game } from '../types';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchGames(): Promise<Game[]> {
  const { data } = await api.get<Game[]>('/posts', { params: { _limit: 15 } });
  return data;
}

export async function fetchGameById(id: number | string): Promise<Game> {
  const { data } = await api.get<Game>(`/posts/${id}`);
  return data;
}

export async function createGame(
  payload: Omit<Game, 'id'>,
): Promise<Game> {
  const { data } = await api.post<Game>('/posts', payload);
  return data;
}

export async function updateGame(
  id: number | string,
  payload: Partial<Omit<Game, 'id'>>,
): Promise<Game> {
  const { data } = await api.put<Game>(`/posts/${id}`, payload);
  return data;
}
