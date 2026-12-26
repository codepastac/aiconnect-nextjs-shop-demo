import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PRODUCTS, searchProducts } from './catalog.ts';

test('no filters lists the whole catalogue', () => {
  assert.equal(searchProducts().length, PRODUCTS.length);
});

test('query matches name, blurb and tags', () => {
  const hits = searchProducts({ query: 'power bank' });
  assert.ok(hits.length >= 2);
  assert.ok(hits.every((p) => p.category === 'power'));
});

test('category and price filters narrow results', () => {
  const hits = searchProducts({ category: 'audio', maxPriceUsd: 50 });
  assert.ok(hits.length > 0);
  assert.ok(hits.every((p) => p.category === 'audio' && p.priceUsd <= 50));
});

test('unknown query returns an empty list, not an error', () => {
  assert.deepEqual(searchProducts({ query: 'spaceship' }), []);
});
