# Amer Karim - Yield and Purity

The yield and purity part of the Thanawiya chemistry course as a working page: the theoretical yield of
a reaction, the percentage yield of what was actually collected, the purity of a sample measured by a
titration, and the atom economy of a reaction.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The moles in a solution**: `n = C V` from a concentration in mol/dm3 and a volume in cm3.
- **The theoretical yield**: the moles of the limiting reactant times how many moles of product each
  mole of it makes, times the molar mass of the product, in grams.
- **The percentage yield**: what was collected against what the reaction should have given, and the
  same calculation backwards to say what a given percentage comes to in grams.
- **The purity a titration measures**: the titre gives the moles, the moles give the mass of the pure
  substance, and that mass against the sample gives the percentage. 25 cm3 of a tenth molar solution
  against 0.11 g of sample comes out at 90.91 per cent pure.
- **The purity of a sample**: the mass of pure substance inside it, and the mass a given purity works
  out to.
- **Atom economy**: the share of the reactant mass that ends up in the wanted product.
- **A note when a number cannot be right**: a percentage over 100 says plainly that something is off
  with the measurement or the sample, rather than showing the figure bare.
- Refusals: a concentration, volume, molar mass or theoretical mass of zero or less, a negative mass or
  percentage, and text that is not a number.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/yield-and-purity.test.mjs` - the suite.

## License

MIT, Amer Karim.