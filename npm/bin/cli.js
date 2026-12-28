#!/usr/bin/env node
"use strict";
const { estimateDryingTime } = require("../src/index");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--") && i + 1 < argv.length) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (process.argv.includes("--help") || !args.area) {
  console.log("Usage: drying-time-estimator --area <sqft> [--class 1-4] [--category 1-3] [--material drywall|hardwood|concrete_slab|carpet_with_pad|carpet_no_pad|tile_vinyl|plaster] [--rh 55] [--temp 72] [--setup pro_lgr|home_dehumidifier|diy_fans]");
  process.exit(args.area ? 0 : 1);
}

const res = estimateDryingTime({
  areaSqFt: Number(args.area),
  lossClass: Number(args.class || 2),
  waterCategory: Number(args.category || 1),
  material: args.material || "drywall",
  relativeHumidityPct: Number(args.rh || 55),
  temperatureF: Number(args.temp || 72),
  setup: args.setup || "pro_lgr"
});

console.log(JSON.stringify(res, null, 2));
