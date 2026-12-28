# Water Damage Drying-Time Estimator

Estimate structural drying duration, daily moisture-reduction targets, and mold-window alerts after a home water loss. Designed for homeowners and restoration planners dealing with North Texas slab foundations, drywall, carpet, and framing.

For local emergency drying and daily moisture monitoring, visit [water damage restoration Coppell](https://waterdamagecoppelltx.com/).

> **Disclaimer:** Outputs are general planning estimates based on IICRC S500-style drying principles and the EPA 24–48 hour mold prevention window. They are not a substitute for an on-site moisture-meter inspection or a professional restoration assessment, and make no health or insurance coverage guarantees.

## Try it in your browser

Open `web/index.html` in any browser. No install and no sign-up; everything runs locally. Enter the affected area, loss class, water category, material, indoor humidity and temperature, and drying setup to see estimated drying days, a day-by-day plan and mold-window alert. It uses the same calculation logic as the npm and PyPI packages (`web/calc.js`).

## What It Calculates

- **Estimated drying window (min–max days)** from affected area (sq ft), IICRC loss class (1–4), primary wet material, indoor relative humidity (%), ambient temperature (°F), and drying setup (`diy_fans`, `home_dehumidifier`, `pro_lgr`).
- **Daily target schedule** showing expected progress checkpoints until materials approach dry standard.
- **Mold-window alert** based on the EPA 24–48 hour guidance when humidity exceeds 60% or drying extends past 48 hours.
- **Actionable next steps** tailored to material porosity (e.g., drywall flood cuts, carpet pad removal, slab edge drying).

## Packages & Mirrors

- **npm:** `drying-time-estimator` (`https://www.npmjs.com/package/drying-time-estimator`)
- **PyPI:** `drying-time-estimator` (`https://pypi.org/project/drying-time-estimator/`)
- **GitLab Mirror:** `https://gitlab.com/nbkdevs/drying-time-estimator`
- **Product Hunt & Peerlist:** Listed under Water Damage Drying-Time Estimator

## Related Tools for Coppell Homeowners

- [Slab Leak Detector](https://github.com/nbkdevs/slab-leak-detector) — Meter isolation test & symptom scorer
- [Structural Drying Equipment Calculator](https://github.com/nbkdevs/structural-drying-calculator) — Air movers & dehumidifier sizing
- [Water Damage Repair Cost Calculator](https://github.com/nbkdevs/water-damage-repair-cost) — Material quantities & cost ranges
- [Burst Pipe Response Assistant](https://github.com/nbkdevs/burst-pipe-assistant) — Emergency shutoff & triage guide

## Quick Start

### Node.js (npm)
```bash
npm install drying-time-estimator
npx drying-time-estimator --area 350 --class 2 --material drywall --rh 62 --temp 74 --setup pro_lgr
```

### Python (PyPI)
```bash
pip install drying-time-estimator
drying-time-estimator --area 350 --loss-class 2 --material drywall --rh 62 --temp 74 --setup pro_lgr
```

## Formula Basis

- **Base drying days by IICRC-style Loss Class:** Class 1 (1.5–2.5 days), Class 2 (2.5–4.0 days), Class 3 (4.0–6.0 days), Class 4 bound water (5.5–8.5 days).
- **Material multiplier:** Tile/vinyl (0.8x), carpet with pad removed (0.95x), drywall/framing (1.0x), hardwood flooring (1.35x), dense concrete slab / plaster (1.5x).
- **Psychrometric & equipment adjustment:** Elevated indoor RH (>55%) lengthens drying; low temperature (<65°F) slows evaporation; commercial LGR dehumidifiers + air movers run at 1.0x baseline whereas DIY fans alone run ~1.75x slower.

## License

MIT
