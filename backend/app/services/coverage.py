def forward_coverage(start_inventory, future_demand):
    remaining = start_inventory
    covered = 0

    for demand in future_demand:
        if remaining >= demand:
            covered += 1
            remaining -= demand
        else:
            if demand > 0:
                covered += remaining / demand
            break

    return round(covered, 2)
