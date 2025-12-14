import random
from datetime import datetime
from dateutil.relativedelta import relativedelta

def generate_months(n=24):
    start = datetime(2025, 1, 1)
    return [(start + relativedelta(months=i)).strftime("%Y-%m") for i in range(n)]

MONTHS = generate_months()

def pad_to_24(values, base):
    while len(values) < 24:
        values.append(base + random.randint(-10, 10))
    return values

def create_product(actual_inventory, r_base, po_base, sp_base, target):
    return {
        "actual_inventory": actual_inventory,
        "receipts": pad_to_24([], r_base),
        "open_pos": pad_to_24([], po_base),
        "sales_plan": pad_to_24([], sp_base),
        "target_coverage": target,
        "buffer": 0.5
    }

DATA = {
    "BD": {
        "Brand_A": create_product(500, 80, 120, 130, 3),
        "Brand_B": create_product(300, 60, 90, 100, 2.5),
        "Brand_C": create_product(700, 100, 150, 160, 3.5),
    },
    "VN": {
        "Brand_D": create_product(400, 70, 110, 120, 3),
        "Brand_E": create_product(250, 50, 80, 90, 2),
    }
}
