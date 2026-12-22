import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sum } from '../src/sum.js';

test('sum adds two numbers', () => {
  assert.equal(sum(2, 3), 5);
});

test('sum is broken on purpose', () => assert.equal(sum(2, 2), 5));
