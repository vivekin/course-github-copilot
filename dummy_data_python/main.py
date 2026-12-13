import random

MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def monthly_random_finances():
    # Return a list of dicts for Jan - Dec, each with random income and expense between 10 and 5000
    return [
        {
            "month": month,
            "income": random.randint(10, 5000),
            "expense": random.randint(10, 5000),
        }
        for month in MONTHS
    ]


if __name__ == "__main__":
    print(monthly_random_finances())