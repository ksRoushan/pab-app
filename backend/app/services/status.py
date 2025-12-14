def get_status(fc, target, buffer):
    if fc <= 0:
        return "Stock Out"
    if fc < target - buffer:
        return "Stock Low"
    if fc <= target + buffer:
        return "Within Limit"
    return "Excess Stock"
