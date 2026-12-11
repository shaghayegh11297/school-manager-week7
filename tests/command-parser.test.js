import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { parseCommand } from '../src/command-parser.js';

describe('Command Parser', () => {
  it('should recognize TRAINEE commands', () => {
    const result = parseCommand('TRAINEE GETALL');

    assert.notEqual(result, 'Unknown command');
  });

  it('should recognize COURSE commands', () => {
    const result = parseCommand('COURSE GETALL');

    assert.notEqual(result, 'Unknown command');
  });

  it('should reject unknown command types', () => {
    const result = parseCommand('STUDENT GETALL');

    assert.equal(result, 'Unknown command');
  });

  it('should reject empty input', () => {
    const result = parseCommand('');

    assert.equal(result, 'Unknown command');
  });

  it('should be case-sensitive', () => {
    const result = parseCommand('trainee GETALL');

    assert.equal(result, 'Unknown command');
  });

  it('should reject unknown trainee actions', () => {
    const result = parseCommand('TRAINEE HELLO');

    assert.equal(result, 'Unknown command');
  });

  it('should reject unknown course actions', () => {
    const result = parseCommand('COURSE HELLO');

    assert.equal(result, 'Unknown command');
  });
});
