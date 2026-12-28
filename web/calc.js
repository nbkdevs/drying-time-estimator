"use strict";

const CLASS_BASE_DAYS = {
  1: [1.5, 2.5],
  2: [2.5, 4.0],
  3: [4.0, 6.0],
  4: [5.5, 8.5]
};

const MATERIAL_FACTORS = {
  tile_vinyl: 0.8,
  carpet_no_pad: 0.95,
  drywall: 1.0,
  carpet_with_pad: 1.25,
  hardwood: 1.35,
  concrete_slab: 1.5,
  plaster: 1.55
};

const SETUP_FACTORS = {
  pro_lgr: 1.0,
  home_dehumidifier: 1.4,
  diy_fans: 1.75
};

/**
 * Estimate structural drying time and daily targets.
 * Basis: IICRC S500-style loss classes and EPA 24-48h mold prevention window.
 * @param {object} input
 */
function estimateDryingTime(input) {
  const {
    areaSqFt,
    lossClass = 2,
    waterCategory = 1,
    material = "drywall",
    relativeHumidityPct = 55,
    temperatureF = 72,
    setup = "pro_lgr"
  } = input || {};

  if (typeof areaSqFt !== "number" || !Number.isFinite(areaSqFt) || areaSqFt <= 0) {
    throw new RangeError("areaSqFt must be a positive number");
  }
  if (!CLASS_BASE_DAYS[lossClass]) {
    throw new RangeError("lossClass must be 1, 2, 3, or 4");
  }
  if (![1, 2, 3].includes(waterCategory)) {
    throw new RangeError("waterCategory must be 1, 2, or 3");
  }
  if (!(material in MATERIAL_FACTORS)) {
    throw new RangeError(`Unsupported material: ${material}`);
  }
  if (!(setup in SETUP_FACTORS)) {
    throw new RangeError(`Unsupported setup: ${setup}`);
  }
  if (relativeHumidityPct < 10 || relativeHumidityPct > 100) {
    throw new RangeError("relativeHumidityPct must be between 10 and 100");
  }
  if (temperatureF < 35 || temperatureF > 110) {
    throw new RangeError("temperatureF must be between 35 and 110");
  }

  const [baseMin, baseMax] = CLASS_BASE_DAYS[lossClass];
  const matFactor = MATERIAL_FACTORS[material];
  const setupFactor = SETUP_FACTORS[setup];

  // Area scaling for larger losses (>500 sq ft adds slight coordination/load factor)
  const areaFactor = areaSqFt <= 300 ? 0.95 : areaSqFt <= 800 ? 1.0 : Math.min(1.3, 1 + (areaSqFt - 800) / 4000);

  // Humidity factor: 50% RH is neutral; higher RH slows evaporation
  const rhFactor = relativeHumidityPct <= 50
    ? 0.95
    : 1 + ((relativeHumidityPct - 50) / 50) * 0.45;

  // Temperature factor: 70-80F optimal; cooler air holds less moisture
  const tempFactor = temperatureF < 65
    ? 1 + ((65 - temperatureF) / 30) * 0.35
    : temperatureF > 85
      ? 1.05
      : 1.0;

  const mult = matFactor * setupFactor * areaFactor * rhFactor * tempFactor;
  const minDays = Math.max(1, Math.round(baseMin * mult * 10) / 10);
  const maxDays = Math.max(minDays + 0.5, Math.round(baseMax * mult * 10) / 10);
  const midDays = Math.round(((minDays + maxDays) / 2) * 10) / 10;

  const moldRisk =
    waterCategory >= 2 || maxDays > 2.5 || relativeHumidityPct >= 60
      ? "elevated"
      : "moderate";

  const totalWholeDays = Math.ceil(midDays);
  const schedule = [];
  for (let day = 1; day <= totalWholeDays; day++) {
    const pctComplete = Math.min(100, Math.round((day / totalWholeDays) * 100));
    const targetRh = Math.max(40, Math.round(relativeHumidityPct - ((relativeHumidityPct - 45) * day) / totalWholeDays));
    schedule.push({
      day,
      expectedProgressPct: pctComplete,
      targetIndoorRhPct: targetRh,
      checkpoint:
        day === 1
          ? "Complete standing-water extraction, remove saturated pad/debris, log baseline meter readings."
          : day === totalWholeDays
            ? "Verify readings against unaffected dry-standard wall/floor before removing equipment."
            : "Log daily moisture readings and reposition air movers toward dampest corners."
    });
  }

  const recommendations = [];
  if (waterCategory === 3) {
    recommendations.push("Category 3 (contaminated) water requires containment, PPE, and disposal of soaked porous materials before drying.");
  }
  if (material === "carpet_with_pad") {
    recommendations.push("Removing soaked carpet pad typically shortens drying by 1 to 2 days and reduces odor risk.");
  }
  if (material === "concrete_slab") {
    recommendations.push("Concrete slabs hold bound moisture; verify slab moisture before reinstalling wood or vinyl flooring.");
  }
  if (setup === "diy_fans") {
    recommendations.push("Air movement without dehumidification can raise indoor humidity; pair fans with a dehumidifier.");
  }
  if (moldRisk === "elevated") {
    recommendations.push("EPA guidance notes mold can start within 24 to 48 hours on damp porous surfaces; prioritize rapid moisture reduction.");
  }

  return {
    estimatedDays: { min: minDays, mid: midDays, max: maxDays },
    moldWindowRisk: moldRisk,
    dailySchedule: schedule,
    recommendations,
    disclaimer: "Estimate only based on IICRC S500-style drying principles and EPA 24-48 hour guidance. Not a substitute for an on-site moisture-meter inspection."
  };
}

if (typeof module !== "undefined") module.exports = {
  estimateDryingTime,
  CLASS_BASE_DAYS,
  MATERIAL_FACTORS,
  SETUP_FACTORS
};

// Browser: expose the same API used by the npm package.
if (typeof module === "undefined") { globalThis.ToolA = { estimateDryingTime, CLASS_BASE_DAYS, MATERIAL_FACTORS, SETUP_FACTORS }; }
