// src/data/mockData.ts
// Datos de ejemplo del dominio Arcade.

import type { Game } from '../types';

export const GAMES: Game[] = [
  {
    id: '1',
    title: 'Pac-Man',
    genre: 'action',
    year: 1980,
    manufacturer: 'Namco',
    players: 1,
    description: 'El clásico come-come. Guía a Pac-Man por el laberinto mientras evitas a los fantasmas Blinky, Pinky, Inky y Clyde.',
  },
  {
    id: '2',
    title: 'Street Fighter II',
    genre: 'fighting',
    year: 1991,
    manufacturer: 'Capcom',
    players: 2,
    description: 'El legendario juego de peleas que definió el género. Elige entre Ryu, Ken, Chun-Li y más.',
  },
  {
    id: '3',
    title: 'Space Invaders',
    genre: 'shooter',
    year: 1978,
    manufacturer: 'Taito',
    players: 1,
    description: 'Defiende la Tierra de oleadas de invasores alienígenas que descienden cada vez más rápido.',
  },
  {
    id: '4',
    title: 'Donkey Kong',
    genre: 'platform',
    year: 1981,
    manufacturer: 'Nintendo',
    players: 1,
    description: 'Mario debe rescatar a la princesa Pauline del gran gorila Donkey Kong saltando barriles y escaleras.',
  },
  {
    id: '5',
    title: 'Galaga',
    genre: 'shooter',
    year: 1981,
    manufacturer: 'Namco',
    players: 1,
    description: 'Dispara a formaciones de alienígenas Galaga en este clásico matamarcianos de la edad de oro.',
  },
  {
    id: '6',
    title: 'Mortal Kombat II',
    genre: 'fighting',
    year: 1993,
    manufacturer: 'Midway',
    players: 2,
    description: 'La secuela que superó al original con fatalities más sangrientos y nuevos personajes.',
  },
  {
    id: '7',
    title: 'Tetris',
    genre: 'puzzle',
    year: 1984,
    manufacturer: 'Alexey Pajitnov',
    players: 1,
    description: 'El rompecabezas definitivo. Encaja piezas que caen para completar líneas y ganar puntos.',
  },
  {
    id: '8',
    title: 'OutRun',
    genre: 'racing',
    year: 1986,
    manufacturer: 'Sega',
    players: 1,
    description: 'Conduce a toda velocidad por paisajes icónicos al ritmo de "Passing Breeze" en este clásico de Sega.',
  },
];
