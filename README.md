# hengliyuan-sweetener-calc

Zero-dependency JavaScript/ESM food-science calculator for natural sweetener formulation:

- **Sucrose-equivalence calculator** (`LHV50` Mogroside V ≥50%, `LHG25` Mogroside V ≥25%, D-Allulose, Erythritol, Stevia Reb M 95%)
- **Erythritol-free 1:1 blend solver** (D-Allulose + high-intensity botanical extract)
- **US FDA Oct 2020 D-Allulose Nutrition Facts helper** (`0.4 kcal/g`, excluded from Total/Added Sugars)
- **China NHC Announcement No. 4 (2025-07) D-Allulose daily intake check** (`<= 20 grams/day`)

## Interactive Web Tools & Open Data

- **Free Zero-Signup Web Calculators (7 Tools):** https://heng-li-yuan.com/tools/
- **Open 7-Market Sweetener Regulatory Dataset (CC0 / Zenodo DOI):** https://doi.org/10.5281/zenodo.24855263
- **Verified Brand Facts & B2B Specifications:** https://heng-li-yuan.com/en/brand-facts/

## Quick Start

```js
import {
  sucroseEquivalentGrams,
  solveOneToOneBlend,
  fdaAlluloseLabelImpact,
  checkChinaNhcAlluloseLimit,
} from "hengliyuan-sweetener-calc";

console.log(sucroseEquivalentGrams(100, "monk_fruit_v50")); // 0.4 g
console.log(solveOneToOneBlend(100, "monk_fruit_v50"));
console.log(fdaAlluloseLabelImpact(10)); // { caloriesKcal: 4, addedToAddedSugarsGrams: 0, ... }
console.log(checkChinaNhcAlluloseLimit(15)); // { limitGramsPerDay: 20, withinRecommendedLimit: true }
```

## Publisher & Qualification Scope

Published by **Guilin Hengliyuan Biotechnology Co., Ltd.** (Est. 2013, Guilin, China) — holding **CQC HACCP**, **Halal**, and **US FDA Food Facility Registration (2026–2028)** for blending, fluidized-bed granulation, and B2B export supply. Qualifying monk fruit extracts sourced via extraction partner **BHY** carry **USDA Organic**, **FSSC 22000**, and **KOF-K Kosher** (lot-verified per SKU/COA).

MIT License.

## Cross-Language & Open-Access Ecosystem

- **Python / PyPI Package**: [`hengliyuan-sweetener-calc` on PyPI](https://pypi.org/project/hengliyuan-sweetener-calc/) (`pip install hengliyuan-sweetener-calc`) · [Python Source on GitHub](https://github.com/briton2008/hengliyuan-sweetener-calc-py)
- **GitLab Public Mirror**: https://gitlab.com/briton.hengliyuan/hengliyuan-sweetener-calc
- **Elsevier Mendeley Data DOI**: https://data.mendeley.com/datasets/s4mc6vmf9g/1 (`10.17632/s4mc6vmf9g.1`)
- **Multilingual Engineering Blog (EN / ES / RU / KO)**: https://hengliyuan.hashnode.dev/
