import test from 'node:test';
import assert from 'node:assert/strict';
import {saveArticle, readShelf} from './shelf.mjs';
test('a new shelf starts empty', () => assert.deepEqual(readShelf(null), []));
test('equivalent addresses share an entry', () => {
  const list = saveArticle([], 'https://EXAMPLE.org');
  assert.equal(saveArticle(list, 'https://example.org/'), list);
});
test('preserves reading order across storage round trip', () => {
  const list = ['https://one.test/', 'http://two.test/'];
  assert.deepEqual(readShelf(JSON.stringify(list)), list);
});
test('rejects unsafe links and invalid stored records', () => {
  for (const value of ['javascript:void(0)', 'file:///private', 'https://u:p@host.test'])
    assert.throws(() => saveArticle([], value));
  for (const raw of ['null','{}','bad','[123]']) assert.throws(() => readShelf(raw));
});