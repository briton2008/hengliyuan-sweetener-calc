export interface SweetenerSpec {
  relativeSweetness: number;
  range?: [number, number];
  kcalPerGramUS: number;
  kcalPerGramEU?: number | null;
}

export declare const SWEETENER_CONSTANTS: Readonly<Record<string, SweetenerSpec>>;
export declare function sucroseEquivalentGrams(sucroseGrams: number, sweetenerKey: string): number;
export declare function solveOneToOneBlend(totalBlendGrams?: number, highIntensityKey?: string): {
  totalBlendGrams: number;
  carrierKey: string;
  highIntensityKey: string;
  carrierGrams: number;
  highIntensityGrams: number;
  carrierPct: number;
  highIntensityPct: number;
};
export declare function fdaAlluloseLabelImpact(alluloseGramsPerServing: number): {
  alluloseGrams: number;
  caloriesKcal: number;
  addedToTotalCarbGrams: number;
  addedToTotalSugarsGrams: number;
  addedToAddedSugarsGrams: number;
};
export declare function checkChinaNhcAlluloseLimit(dailyAlluloseGrams: number): {
  dailyAlluloseGrams: number;
  limitGramsPerDay: number;
  withinRecommendedLimit: boolean;
};
