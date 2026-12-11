import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const Y = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the moles in a volume of solution", () => {
  close(Y.molesFromConcentrationVolume(0.1, 25), 0.0025, 1e-12, "25 cm3 of a tenth molar solution");
  close(Y.molesFromConcentrationVolume(1, 1000), 1, 1e-12, "a litre of a one molar solution");
  close(Y.molesFromConcentrationVolume(0.05, 250), 0.0125, 1e-12, "250 cm3 at 0.05");
  assert.throws(() => Y.molesFromConcentrationVolume(0, 25), /أكبر من صفر/);
  assert.throws(() => Y.molesFromConcentrationVolume(0.1, 0), /أكبر من صفر/);
});

test("the theoretical yield", () => {
  close(Y.theoreticalYield(0.0025, 1, 40), 0.1, 1e-12, "a quarter of a hundredth of a mole of sodium hydroxide");
  close(Y.theoreticalYield(0.5, 2, 18), 18, 1e-12, "half a mole making two waters each");
  close(Y.theoreticalYield(1, 1, 100), 100, 1e-12, "one mole to one mole");
  assert.throws(() => Y.theoreticalYield(0, 1, 40), /أكبر من صفر/);
});

test("the percentage yield both ways", () => {
  close(Y.percentageYield(15, 18), 83.333333333, 1e-9, "fifteen out of eighteen");
  close(Y.percentageYield(18, 18), 100, 1e-12, "everything collected");
  close(Y.actualFromYield(18, 83.333333333), 15, 1e-6, "and back again");
  assert.throws(() => Y.percentageYield(15, 0), /أكبر من صفر/);
  assert.throws(() => Y.percentageYield(-1, 18), /سالبة/);
});

test("the purity of a sample", () => {
  close(Y.percentagePurity(9.8, 10), 98, 1e-12, "9.8 g of pure substance in a 10 g sample");
  close(Y.massFromPurity(10, 98), 9.8, 1e-12, "and back again");
  close(Y.percentagePurity(0, 10), 0, 1e-12, "nothing pure at all");
  assert.throws(() => Y.percentagePurity(9.8, 0), /أكبر من صفر/);
});

test("the purity a titration measures", () => {
  const r = Y.purityFromTitration(0.1, 25, 40, 0.11);
  close(r.moles, 0.0025, 1e-12, "the titre");
  close(r.pureMass, 0.1, 1e-12, "the mass that is actually there");
  close(r.purityPercent, 90.909090909, 1e-9, "against a 0.11 g sample");
  assert.throws(() => Y.purityFromTitration(0.1, 25, 40, 0), /أكبر من صفر/);
});

test("atom economy, and the note when a percentage cannot be right", () => {
  close(Y.atomEconomy(44, 100), 44, 1e-12, "44 out of 100");
  close(Y.atomEconomy(88, 88), 100, 1e-12, "nothing wasted");
  assert.throws(() => Y.atomEconomy(0, 100), /أكبر من صفر/);
  assert.match(Y.note(120), /أكبر من 100/);
  assert.match(Y.note(100), /كاملة/);
  assert.equal(Y.note(85), "", "an ordinary number says nothing extra");
});