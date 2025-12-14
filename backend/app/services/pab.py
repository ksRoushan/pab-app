def calculate_pab(data, months):
    pab = []
    for i, month in enumerate(months):
        if i == 0:
            pab.append(data["actual_inventory"])
        else:
            prev = pab[i-1]
            pab.append(
                prev +
                data["receipts"][i] +
                data["open_pos"][i] -
                data["sales_plan"][i]
            )
    return pab
