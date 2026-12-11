// Amer Karim Yield and Purity - theoretical yield, percentage yield, purity from a titration and atom economy (no DOM)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function notNegative(v, name) {
    var n = real(v, name);
    if (n < 0) throw new Error('القيمة ' + name + ' مينفعش تكون سالبة');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }

  // The moles in a volume of solution: n = C V, with the volume in cm3 and the concentration in mol/dm3.
  function molesFromConcentrationVolume(concentration, volumeCm3) {
    return positive(concentration, 'التركيز') * positive(volumeCm3, 'الحجم') / 1000;
  }

  // The mass a reaction should give: the moles of the limiting reactant, times how many moles of product
  // each mole of it makes, times the molar mass of the product. Grams.
  function theoreticalYield(molesLimiting, ratio, molarMass) {
    return positive(molesLimiting, 'مولات المادة المحددة') * positive(ratio, 'نسبة المولات') * positive(molarMass, 'الكتلة المولية');
  }

  // How much of the theoretical mass was actually collected.
  function percentageYield(actualMass, theoreticalMass) {
    return tidy(notNegative(actualMass, 'الكتلة الفعلية') / positive(theoreticalMass, 'الكتلة النظرية') * 100);
  }

  // The mass a given percentage yield comes to.
  function actualFromYield(theoreticalMass, percent) {
    return tidy(positive(theoreticalMass, 'الكتلة النظرية') * notNegative(percent, 'النسبة') / 100);
  }

  // How much of a sample is the pure substance.
  function percentagePurity(pureMass, sampleMass) {
    return tidy(notNegative(pureMass, 'كتلة المادة النقية') / positive(sampleMass, 'كتلة العينة') * 100);
  }

  // The mass of pure substance inside a sample of a given purity.
  function massFromPurity(sampleMass, percent) {
    return tidy(positive(sampleMass, 'كتلة العينة') * notNegative(percent, 'النسبة') / 100);
  }

  // A titration that measures purity: the titre gives the moles, the moles give the mass, and the mass
  // against the sample gives the percentage.
  function purityFromTitration(concentration, volumeCm3, molarMass, sampleMass) {
    var moles = molesFromConcentrationVolume(concentration, volumeCm3);
    var pureMass = moles * positive(molarMass, 'الكتلة المولية');
    var purity = percentagePurity(pureMass, sampleMass);
    return { moles: tidy(moles), pureMass: tidy(pureMass), purityPercent: purity };
  }

  // The share of the reactant mass that ends up in the wanted product.
  function atomEconomy(productMolarMass, totalReactantMolarMass) {
    return tidy(positive(productMolarMass, 'الكتلة المولية للناتج') / positive(totalReactantMolarMass, 'كتلة المتفاعلات') * 100);
  }

  // A plain note when a number cannot be right, so the page can say so instead of showing it bare.
  function note(percent) {
    var p = real(percent, 'النسبة');
    if (p > 100) return 'أكبر من 100%، ده معناه إن فيه خطأ في القياس أو إن العينة مش نقية زي ما المفروض';
    if (p === 100) return 'كاملة، مفيش أي فقد';
    return '';
  }

  var api = {
    molesFromConcentrationVolume: molesFromConcentrationVolume,
    theoreticalYield: theoreticalYield,
    percentageYield: percentageYield,
    actualFromYield: actualFromYield,
    percentagePurity: percentagePurity,
    massFromPurity: massFromPurity,
    purityFromTitration: purityFromTitration,
    atomEconomy: atomEconomy,
    note: note
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.YieldAndPurity = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);