// src/index.js
import sortHeroesByHealth from './sortHeroes';

const heroes = [
  { name: 'мечник', health: 10 },
  { name: 'маг', health: 100 },
  { name: 'лучник', health: 80 },
];

const sorted = sortHeroesByHealth(heroes);
console.log('Оригинальный массив:', heroes);
console.log('Отсортированный массив:', sorted);

// Результат:
// [
//   { name: 'маг', health: 100 },
//   { name: 'лучник', health: 80 },
//   { name: 'мечник', health: 10 }
// ]
