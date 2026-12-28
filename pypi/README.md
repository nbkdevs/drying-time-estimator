# drying-time-estimator

Python library and CLI to estimate structural drying days, daily moisture-reduction targets, and EPA 24–48 hour mold-window alerts after a home water loss.

For monitored drying guidance, visit [water damage restoration Coppell](https://waterdamagecoppelltx.com/).

- **Source:** [nbkdevs/drying-time-estimator](https://github.com/nbkdevs/drying-time-estimator)
- **Related:** [Structural Drying Equipment Calculator](https://github.com/nbkdevs/structural-drying-calculator)

> **Disclaimer:** Planning estimates only, based on IICRC S500-style drying principles and EPA 24–48 hour guidance. Not a substitute for an on-site professional inspection.

## Install

```bash
pip install drying-time-estimator
```

## Usage

```python
from drying_time_estimator import estimate_drying_time

result = estimate_drying_time(
    area_sqft=350,
    loss_class=2,
    water_category=1,
    material="drywall",
    relative_humidity_pct=62,
    temperature_f=74,
    setup="pro_lgr",
)
print(result["estimated_days"])
```
