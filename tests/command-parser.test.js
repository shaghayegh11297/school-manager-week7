import { test, expect, vi, afterEach } from 'vitest';

import { parseCommand } from '../src/command-parser.js';

import { handleTraineeCommand } from '../src/traineeCommands.js';
import { handleCourseCommand } from '../src/courseCommands.js';
import { printError } from '../src/helpers.js';

// Mock dependencies
vi.mock('../src/traineeCommands.js', () => ({
  handleTraineeCommand: vi.fn(),
}));

vi.mock('../src/courseCommands.js', () => ({
  handleCourseCommand: vi.fn(),
}));

vi.mock('../src/helpers.js', () => ({
  printError: vi.fn(),
}));

afterEach(() => {
  vi.clearAllMocks();
});

// TRAINEE COMMAND TESTS

test('handles trainee commands', () => {
  // Arrange
  const command = 'TRAINEE ADD John Smith';

  // Act
  parseCommand(command);

  // Assert
  expect(handleTraineeCommand).toHaveBeenCalledWith([
    'TRAINEE',
    'ADD',
    'John',
    'Smith',
  ]);
});

test('handles trainee update command', () => {
  // Arrange
  const command = 'TRAINEE UPDATE 123 John Smith';

  // Act
  parseCommand(command);

  // Assert
  expect(handleTraineeCommand).toHaveBeenCalledWith([
    'TRAINEE',
    'UPDATE',
    '123',
    'John',
    'Smith',
  ]);
});

// COURSE COMMAND TESTS

test('handles course commands', () => {
  // Arrange
  const command = 'COURSE ADD Java 2026-12-15';

  // Act
  parseCommand(command);

  // Assert
  expect(handleCourseCommand).toHaveBeenCalledWith([
    'COURSE',
    'ADD',
    'Java',
    '2026-12-15',
  ]);
});

test('handles course join command', () => {
  // Arrange
  const command = 'COURSE JOIN 10 20';

  // Act
  parseCommand(command);

  // Assert
  expect(handleCourseCommand).toHaveBeenCalledWith([
    'COURSE',
    'JOIN',
    '10',
    '20',
  ]);
});

// EMPTY COMMAND TEST

test('does nothing when command is empty', () => {
  // Arrange
  const command = '';

  // Act
  parseCommand(command);

  // Assert
  expect(handleTraineeCommand).not.toHaveBeenCalled();
  expect(handleCourseCommand).not.toHaveBeenCalled();
  expect(printError).not.toHaveBeenCalled();
});

// EXPORT COMMAND TESTS

test('prints an error when export file name is missing', () => {
  // Arrange
  const command = 'EXPORT HTML';

  // Act
  parseCommand(command);

  // Assert
  expect(printError).toHaveBeenCalledWith('Must provide a file name');
});

// UNKNOWN COMMAND TEST

test('prints an error for unknown commands', () => {
  // Arrange
  const command = 'UNKNOWN COMMAND';

  // Act
  parseCommand(command);

  // Assert
  expect(printError).toHaveBeenCalledWith('Unknown command');
});
