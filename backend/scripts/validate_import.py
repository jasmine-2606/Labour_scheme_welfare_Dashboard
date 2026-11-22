import os
import sys
from pathlib import Path
from decimal import Decimal, InvalidOperation

import pandas as pd
import django

BASE_DIR = Path(__file__).resolve().parents[2]
BACKEND_DIR = BASE_DIR / "backend"
CSV_DIR = BASE_DIR / "data" / "cleaned"

sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from welfare.models import Scheme, SubScheme, WorkerSchemeRecord


DATASETS = [
    {
        "file": "schemes.csv",
        "model": Scheme,
        "empty_columns": [],
    },
    {
        "file": "subschemes.csv",
        "model": SubScheme,
        "empty_columns": ["rate"],
    },
    {
        "file": "workers.csv",
        "model": WorkerSchemeRecord,
        "empty_columns": [
            "bank_name",
            "branch_name",
            "screeningcommittesignfile",
        ],
    },
]


def validate_dataset(config):
    filename = config["file"]
    model = config["model"]

    filepath = CSV_DIR / filename

    print("\n" + "=" * 65)
    print(f"VALIDATING: {filename}")
    print("=" * 65)

    if not filepath.exists():
        raise FileNotFoundError(f"Missing CSV: {filepath}")

    df = pd.read_csv(filepath, low_memory=False)

    # Exclude generated primary key and relationship fields.
    model_fields = {
        field.name: field
        for field in model._meta.fields
        if field.name not in ["id", "scheme", "sub_scheme"]
    }

    csv_columns = set(df.columns)
    expected_columns = (
        set(model_fields) - set(config["empty_columns"])
    )

    missing_columns = expected_columns - csv_columns
    unexpected_columns = csv_columns - set(model_fields)

    print("Rows:", len(df))
    print("Columns:", len(df.columns))
    print("Missing expected columns:", len(missing_columns))
    print("Unexpected columns:", len(unexpected_columns))

    if missing_columns:
        print("Missing column names:", sorted(missing_columns))

    if unexpected_columns:
        print("Unexpected column names:", sorted(unexpected_columns))

    errors = []

    # Validate required model fields.
    for column in df.columns:

        field = model_fields.get(column)

        if field is None:
            continue

        if not field.null and df[column].isna().any():
            count = int(df[column].isna().sum())
            errors.append(
                f"{column}: {count} missing values, but field is required"
            )

    # Validate date fields.
    for column in df.columns:

        field = model_fields.get(column)

        if field is None or field.get_internal_type() not in [
            "DateField",
            "DateTimeField",
        ]:
            continue

        values = df[column].dropna()

        if not values.empty:
            converted = pd.to_datetime(values, errors="coerce")

            invalid_count = int(converted.isna().sum())

            if invalid_count:
                errors.append(
                    f"{column}: {invalid_count} invalid date values"
                )

    # Validate decimal fields.
    for column in df.columns:

        field = model_fields.get(column)

        if field is None or field.get_internal_type() != "DecimalField":
            continue

        invalid_count = 0

        for value in df[column].dropna():
            try:
                Decimal(str(value))
            except InvalidOperation:
                invalid_count += 1

        if invalid_count:
            errors.append(
                f"{column}: {invalid_count} invalid decimal values"
            )

    print("\nVALIDATION ERRORS:")

    if errors:
        for error in errors:
            print("-", error)
    else:
        print("None found.")

    return len(missing_columns) == 0 and not errors


def validate_lookup_duplicates():
    print("\n" + "=" * 65)
    print("LOOKUP DUPLICATE VALIDATION")
    print("=" * 65)

    schemes = pd.read_csv(CSV_DIR / "schemes.csv")
    subschemes = pd.read_csv(CSV_DIR / "subschemes.csv")

    duplicate_schemes = schemes["scheme_code"].duplicated().sum()

    duplicate_subschemes = subschemes.duplicated(
        subset=["scheme_code", "subscheme_code"]
    ).sum()

    print("Duplicate scheme codes:", int(duplicate_schemes))
    print("Duplicate sub-scheme code pairs:", int(duplicate_subschemes))

    return duplicate_schemes == 0 and duplicate_subschemes == 0


def main():
    print("=" * 65)
    print("DJANGO CSV IMPORT VALIDATION")
    print("=" * 65)

    results = []

    for dataset in DATASETS:
        results.append(validate_dataset(dataset))

    results.append(validate_lookup_duplicates())

    print("\n" + "=" * 65)

    if all(results):
        print("VALIDATION PASSED")
        print("CSV files are structurally ready for further checks.")
    else:
        print("VALIDATION FAILED")
        print("Resolve the reported issues before importing.")

    print("=" * 65)


if __name__ == "__main__":
    main()