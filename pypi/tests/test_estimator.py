import pytest
from drying_time_estimator import estimate_drying_time


def test_class2_drywall_pro():
    res = estimate_drying_time(area_sqft=350, loss_class=2, material="drywall", relative_humidity_pct=55, temperature_f=74)
    assert 2.0 <= res["estimated_days"]["min"] <= 5.0
    assert len(res["daily_schedule"]) >= 2


def test_slab_diy_takes_longer():
    fast = estimate_drying_time(area_sqft=400, loss_class=2, material="drywall", setup="pro_lgr")
    slow = estimate_drying_time(area_sqft=400, loss_class=2, material="concrete_slab", setup="diy_fans")
    assert slow["estimated_days"]["mid"] > fast["estimated_days"]["mid"] * 2


def test_invalid_inputs():
    with pytest.raises(ValueError):
        estimate_drying_time(area_sqft=0)
    with pytest.raises(ValueError):
        estimate_drying_time(area_sqft=100, loss_class=5)
