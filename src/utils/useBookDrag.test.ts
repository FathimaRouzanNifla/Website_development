import test from 'node:test';
import assert from 'node:assert/strict';
import { getDragDirection } from './useBookDrag';

test('book drag commits in either direction at phone and desktop sizes', () => {
  assert.equal(getDragDirection(-100, 3, 280), 'forward');
  assert.equal(getDragDirection(125, -8, 520), 'backward');
  assert.equal(getDragDirection(20, 2, 280), null);
  assert.equal(getDragDirection(-110, 130, 400), null);
  assert.equal(getDragDirection(-70, 0, 520), null);
});
