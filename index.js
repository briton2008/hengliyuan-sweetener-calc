/**
 * hengliyuan-sweetener-calc
 * Open-source food-science helper for natural sweetener formulation.
 * Interactive web suite: https://heng-li-yuan.com/tools/
 * Open 7-market regulatory dataset (CC0): https://doi.org/10.5281/zenodo.24855263
 */

export const SWEETENER_CONSTANTS = Object.freeze({
  sucrose: { relativeSweetness: 1.0, kcalPerGramUS: 4.0, kcalPerGramEU: 4.0 },
  allulose: { relativeSweetness: 0.7, kcalPerGramUS: 0.4, kcalPerGramEU: null },
  erythritol: { relativeSweetness: 0.7, kcalPerGramUS: 0.0, kcalPerGramEU: 0.2 },
  monk_fruit_v25: { relativeSweetness: 135, range: [120, 150], kcalPerGramUS: 0.0 },
  monk_fruit_v50: { relativeSweetness: 250, range: [240, 260], kcalPerGramUS: 0.0 },
  stevia_reb_m_95: { relativeSweetness: 275, range: [250, 300], kcalPerGramUS: 0.0 },
});

/**
 * Calculate the grams of a single sweetener needed to match `sucroseGrams` in sweetness.
 */
export function sucroseEquivalentGrams(sucroseGrams, sweetenerKey) {
  if (typeof sucroseGrams !== "number" || sucroseGrams < 0) {
    throw new RangeError("sucroseGrams must be a non-negative number");
  }
  const spec = SWEETENER_CONSTANTS[sweetenerKey];
  if (!spec) {
    throw new Error(`Unknown sweetenerKey: ${sweetenerKey}`);
  }
  return Number((sucroseGrams / spec.relativeSweetness).toFixed(4));
}

/**
 * Solve an erythritol-free 1:1 (by weight) blend of D-Allulose + high-intensity extract
 * (default: monk_fruit_v50) that matches 1.0x sucrose sweetness per gram.
 */
export function solveOneToOneBlend(totalBlendGrams = 100, highIntensityKey = "monk_fruit_v50") {
  if (typeof totalBlendGrams !== "number" || totalBlendGrams <= 0) {
    throw new RangeError("totalBlendGrams must be > 0");
  }
  const carrier = SWEETENER_CONSTANTS.allulose.relativeSweetness;
  const hi = SWEETENER_CONSTANTS[highIntensityKey]?.relativeSweetness;
  if (!hi || hi <= 1) {
    throw new Error(`Invalid highIntensityKey: ${highIntensityKey}`);
  }
  // carrier*(1 - f) + hi*f = 1.0 => f = (1 - carrier) / (hi - carrier)
  const hiFraction = (1.0 - carrier) / (hi - carrier);
  const carrierFraction = 1.0 - hiFraction;
  return {
    totalBlendGrams,
    carrierKey: "allulose",
    highIntensityKey,
    carrierGrams: Number((totalBlendGrams * carrierFraction).toFixed(4)),
    highIntensityGrams: Number((totalBlendGrams * hiFraction).toFixed(4)),
    carrierPct: Number((carrierFraction * 100).toFixed(3)),
    highIntensityPct: Number((hiFraction * 100).toFixed(3)),
  };
}

/**
 * US FDA Oct 2020 Guidance helper for D-Allulose on Nutrition Facts labels:
 * - Caloric value: 0.4 kcal/g
 * - Counted in Total Carbohydrate, excluded from Total Sugars & Added Sugars.
 */
export function fdaAlluloseLabelImpact(alluloseGramsPerServing) {
  if (typeof alluloseGramsPerServing !== "number" || alluloseGramsPerServing < 0) {
    throw new RangeError("alluloseGramsPerServing must be >= 0");
  }
  return {
    alluloseGrams: alluloseGramsPerServing,
    caloriesKcal: Number((alluloseGramsPerServing * 0.4).toFixed(2)),
    addedToTotalCarbGrams: alluloseGramsPerServing,
    addedToTotalSugarsGrams: 0,
    addedToAddedSugarsGrams: 0,
  };
}

/**
 * China NHC Announcement No. 4 (2025-07) D-Allulose daily intake check (<= 20 grams/day).
 */
export function checkChinaNhcAlluloseLimit(dailyAlluloseGrams) {
  if (typeof dailyAlluloseGrams !== "number" || dailyAlluloseGrams < 0) {
    throw new RangeError("dailyAlluloseGrams must be >= 0");
  }
  return {
    dailyAlluloseGrams,
    limitGramsPerDay: 20,
    withinRecommendedLimit: dailyAlluloseGrams <= 20,
  };
}
