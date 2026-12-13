import { describe, it, expect, vi } from 'vitest';

import { parseCommand } from '../src/command-parser.js';
import * as courseCommands from '../src/courseCommands.js';

describe('Command Parser', () => {
  it('should recognize TRAINEE commands', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('TRAINEE GETALL');

    expect(spy).toHaveBeenCalledWith('Trainees:');

    spy.mockRestore();
  });

  it('should recognize COURSE commands', () => {
    const spy = vi.spyOn(courseCommands, 'handleCourseCommand');

    parseCommand('COURSE GETALL');

    expect(spy).toHaveBeenCalledWith('GETALL', []);

    spy.mockRestore();
  });

  it('should reject unknown command types', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('STUDENT GETALL');

    expect(spy).toHaveBeenCalledWith('ERROR: Unknown command');

    spy.mockRestore();
  });

  it('should ignore empty input', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('');

    expect(spy).not.toHaveBeenCalled();

    spy.mockRestore();
  });

  it('should be case-sensitive', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('trainee GETALL');

    expect(spy).toHaveBeenCalledWith('ERROR: Unknown command');

    spy.mockRestore();
  });

  it('should reject unknown trainee actions', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('TRAINEE HELLO');

    expect(spy).toHaveBeenCalledWith('ERROR: Unknown trainee command');

    spy.mockRestore();
  });

  it('should reject unknown course actions', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('COURSE HELLO');

    expect(spy).toHaveBeenCalledWith('ERROR: Unknown course command');

    spy.mockRestore();
  });
  it('should find a trainee by name', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('TRAINEE SEARCH John');

    expect(spy).toHaveBeenCalledWith('12345 John Doe');

    spy.mockRestore();
  });
  it('should handle no matching trainees', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('TRAINEE SEARCH Sara');

    expect(spy).toHaveBeenCalledWith('Results:');
    expect(spy).toHaveBeenCalledWith('\nTotal: 0');

    spy.mockRestore();
  });
  it('should reject an empty search query', () => {
    const spy = vi.spyOn(console, 'log');

    parseCommand('TRAINEE SEARCH');

    expect(spy).toHaveBeenCalledWith('ERROR: Must provide a query');

    spy.mockRestore();
  });
});
