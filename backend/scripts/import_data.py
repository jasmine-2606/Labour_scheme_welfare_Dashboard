import csv
import os
import sys
from decimal import Decimal, InvalidOperation
from datetime import date, datetime
from pathlib import Path

import django

# --------------------------------------------------
# DJANGO SETUP
# --------------------------------------------------

BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_ROOT = BACKEND_DIR.parent

sys.path.insert(0, str(BACKEND_DIR))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from django.db import transaction
from django.db.models import (
    IntegerField,
    DecimalField,
    DateField,
    DateTimeField,
)
from django.utils import timezone
from django.utils.dateparse import parse_date, parse_datetime

from welfare.models import Scheme, SubScheme, WorkerSchemeRecord


# --------------------------------------------------
# FILE PATHS
# --------------------------------------------------

DATA_DIR = PROJECT_ROOT / "data" / "cleaned"

SCHEMES_FILE = DATA_DIR / "schemes.csv"
SUBSCHEMES_FILE = DATA_DIR / "subschemes.csv"
WORKERS_FILE = DATA_DIR / "workers.csv"

BATCH_SIZE = 500


# --------------------------------------------------
# CSV READING
# --------------------------------------------------

def read_csv(file_path):
    if not file_path.exists():
        raise FileNotFoundError(f"CSV file not found: {file_path}")

    with file_path.open("r", encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


# --------------------------------------------------
# VALUE CONVERSION
# --------------------------------------------------

def convert_value(value, field, row_number, field_name):
    value = value.strip() if value is not None else ""

    if value == "":
        if field.null:
            return None

        raise ValueError(
            f"Missing required value in row {row_number}, "
            f"field '{field_name}'"
        )

    if isinstance(field, DateTimeField):
        parsed = parse_datetime(value)

        if parsed is None:
            try:
                parsed = datetime.fromisoformat(value)
            except ValueError:
                raise ValueError(
                    f"Invalid datetime in row {row_number}, "
                    f"field '{field_name}'"
                )

        if timezone.is_naive(parsed) and timezone.is_aware(
            timezone.now()
        ):
            parsed = timezone.make_aware(parsed)

        return parsed

    if isinstance(field, DateField):
        parsed = parse_date(value)

        if parsed is None:
            try:
                parsed = datetime.fromisoformat(value).date()
            except ValueError:
                try:
                    parsed = date.fromisoformat(value)
                except ValueError:
                    raise ValueError(
                        f"Invalid date in row {row_number}, "
                        f"field '{field_name}'"
                    )

        return parsed

    if isinstance(field, DecimalField):
        try:
            return Decimal(value)
        except InvalidOperation:
            raise ValueError(
                f"Invalid decimal in row {row_number}, "
                f"field '{field_name}'"
            )

    if isinstance(field, IntegerField):
        try:
            number = Decimal(value)

            if not number.is_finite() or number != number.to_integral_value():
                raise ValueError

            return int(number)

        except (InvalidOperation, ValueError):
            raise ValueError(
                f"Invalid integer in row {row_number}, "
                f"field '{field_name}'"
            )

    # Keep identifiers and other text values as strings.
    return value


# --------------------------------------------------
# MODEL FIELD MAPPING
# --------------------------------------------------

def build_model_data(model, row, row_number, excluded_fields):
    data = {}

    for field in model._meta.concrete_fields:

        if field.name == "id" or field.name in excluded_fields:
            continue

        if field.name not in row:
            if field.null:
                data[field.name] = None
                continue

            raise ValueError(
                f"Missing column '{field.name}' in CSV row {row_number}"
            )

        data[field.name] = convert_value(
            row[field.name],
            field,
            row_number,
            field.name,
        )

    return data


# --------------------------------------------------
# BATCH INSERT
# --------------------------------------------------

def insert_in_batches(model, objects):
    for start in range(0, len(objects), BATCH_SIZE):
        batch = objects[start:start + BATCH_SIZE]
        model.objects.bulk_create(batch, batch_size=BATCH_SIZE)


# --------------------------------------------------
# MAIN IMPORT
# --------------------------------------------------

def import_data(dry_run=True):

    print("=" * 60)
    print("LABOUR WELFARE SCHEMES - DATABASE IMPORT")
    print("=" * 60)

    # Read and validate source files before database changes.
    schemes_rows = read_csv(SCHEMES_FILE)
    subschemes_rows = read_csv(SUBSCHEMES_FILE)
    workers_rows = read_csv(WORKERS_FILE)

    print(f"Scheme CSV rows: {len(schemes_rows)}")
    print(f"SubScheme CSV rows: {len(subschemes_rows)}")
    print(f"Worker CSV rows: {len(workers_rows)}")

    if (
        len(schemes_rows) != 13
        or len(subschemes_rows) != 26
        or len(workers_rows) != 20000
    ):
        raise ValueError("Unexpected CSV record counts. Import stopped.")

    # The initial import must start with an empty database.
    if (
        Scheme.objects.exists()
        or SubScheme.objects.exists()
        or WorkerSchemeRecord.objects.exists()
    ):
        raise RuntimeError(
            "Database is not empty. Import stopped to prevent duplicates."
        )

    with transaction.atomic():

        # ------------------------------------------
        # 1. IMPORT SCHEMES
        # ------------------------------------------

        print("\nImporting schemes...")

        scheme_objects = []

        for number, row in enumerate(schemes_rows, start=2):
            data = build_model_data(
                Scheme,
                row,
                number,
                excluded_fields=set(),
            )
            scheme_objects.append(Scheme(**data))

        insert_in_batches(Scheme, scheme_objects)

        scheme_map = {
            scheme.scheme_code: scheme
            for scheme in Scheme.objects.all()
        }

        print(f"Imported schemes: {len(scheme_map)}")

        # ------------------------------------------
        # 2. IMPORT SUB-SCHEMES
        # ------------------------------------------

        print("\nImporting sub-schemes...")

        subscheme_objects = []

        for number, row in enumerate(subschemes_rows, start=2):

            data = build_model_data(
                SubScheme,
                row,
                number,
                excluded_fields={"scheme"},
            )

            scheme_code = data["scheme_code"]

            data["scheme"] = scheme_map.get(scheme_code)

            subscheme_objects.append(SubScheme(**data))

        insert_in_batches(SubScheme, subscheme_objects)

        subscheme_map = {
            (item.scheme_code, item.subscheme_code): item
            for item in SubScheme.objects.all()
        }

        print(f"Imported sub-schemes: {len(subscheme_map)}")

        # ------------------------------------------
        # 3. IMPORT WORKER RECORDS
        # ------------------------------------------

        print("\nPreparing worker records...")

        worker_objects = []

        for number, row in enumerate(workers_rows, start=2):

            data = build_model_data(
                WorkerSchemeRecord,
                row,
                number,
                excluded_fields={"scheme", "sub_scheme"},
            )

            scheme_code = data["scheme_code"]
            subscheme_code = data["subscheme_code"]

            scheme = scheme_map.get(scheme_code)

            subscheme = subscheme_map.get(
                (scheme_code, subscheme_code)
            )

            if scheme is None:
                raise ValueError(
                    f"Unresolved worker scheme relationship at CSV row {number}"
                )

            if subscheme is None:
                raise ValueError(
                    f"Unresolved worker sub-scheme relationship at CSV row {number}"
                )

            data["scheme"] = scheme
            data["sub_scheme"] = subscheme

            worker_objects.append(WorkerSchemeRecord(**data))

            if len(worker_objects) % 5000 == 0:
                print(f"Prepared {len(worker_objects)} worker records...")

        # Insert in batches.
        print("\nInserting worker records...")

        insert_in_batches(WorkerSchemeRecord, worker_objects)

        # ------------------------------------------
        # 4. VERIFY DATABASE COUNTS
        # ------------------------------------------

        print("\nVerifying imported records...")

        scheme_count = Scheme.objects.count()
        subscheme_count = SubScheme.objects.count()
        worker_count = WorkerSchemeRecord.objects.count()

        print(f"Schemes: {scheme_count}")
        print(f"SubSchemes: {subscheme_count}")
        print(f"Worker records: {worker_count}")

        if (
            scheme_count != 13
            or subscheme_count != 26
            or worker_count != 20000
        ):
            raise RuntimeError(
                "Database verification failed. Transaction will be rolled back."
            )

        if dry_run:
            transaction.set_rollback(True)
            print("\nDRY RUN PASSED")
            print("All records validated successfully.")
            print("No database changes were committed.")
        else:
            print("\nIMPORT COMPLETED SUCCESSFULLY")
            print("All 20,039 records imported and verified.")


if __name__ == "__main__":
    import_data(dry_run=False)
