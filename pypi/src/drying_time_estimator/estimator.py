"""Structural drying-time estimator based on IICRC S500-style loss classes and EPA 24-48h guidance."""

from __future__ import annotations
import math
from typing import Any, Dict, List

CLASS_BASE_DAYS = {
    1: (1.5, 2.5),
    2: (2.5, 4.0),
    3: (4.0, 6.0),
    4: (5.5, 8.5),
}

MATERIAL_FACTORS = {
    "tile_vinyl": 0.80,
    "carpet_no_pad": 0.95,
    "drywall": 1.00,
    "carpet_with_pad": 1.25,
    "hardwood": 1.35,
    "concrete_slab": 1.50,
    "plaster": 1.55,
}

SETUP_FACTORS = {
    "pro_lgr": 1.00,
    "home_dehumidifier": 1.40,
    "diy_fans": 1.75,
}


def estimate_drying_time(
    area_sqft: float,
    loss_class: int = 2,
    water_category: int = 1,
    material: str = "drywall",
    relative_humidity_pct: float = 55.0,
    temperature_f: float = 72.0,
    setup: str = "pro_lgr",
) -> Dict[str, Any]:
    """Return estimated drying days, daily checkpoints, mold risk, and recommendations."""
    if area_sqft <= 0:
        raise ValueError("area_sqft must be positive")
    if loss_class not in CLASS_BASE_DAYS:
        raise ValueError("loss_class must be 1, 2, 3, or 4")
    if water_category not in (1, 2, 3):
        raise ValueError("water_category must be 1, 2, or 3")
    if material not in MATERIAL_FACTORS:
        raise ValueError(f"Unsupported material: {material}")
    if setup not in SETUP_FACTORS:
        raise ValueError(f"Unsupported setup: {setup}")
    if not (10 <= relative_humidity_pct <= 100):
        raise ValueError("relative_humidity_pct must be between 10 and 100")
    if not (35 <= temperature_f <= 110):
        raise ValueError("temperature_f must be between 35 and 110")

    base_min, base_max = CLASS_BASE_DAYS[loss_class]
    mat_factor = MATERIAL_FACTORS[material]
    setup_factor = SETUP_FACTORS[setup]
    area_factor = 0.95 if area_sqft <= 300 else (1.0 if area_sqft <= 800 else min(1.3, 1.0 + (area_sqft - 800) / 4000.0))
    rh_factor = 0.95 if relative_humidity_pct <= 50 else 1.0 + ((relative_humidity_pct - 50.0) / 50.0) * 0.45
    temp_factor = (
        1.0 + ((65.0 - temperature_f) / 30.0) * 0.35
        if temperature_f < 65
        else (1.05 if temperature_f > 85 else 1.0)
    )

    mult = mat_factor * setup_factor * area_factor * rh_factor * temp_factor
    min_days = max(1.0, round(base_min * mult, 1))
    max_days = max(min_days + 0.5, round(base_max * mult, 1))
    mid_days = round((min_days + max_days) / 2.0, 1)

    mold_risk = "elevated" if (water_category >= 2 or max_days > 2.5 or relative_humidity_pct >= 60) else "moderate"

    total_days = math.ceil(mid_days)
    schedule: List[Dict[str, Any]] = []
    for day in range(1, total_days + 1):
        pct = min(100, round((day / total_days) * 100))
        target_rh = max(40, round(relative_humidity_pct - ((relative_humidity_pct - 45.0) * day) / total_days))
        if day == 1:
            note = "Complete standing-water extraction, remove soaked pad/debris, log baseline meter readings."
        elif day == total_days:
            note = "Verify readings against unaffected dry-standard material before pulling equipment."
        else:
            note = "Log daily moisture readings and reposition air movers toward remaining wet zones."
        schedule.append({
            "day": day,
            "expected_progress_pct": pct,
            "target_indoor_rh_pct": target_rh,
            "checkpoint": note,
        })

    recs: List[str] = []
    if water_category == 3:
        recs.append("Category 3 (contaminated) water requires containment, PPE, and disposal of soaked porous materials.")
    if material == "carpet_with_pad":
        recs.append("Pulling soaked carpet pad typically cuts drying time by 1 to 2 days.")
    if material == "concrete_slab":
        recs.append("Concrete slabs hold bound moisture; verify slab dryness before reinstalling wood or vinyl.")
    if setup == "diy_fans":
        recs.append("Fans alone can raise indoor humidity; pair air movement with dehumidification.")
    if mold_risk == "elevated":
        recs.append("EPA guidance notes mold can begin within 24 to 48 hours on damp porous surfaces.")

    return {
        "estimated_days": {"min": min_days, "mid": mid_days, "max": max_days},
        "mold_window_risk": mold_risk,
        "daily_schedule": schedule,
        "recommendations": recs,
        "disclaimer": "Estimate only based on IICRC S500-style drying principles and EPA 24-48 hour guidance. Not a substitute for a professional moisture-meter inspection.",
    }
