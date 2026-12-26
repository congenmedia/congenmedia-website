// SPDX-License-Identifier: MIT
/**
 * Quote one service in whole units of the caller's currency (e.g. cents).
 * Each threshold discounts the entire line. Pass [] for flat unit pricing.
 */
export const volumeTiers = Object.freeze([
  Object.freeze({ min: 8, percent: 12 }),
  Object.freeze({ min: 16, percent: 20 }),
])

function integer(value, min, max, field) {
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    throw new RangeError(`${field} must be an integer between ${min} and ${max}`)
  }
}

export function quote(unitPrice, quantity, tiers = volumeTiers) {
  integer(unitPrice, 0, Number.MAX_SAFE_INTEGER, 'unitPrice')
  integer(quantity, 1, Number.MAX_SAFE_INTEGER, 'quantity')
  if (!Array.isArray(tiers)) throw new TypeError('tiers must be an array')

  let previous = 0
  let discountPercent = 0
  for (const tier of tiers) {
    const { min, percent } = tier ?? {}
    integer(min, 1, Number.MAX_SAFE_INTEGER, 'min')
    integer(percent, 0, 100, 'percent')
    if (min <= previous) throw new RangeError('Thresholds must be strictly increasing')
    if (quantity >= min) discountPercent = percent
    previous = min
  }

  const subtotal = unitPrice * quantity
  if (!Number.isSafeInteger(subtotal)) throw new RangeError('Subtotal exceeds the safe integer range')
  // Apply the discount once, rounding half units up without floating-point drift.
  const total = Number((BigInt(subtotal) * BigInt(100 - discountPercent) + 50n) / 100n)
  return { subtotal, discountPercent, savings: subtotal - total, total }
}
