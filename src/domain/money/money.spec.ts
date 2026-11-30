import { describe, expect, it } from 'vitest';
import { Money } from './money.js';

describe('Money', () => {
  it('should reject invalid money', () => {
    expect(() =>
      Money.from(
        'abc',
        'BRL',
      ),
    ).toThrow();
  });
});