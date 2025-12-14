from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.data.dummy_data import DATA, MONTHS
from app.services.pab import calculate_pab
from app.services.coverage import forward_coverage
from app.services.status import get_status

app = FastAPI()

# ✅ ADD THIS (CORS FIX)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/dashboard")
def dashboard(country: str = "BD", uc: str = "Brand_A"):
    d = DATA[country][uc]

    pab = calculate_pab(d, MONTHS)

    fc_with_po = forward_coverage(
        pab[0] + sum(d["open_pos"]),
        d["sales_plan"]
    )

    fc_without_po = forward_coverage(
        pab[0],
        d["sales_plan"]
    )

    status = get_status(fc_with_po, d["target_coverage"], d["buffer"])

    return {
        "months": MONTHS,
        "pab": pab,
        "forward_coverage": {
            "with_po": fc_with_po,
            "without_po": fc_without_po
        },
        "status": status
    }


@app.get("/filters")
def get_filters():
    return {
        "countries": list(DATA.keys()),
        "ucs": {
            country: list(DATA[country].keys())
            for country in DATA
        }
    }


@app.get("/country-summary")
def country_summary(country: str):
    result = []

    for uc, d in DATA[country].items():
        pab = calculate_pab(d, MONTHS)

        fc_with_po = forward_coverage(
            pab[0] + sum(d["open_pos"]),
            d["sales_plan"]
        )

        fc_without_po = forward_coverage(
            pab[0],
            d["sales_plan"]
        )

        status = get_status(fc_with_po, d["target_coverage"], d["buffer"])

        result.append({
            "uc": uc,
            "fc_with_po": fc_with_po,
            "fc_without_po": fc_without_po,
            "status": status
        })

    return result
