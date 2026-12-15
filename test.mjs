import assert from "node:assert/strict";
import {
  sucroseEquivalentGrams,
  solveOneToOneBlend,
  fdaAlluloseLabelImpact,
  checkChinaNhcAlluloseLimit,
} from "./index.js";

assert.equal(sucroseEquivalentGrams(100, "allulose"), 142.8571);
assert.equal(sucroseEquivalentGrams(100, "monk_fruit_v50"), 0.4);

const blend = solveOneToOneBlend(100, "monk_fruit_v50");
assert.ok(Math.abs(blend.carrierGrams + blend.highIntensityGrams - 100) < 0.001);
assert.ok(blend.highIntensityPct > 0.1 && blend.highIntensityPct < 0.2);

const fda = fdaAlluloseLabelImpact(10);
assert.equal(fda.caloriesKcal, 4);
assert.equal(fda.addedToAddedSugarsGrams, 0);

assert.equal(checkChinaNhcAlluloseLimit(20).withinRecommendedLimit, true);
assert.equal(checkChinaNhcAlluloseLimit(25).withinRecommendedLimit, false);

console.log("ALL TESTS PASSED:", { blend, fda });
