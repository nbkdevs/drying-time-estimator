# drying-time-estimator

Estimate structural drying duration (days), daily moisture checkpoints, and mold-window alerts after a home water loss.

For monitored structural drying, see [water damage restoration Coppell](https://waterdamagecoppelltx.com/).

- **Source:** [nbkdevs/drying-time-estimator](https://github.com/nbkdevs/drying-time-estimator)
- **Related:** [Structural Drying Equipment Calculator](https://github.com/nbkdevs/structural-drying-calculator)

> **Disclaimer:** Planning estimates only, based on IICRC S500-style drying principles and the EPA 24–48 hour mold window. Not a substitute for an on-site professional inspection.

## Install

```bash
npm install drying-time-estimator
```

## Usage

```js
const { estimateDryingTime } = require("drying-time-estimator");

const result = estimateDryingTime({
  areaSqFt: 350,
  lossClass: 2,
  waterCategory: 1,
  material: "drywall",
  relativeHumidityPct: 62,
  temperatureF: 74,
  setup: "pro_lgr"
});

console.log(result);
```

## CLI

```bash
npx drying-time-estimator --area 350 --class 2 --material drywall --rh 62 --temp 74 --setup pro_lgr
```
