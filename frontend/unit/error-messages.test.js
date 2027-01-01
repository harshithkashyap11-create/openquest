import test from 'node:test';
import assert from 'node:assert/strict';
import { getErrorMessage } from '../src/services/errorMessages.js';

test('empty validation details use the supplied fallback', () => {
  for (const detail of [[], [{ msg: '' }], [{ loc: ['body'] }]]) {
    assert.equal(getErrorMessage({ response: { data: { detail } } }, 'Please try again.'), 'Please try again.');
  }
});

test('malformed validation entries do not hide usable messages or throw', () => {
  const error = { response: { data: { detail: [null, { msg: 'Answer is required.' }, undefined, {}] } } };
  assert.equal(getErrorMessage(error), 'Answer is required.');
  assert.equal(getErrorMessage({ response: { data: { detail: [null] } } }), 'Something went wrong.');
});

test('empty textual details use a readable fallback', () => {
  for (const detail of ['', '   ', { message: '   ' }]) {
    assert.equal(getErrorMessage({ response: { data: { detail } } }), 'Something went wrong.');
  }
});

test('supported server messages and validation messages are preserved', () => {
  for (const detail of ['Server message', { message: 'Server message' }]) {
    assert.equal(getErrorMessage({ response: { data: { detail } } }), 'Server message');
  }
  const detail = [{ msg: 'First problem.' }, { msg: 'Second problem.' }];
  assert.equal(getErrorMessage({ response: { data: { detail } } }), 'First problem. Second problem.');
});

test('timeouts, network errors and unknown server errors retain their messages', () => {
  assert.equal(getErrorMessage({ code: 'ECONNABORTED' }), 'The server took too long to respond. Try again.');
  assert.equal(getErrorMessage(new Error('Network error')), 'Cannot reach ClassPulse. Check that the backend is running.');
  assert.equal(getErrorMessage({ response: { status: 500 } }), 'Something went wrong.');
});
