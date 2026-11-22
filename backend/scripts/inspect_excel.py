import pandas as pd
from pathlib import Path

# Project paths
BASE_DIR = Path(__file__).resolve().parents[2]
EXCEL_FILE = BASE_DIR / "data" / "original" / "SchemeData.xlsx"

SHEETS = [
    "Worker_scheme_data",
    "SubScheme",
    "Scheme"
]

print("=" * 70)
print("LABOUR WELFARE SCHEMES - EXCEL DATA INSPECTION")
print("=" * 70)

if not EXCEL_FILE.exists():
    raise FileNotFoundError(f"Excel file not found: {EXCEL_FILE}")

workbook = pd.ExcelFile(EXCEL_FILE)

print("\nWORKSHEETS:", workbook.sheet_names)

report_lines = []

def add_report(text=""):
    report_lines.append(str(text))

for sheet in SHEETS:

    print(f"\n{'=' * 70}")
    print(f"SHEET: {sheet}")
    print("=" * 70)

    df = pd.read_excel(EXCEL_FILE, sheet_name=sheet)

    rows, columns = df.shape

    print(f"Rows: {rows}")
    print(f"Columns: {columns}")

    add_report(f"\n## Sheet: {sheet}")
    add_report(f"- Rows: {rows}")
    add_report(f"- Columns: {columns}")

    print("\nCOLUMN INFORMATION")

    for column in df.columns:
        missing = int(df[column].isna().sum())
        percentage = (missing / rows * 100) if rows else 0

        print(
            f"{column} | "
            f"Type: {df[column].dtype} | "
            f"Missing: {missing} ({percentage:.2f}%)"
        )

        add_report(
            f"- **{column}** | Type: {df[column].dtype} | "
            f"Missing: {missing} ({percentage:.2f}%)"
        )

    empty_columns = df.columns[df.isna().all()].tolist()

    print("\nCOMPLETELY EMPTY COLUMNS:", empty_columns)

    duplicate_count = int(df.duplicated().sum())

    print("Exact duplicate rows:", duplicate_count)

    add_report(f"- Completely empty columns: {empty_columns}")
    add_report(f"- Exact duplicate rows: {duplicate_count}")

    print("\nUNIQUE VALUE COUNTS")

    for column in df.columns:

        unique_count = int(df[column].nunique(dropna=True))

        print(f"{column}: {unique_count} unique values")

        # Display frequencies only for low-cardinality,
        # non-sensitive categorical columns.
        if unique_count <= 15 and unique_count > 0:

            if not any(
                term in column.lower()
                for term in [
                    "name", "aadhaar", "aadhar", "mobile",
                    "phone", "account", "ifsc", "email",
                    "uuid", "hash", "address", "message"
                ]
            ):
                frequencies = df[column].value_counts(dropna=False)

                print("  Frequencies:", frequencies.to_dict())

    print("\nNUMERIC SUMMARY")

    numeric_columns = df.select_dtypes(include="number").columns

    if len(numeric_columns):
        print(df[numeric_columns].describe().to_string())

    print("\nINSPECTION COMPLETED FOR:", sheet)

# Save report
REPORT_FILE = BASE_DIR / "docs" / "PHASE4_INITIAL_INSPECTION.md"

REPORT_FILE.parent.mkdir(parents=True, exist_ok=True)

REPORT_FILE.write_text(
    "\n".join(report_lines),
    encoding="utf-8"
)

print("\n" + "=" * 70)
print("INSPECTION COMPLETED")
print("Report saved to:", REPORT_FILE)
print("=" * 70)
