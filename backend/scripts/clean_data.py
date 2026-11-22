import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

SOURCE_FILE = BASE_DIR / "data" / "original" / "SchemeData.xlsx"
OUTPUT_DIR = BASE_DIR / "data" / "cleaned"

EXPECTED_ROWS = {
    "Worker_scheme_data": 20000,
    "Scheme": 13,
    "SubScheme": 26,
}

SHEETS = {
    "Worker_scheme_data": "workers.csv",
    "Scheme": "schemes.csv",
    "SubScheme": "subschemes.csv",
}

# Preserve identifiers as text.
WORKER_TEXT_COLUMNS = [
    "worker_id",
    "application_no",
    "payment_receipt",
    "alocode",
    "dept_accno",
    "trno",
    "claim_data_details",
    "remark",
    "claim_verification",
    "acl_code",
    "dcl_code",
    "screening_committe",
    "instrument_no",
    "department_bank_name",
    "department_bank_branch_name",
    "ifsc_code",
    "dcl_remark",
    "proceeding_go",
    "created_by",
    "modified_by",
    "applicant_mobile",
    "beneficiary_aadhar",
    "sms_status",
    "sms_message",
    "worker_aadhar",
    "forwarded_by",
    "beneficiary_uuid",
    "beneficiary_details",
    "worker_sha1",
    "beneficiary_sha1",
    "batch_reqid",
    "batch_req_by",
    "batch_req_clm_status",
    "batch_init_by",
    "batch_trans_by",
    "batch_trnx_ref_no",
    "processed_dates",
    "processed_remarks",
    "beneficiary_name",
    "station",
]


def clean_dataframe(df):
    # Convert whitespace-only cells into missing values.
    df = df.replace(r"^\s*$", pd.NA, regex=True)

    # Remove columns containing no data.
    df = df.dropna(axis=1, how="all")

    return df


def main():
    if not SOURCE_FILE.exists():
        raise FileNotFoundError(f"Excel file not found: {SOURCE_FILE}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print("=" * 65)
    print("LABOUR WELFARE SCHEMES - DATA CLEANING AND VALIDATION")
    print("=" * 65)

    dataframes = {}

    # Read and clean all worksheets.
    for sheet_name, output_name in SHEETS.items():

        print(f"\nProcessing: {sheet_name}")

        read_options = {}

        if sheet_name == "Worker_scheme_data":
            read_options["dtype"] = {
                column: "string"
                for column in WORKER_TEXT_COLUMNS
            }

        df = pd.read_excel(
            SOURCE_FILE,
            sheet_name=sheet_name,
            **read_options
        )

        original_rows = len(df)

        if original_rows != EXPECTED_ROWS[sheet_name]:
            raise ValueError(
                f"Unexpected row count in {sheet_name}: {original_rows}"
            )

        df = clean_dataframe(df)

        if len(df) != original_rows:
            raise ValueError(
                f"Rows were removed from {sheet_name}"
            )

        dataframes[sheet_name] = df

        output_file = OUTPUT_DIR / output_name

        df.to_csv(
            output_file,
            index=False,
            encoding="utf-8-sig"
        )

        print(f"Rows preserved: {len(df)}")
        print(f"Columns retained: {len(df.columns)}")
        print(f"Saved: {output_name}")

    # Validate scheme relationships.
    workers = dataframes["Worker_scheme_data"]
    schemes = dataframes["Scheme"]
    subschemes = dataframes["SubScheme"]

    scheme_codes = set(schemes["scheme_code"].dropna())
    subscheme_pairs = set(
        zip(
            subschemes["scheme_code"],
            subschemes["subscheme_code"]
        )
    )

    worker_scheme_codes = set(workers["scheme_code"].dropna())

    worker_pairs = set(
        zip(
            workers["scheme_code"],
            workers["subscheme_code"]
        )
    )

    unmatched_worker_schemes = (
        worker_scheme_codes - scheme_codes
    )

    unmatched_worker_pairs = (
        worker_pairs - subscheme_pairs
    )

    print("\nRELATIONSHIP VALIDATION")
    print("-" * 65)
    print(
        "Unmatched worker scheme codes:",
        len(unmatched_worker_schemes)
    )
    print(
        "Unmatched worker scheme/sub-scheme pairs:",
        len(unmatched_worker_pairs)
    )

    # Check identifier types.
    print("\nIDENTIFIER TYPE VALIDATION")
    print("-" * 65)

    for column in WORKER_TEXT_COLUMNS:
        if column in workers.columns:
            if not isinstance(workers[column].dtype, pd.StringDtype):
                raise TypeError(
                    f"Identifier column is not text: {column}"
                )

    print("Worker identifier columns preserved as text.")

    print("\n" + "=" * 65)
    print("CLEANING AND VALIDATION COMPLETED")
    print("=" * 65)


if __name__ == "__main__":
    main()