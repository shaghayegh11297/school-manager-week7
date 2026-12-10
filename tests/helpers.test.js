import { test, expect } from 'vitest';

import {
  notFoundMessage,
  isDigits,
  findById,
  generateUniqueId,
  isValidDate,
} from '../src/helpers.js';

test('creates the correct error message', () => {
  // Arrange
  const type = 'Trainee';
  const id = '12345';

  // Act
  const result = notFoundMessage(type, id);

  // Assert
  expect(result).toBe('Trainee with ID 12345 does not exist');
});

test('accepts numeric strings', () => {
  const result = isDigits('12345');

  expect(result).toBe(true);
});

test('rejects invalid numeric strings', () => {
  expect(isDigits('abc')).toBe(false);
  expect(isDigits('12abc')).toBe(false);
  expect(isDigits('')).toBe(false);
});

test('finds an item by ID', () => {
  // Arrange
  const items = [{ id: 12345, firstName: 'John' }];

  // Act
  const result = findById(items, '12345');

  // Assert
  expect(result).toEqual(items[0]);
});

test('returns undefined for a missing ID', () => {
  const items = [{ id: 12345 }];

  const result = findById(items, '99999');

  expect(result).toBe(undefined);
});

test('rejects an invalid ID', () => {
  const items = [{ id: 12345 }];

  const result = findById(items, 'abc');

  expect(result).toBe(undefined);
});

test('generates a valid unique ID', () => {
  const items = [{ id: 12345 }, { id: 12346 }];

  const id = generateUniqueId(items);

  expect(typeof id).toBe('number');
  expect(id % 1).toBe(0);
  expect(id >= 0).toBe(true);
  expect(id <= 99999).toBe(true);
  expect(id !== 12345).toBe(true);
  expect(id !== 12346).toBe(true);
});

test('accepts valid calendar dates', () => {
  expect(isValidDate('2027-02-01')).toBe(true);
  expect(isValidDate('2028-02-29')).toBe(true);
});

test('rejects invalid calendar dates', () => {
  expect(isValidDate('2027-02-30')).toBe(false);
  expect(isValidDate('2027-13-01')).toBe(false);
  expect(isValidDate('2027-02-29')).toBe(false);
  expect(isValidDate('1900-02-29')).toBe(false);
  expect(isValidDate('2027-01-00')).toBe(false);
});

test('rejects incorrect date formats', () => {
  expect(isValidDate('01-02-2027')).toBe(false);
  expect(isValidDate('2027-2-1')).toBe(false);
  expect(isValidDate('abc')).toBe(false);
});
