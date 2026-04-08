import sortHeroesByHealth from '../sortHeroes';

describe('sortHeroesByHealth function', () => {
  describe('Basic sorting', () => {
    test('should sort heroes by health in descending order', () => {
      const heroes = [
        { name: 'мечник', health: 10 },
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
      ];

      const expected = [
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
        { name: 'мечник', health: 10 },
      ];

      // Используем toEqual для глубокого сравнения объектов
      expect(sortHeroesByHealth(heroes)).toEqual(expected);
    });

    test('should handle heroes with same health', () => {
      const heroes = [
        { name: 'воин', health: 50 },
        { name: 'маг', health: 50 },
        { name: 'лучник', health: 50 },
      ];

      const expected = [
        { name: 'воин', health: 50 },
        { name: 'маг', health: 50 },
        { name: 'лучник', health: 50 },
      ];

      expect(sortHeroesByHealth(heroes)).toEqual(expected);
    });

    test('should handle negative health values', () => {
      const heroes = [
        { name: 'мертвец', health: -10 },
        { name: 'живой', health: 100 },
        { name: 'раненый', health: 30 },
      ];

      const expected = [
        { name: 'живой', health: 100 },
        { name: 'раненый', health: 30 },
        { name: 'мертвец', health: -10 },
      ];

      expect(sortHeroesByHealth(heroes)).toEqual(expected);
    });
  });

  describe('Edge cases', () => {
    test('should handle empty array', () => {
      expect(sortHeroesByHealth([])).toEqual([]);
    });

    test('should handle single hero', () => {
      const heroes = [{ name: 'маг', health: 100 }];
      expect(sortHeroesByHealth(heroes)).toEqual([{ name: 'маг', health: 100 }]);
    });

    test('should not mutate original array', () => {
      const original = [
        { name: 'мечник', health: 10 },
        { name: 'маг', health: 100 },
      ];

      const originalCopy = [...original];
      sortHeroesByHealth(original);

      // Оригинальный массив не должен измениться
      expect(original).toEqual(originalCopy);
    });
  });

  describe('Error handling', () => {
    test('should throw error if input is not an array', () => {
      expect(() => sortHeroesByHealth(null)).toThrow('Input must be an array');
      expect(() => sortHeroesByHealth(undefined)).toThrow('Input must be an array');
      expect(() => sortHeroesByHealth({})).toThrow('Input must be an array');
      expect(() => sortHeroesByHealth('string')).toThrow('Input must be an array');
      expect(() => sortHeroesByHealth(123)).toThrow('Input must be an array');
    });
  });

  describe('Different data types', () => {
    test('should handle decimal health values', () => {
      const heroes = [
        { name: 'маг', health: 99.9 },
        { name: 'лучник', health: 80.5 },
        { name: 'мечник', health: 100.1 },
      ];

      const expected = [
        { name: 'мечник', health: 100.1 },
        { name: 'маг', health: 99.9 },
        { name: 'лучник', health: 80.5 },
      ];

      expect(sortHeroesByHealth(heroes)).toEqual(expected);
    });

    test('should handle large numbers', () => {
      const heroes = [
        { name: 'герой1', health: 1000000 },
        { name: 'герой2', health: 999999 },
        { name: 'герой3', health: 1000001 },
      ];

      const expected = [
        { name: 'герой3', health: 1000001 },
        { name: 'герой1', health: 1000000 },
        { name: 'герой2', health: 999999 },
      ];

      expect(sortHeroesByHealth(heroes)).toEqual(expected);
    });
  });
});

// Дополнительный блок для демонстрации разницы между toBe и toEqual
describe('toBe vs toEqual demonstration', () => {
  test('toBe compares by reference (not suitable for objects)', () => {
    const heroes = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const result = sortHeroesByHealth(heroes);
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    // toBe провалится, потому что это разные объекты
    // expect(result).toBe(expected); // ❌ Будет ошибка

    // toEqual сравнивает содержимое (Deep Equality)
    expect(result).toEqual(expected); // ✅ Пройдёт
  });

  test('toBe works for primitive values', () => {
    const number = 5;
    const anotherNumber = 5;

    expect(number).toBe(anotherNumber); // ✅ Пройдёт (примитивы)
  });

  test('toEqual performs deep equality check', () => {
    const obj1 = { a: 1, b: { c: 2 } };
    const obj2 = { a: 1, b: { c: 2 } };

    expect(obj1).toEqual(obj2); // ✅ Пройдёт (глубокое сравнение)
    // expect(obj1).toBe(obj2); // ❌ Будет ошибка (разные ссылки)
  });
});
