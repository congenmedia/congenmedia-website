# Pricing calculator

Estimate a batch of one service, such as 12 video edits or 8 thumbnails. Each quote includes the subtotal, discount percentage, amount saved and final price.

Copy [quote.mjs](./quote.mjs) and the [license](./LICENSE) into your project. Import the module in Node.js or a browser module script. The calculator runs locally without network requests, dependencies or a build step.

## Quick start

```js
import { quote } from './quote.mjs'

quote(50, 8)
// { subtotal: 400, discountPercent: 12, savings: 48, total: 352 }

quote(50, 8, [])
// { subtotal: 400, discountPercent: 0, savings: 0, total: 400 }

const tiers = [{ min: 5, percent: 10 }, { min: 20, percent: 25 }]
quote(50, 20, tiers)
// { subtotal: 1000, discountPercent: 25, savings: 250, total: 750 }
```

## How discounts work

The defaults match the unit pricing rules in Congen Media’s [website calculator](../assets/project-order.js). Each line gets one discount based on its quantity. Calculate different services separately.

| Quantity | Discount on all units | Example at $50 each |
| --- | ---: | ---: |
| 1–7 | 0% | 7 for $350 |
| 8–15 | 12% | 8 for $352 |
| 16 and up | 20% | 16 for $640 |

Crossing a threshold can reduce the entire bill. For example, 15 edits at $50 come to $660 after the 12% discount. At 16 edits, the 20% discount brings the total to $640.

## Inputs and rounding

`quote(unitPrice, quantity, tiers = volumeTiers)` uses integer amounts. Choose the smallest currency unit you need. For example, a $17 thumbnail costs 1,700 cents. Calling `quote(1700, 8)` returns a total of 11,968 cents ($119.68). Calling `quote(17, 8)` rounds the same order to $120. The calculator rounds the final total once, with halves rounded up.

- `unitPrice` must be a nonnegative safe integer. `quantity` must be a positive safe integer. Their product must also be a safe integer.
- Each tier has an inclusive minimum quantity (`min`) and a whole percentage (`percent`) from 0 to 100. Supply positive, strictly increasing minimums. The last applicable tier wins.
- An empty array disables discounts. Omit the third argument to use the defaults, also exported as `volumeTiers`.
- A non-array tier list raises `TypeError`. Invalid numbers, invalid tiers or an unsafe subtotal raise `RangeError`.

## Testing and contributing

From this folder, run the test suite with Node.js 20 or later.

```sh
node --test quote.test.mjs
```

Tests cover the website’s five unit prices at every quantity from 1 to 999, custom discounts, rounding and invalid inputs. To report a discrepancy, include the unit price, quantity, tier list, expected result and actual result in a GitHub issue. For a fix, include a test that reproduces the discrepancy.

## License

[MIT](./LICENSE) applies to this folder only. The rest of the repository retains its existing terms.
