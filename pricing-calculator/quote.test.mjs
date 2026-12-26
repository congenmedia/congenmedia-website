// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict'
import test from 'node:test'
import { quote } from './quote.mjs'

test('the volume discount applies to all units, with no stacking', () => {
  for (const [qty, percent, total] of [
    [1, 0, 50], [7, 0, 350], [8, 12, 352],
    [15, 12, 660], [16, 20, 640], [999, 20, 39960],
  ]) {
    assert.deepEqual(quote(50, qty), {
      subtotal: 50 * qty, discountPercent: percent, savings: 50 * qty - total, total,
    })
  }
})

test('matches the five website rates across quantities 1 to 999', () => {
  for (const price of [50, 150, 165, 17, 89]) {
    for (let n = 1; n <= 999; n++) {
      const expected = Math.round(price * n * (n >= 16 ? 0.8 : n >= 8 ? 0.88 : 1))
      assert.equal(quote(price, n).total, expected, `price=${price} quantity=${n}`)
    }
  }
})

test('a custom tier replaces the defaults, and rounding happens once', () => {
  const tiers = [{ min: 3, percent: 50 }]
  assert.equal(quote(5, 2, tiers).total, 10)
  assert.deepEqual(quote(5, 3, tiers), {
    subtotal: 15, discountPercent: 50, savings: 7, total: 8,
  })
  assert.equal(quote(5, 16, tiers).total, 40)
  assert.equal(quote(17, 8).total, 120)
  assert.equal(quote(1700, 8).total, 11968)
})

test('supports flat rates, zero prices and a full discount', () => {
  assert.equal(quote(50, 20, []).total, 1000)
  assert.equal(quote(0, 20).total, 0)
  assert.equal(quote(55, 2, [{ min: 2, percent: 100 }]).total, 0)
})

test('rejects invalid quantities, prices and unsafe subtotals', () => {
  for (const bad of [undefined, null, '1', -1, 1.5, NaN, Infinity, 2 ** 53]) {
    assert.throws(() => quote(50, bad), RangeError)
    assert.throws(() => quote(bad, 1), RangeError)
  }
  assert.throws(() => quote(50, 0), RangeError)
  assert.throws(() => quote(Number.MAX_SAFE_INTEGER, 2), RangeError)
  assert.equal(quote(Number.MAX_SAFE_INTEGER, 1, [{ min: 1, percent: 50 }]).total, 2 ** 52)
})

test('rejects malformed, duplicate and out-of-order tiers, including unused ones', () => {
  assert.throws(() => quote(10, 1, null), TypeError)
  const a = { min: 3, percent: 10 }
  for (const tiers of [
    [null], [{}], [a, a], [a, { min: 2, percent: 1 }],
    [{ min: 0, percent: 10 }], [{ min: 1, percent: -5 }],
    [{ min: 9, percent: 101 }], [{ min: 3, percent: 1.5 }],
  ]) {
    assert.throws(() => quote(10, 1, tiers), RangeError)
  }
})
