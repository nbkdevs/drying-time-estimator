import argparse
import json
from .estimator import estimate_drying_time


def main() -> None:
    parser = argparse.ArgumentParser(description="Estimate structural drying time after water damage.")
    parser.add_argument("--area", type=float, required=True, help="Affected area in sq ft")
    parser.add_argument("--loss-class", type=int, default=2, choices=[1, 2, 3, 4])
    parser.add_argument("--category", type=int, default=1, choices=[1, 2, 3])
    parser.add_argument("--material", default="drywall")
    parser.add_argument("--rh", type=float, default=55.0, help="Indoor relative humidity (%)")
    parser.add_argument("--temp", type=float, default=72.0, help="Indoor temperature (F)")
    parser.add_argument("--setup", default="pro_lgr", choices=["pro_lgr", "home_dehumidifier", "diy_fans"])
    args = parser.parse_args()

    res = estimate_drying_time(
        area_sqft=args.area,
        loss_class=args.loss_class,
        water_category=args.category,
        material=args.material,
        relative_humidity_pct=args.rh,
        temperature_f=args.temp,
        setup=args.setup,
    )
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
