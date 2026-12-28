"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { estimateDryingTime } = require("../src/index");

test("Class 2 drywall with pro LGR dries in reasonable window", () => {
  const r = estimateDryingTime({
    areaSqFt: 350,
    lossClass: 2,
    waterCategory: 1,
    material: "drywall",
    relativeHumidityPct: 55,
    temperatureF: 74,
    setup: "pro_lgr"
  });
  assert.ok(r.estimatedDays.min >= 2 && r.estimatedDays.max <= 5);
  assert.ok(r.dailySchedule.length >= 2);
});

test("Concrete slab with DIY fans takes longer than drywall with pro LGR", () => {
  const fast = estimateDryingTime({ areaSqFt: 400, lossClass: 2, material: "drywall", setup: "pro_lgr" });
  const slow = estimateDryingTime({ areaSqFt: 400, lossClass: 2, material: "concrete_slab", setup: "diy_fans" });
  assert.ok(slow.estimatedDays.mid > fast.estimatedDays.mid * 2);
});

test("Category 3 triggers contamination recommendation", () => {
  const r = estimateDryingTime({ areaSqFt: 250, lossClass: 2, waterCategory: 3, material: "drywall" });
  assert.equal(r.moldWindowRisk, "elevated");
  assert.ok(r.recommendations.some(x => x.includes("Category 3")));
});

test("Invalid inputs throw RangeError", () => {
  assert.throws(() => estimateDryingTime({ areaSqFt: -10 }), RangeError);
  assert.throws(() => estimateDryingTime({ areaSqFt: 100, lossClass: 9 }), RangeError);
});
