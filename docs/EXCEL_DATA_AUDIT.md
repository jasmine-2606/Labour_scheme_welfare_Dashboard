# Excel Dataset Audit

- **Source:** `data/original/SchemeData.xlsx` (read-only inspection; source workbook not modified).
- **Workbook:** `SchemeData.xlsx`
- **Worksheets:** 3
- **Total source records:** 20,039 (worksheet data rows as loaded; headers excluded).
- **Total columns across worksheets:** 73.
- **Method:** Loaded every worksheet with pandas/openpyxl type inference. Missing counts use null/blank cells as interpreted by the reader; duplicate records are exact row duplicates across all columns. Percentages use data rows. Numeric totals are arithmetic sums and should not automatically be interpreted as paid/approved totals.
- **Privacy handling:** literal values from fields likely to contain personal, financial, free-text, or record identifiers are suppressed in frequency summaries. Financial amounts retain aggregate statistics but use frequency-of-frequency summaries instead of exact value/frequency pairs. Event date ranges are shown at date precision; individual timestamp listings use frequency-of-frequency summaries. Other high-cardinality fields may show leading frequencies and distinct counts where values are not treated as sensitive. Exact low-cardinality category/code values are listed only where safe; coded values are not assigned meanings.

## Workbook overview

| Worksheet | Data rows | Columns | Exact duplicate rows | Completely empty columns |
|---|---:|---:|---:|---|
| `Worker_scheme_data` | 20,000 | 64 | 0 | `bank_name`, `branch_name`, `screeningcommittesignfile` |
| `SubScheme` | 26 | 6 | 0 | `rate` |
| `Scheme` | 13 | 3 | 0 | None |

## Sheet details

### Worker_scheme_data

- **Rows:** 20,000; **columns:** 64; **exact duplicate records:** 0 (0.00% of rows).
- **Completely empty columns:** `bank_name`, `branch_name`, `screeningcommittesignfile`

| Column | Inferred data type | Nonmissing | Missing | Missing % | Distinct nonmissing | Profile / values |
|---|---|---:|---:|---:|---:|---|
| `worker_id` | `str` | 20,000 | 0 | 0.00% | 15,796 | High-cardinality text / identifier |
| `application_no` | `str` | 20,000 | 0 | 0.00% | 15,796 | High-cardinality text / identifier |
| `scheme_code` | `int64` | 20,000 | 0 | 0.00% | 6 | Numeric / coded numeric |
| `subscheme_code` | `int64` | 20,000 | 0 | 0.00% | 6 | Numeric / coded numeric |
| `amount` | `float64` | 16,739 | 3,261 | 16.30% | 42 | Numeric / coded numeric |
| `mode_payment` | `object` | 639 | 19,361 | 96.80% | 4 | Categorical |
| `bank_name` | `float64` | 0 | 20,000 | 100.00% | 0 | Numeric / coded numeric |
| `branch_name` | `float64` | 0 | 20,000 | 100.00% | 0 | Numeric / coded numeric |
| `station` | `object` | 20,000 | 0 | 0.00% | 431 | High-cardinality text / identifier |
| `payment_receipt` | `object` | 6,708 | 13,292 | 66.46% | 5,581 | High-cardinality text / identifier |
| `alocode` | `str` | 20,000 | 0 | 0.00% | 14 | Categorical |
| `date_payment` | `datetime64[us]` | 16,739 | 3,261 | 16.30% | 567 | Date/time |
| `dept_accno` | `object` | 16,754 | 3,246 | 16.23% | 13,663 | High-cardinality text / identifier |
| `reg_year` | `int64` | 20,000 | 0 | 0.00% | 17 | Numeric / coded numeric |
| `benefit_status` | `int64` | 20,000 | 0 | 0.00% | 10 | Numeric / coded numeric |
| `trno` | `int64` | 20,000 | 0 | 0.00% | 16,207 | Numeric / coded numeric |
| `claim_data_details` | `str` | 20,000 | 0 | 0.00% | 20,000 | High-cardinality text / identifier |
| `remark` | `object` | 17,127 | 2,873 | 14.37% | 951 | High-cardinality text / identifier |
| `claim_verification` | `str` | 18,161 | 1,839 | 9.20% | 2 | Categorical |
| `acl_code` | `str` | 17,577 | 2,423 | 12.12% | 19 | Categorical |
| `dcl_code` | `str` | 18,187 | 1,813 | 9.06% | 8 | Categorical |
| `verified_date` | `datetime64[us]` | 45 | 19,955 | 99.78% | 45 | Date/time |
| `approved_date` | `datetime64[us]` | 18,109 | 1,891 | 9.46% | 18,109 | Date/time |
| `screening_committe` | `str` | 18,068 | 1,932 | 9.66% | 282 | High-cardinality text / identifier |
| `instrument_no` | `object` | 641 | 19,359 | 96.80% | 131 | High-cardinality text / identifier |
| `payment_date` | `datetime64[us]` | 641 | 19,359 | 96.80% | 73 | Date/time |
| `department_bank_name` | `object` | 16,670 | 3,330 | 16.65% | 493 | High-cardinality text / identifier |
| `department_bank_branch_name` | `str` | 16,670 | 3,330 | 16.65% | 1,352 | High-cardinality text / identifier |
| `ifsc_code` | `object` | 16,753 | 3,247 | 16.23% | 855 | High-cardinality text / identifier |
| `dcl_remark` | `object` | 18,176 | 1,824 | 9.12% | 941 | High-cardinality text / identifier |
| `applied_date` | `datetime64[us]` | 20,000 | 0 | 0.00% | 2,693 | Date/time |
| `screeningcommittesignfile` | `float64` | 0 | 20,000 | 100.00% | 0 | Numeric / coded numeric |
| `incident_date` | `datetime64[us]` | 19,999 | 1 | 0.01% | 3,370 | Date/time |
| `distcode` | `int64` | 20,000 | 0 | 0.00% | 10 | Numeric / coded numeric |
| `proceeding_go` | `object` | 17,753 | 2,247 | 11.24% | 236 | High-cardinality text / identifier |
| `created_dt` | `datetime64[us]` | 20,000 | 0 | 0.00% | 19,994 | Date/time |
| `created_by` | `str` | 19,976 | 24 | 0.12% | 159 | High-cardinality text / identifier |
| `modified_dt` | `datetime64[us]` | 19,998 | 2 | 0.01% | 16,547 | Date/time |
| `modified_by` | `str` | 19,999 | 1 | 0.01% | 30 | Categorical |
| `applicant_mobile` | `float64` | 19,998 | 2 | 0.01% | 14,761 | Numeric / coded numeric |
| `beneficiary_aadhar` | `object` | 18,544 | 1,456 | 7.28% | 15,795 | High-cardinality text / identifier |
| `sms_status` | `str` | 19,918 | 82 | 0.41% | 19,918 | High-cardinality text / identifier |
| `sms_message` | `str` | 19,103 | 897 | 4.49% | 18,117 | High-cardinality text / identifier |
| `worker_aadhar` | `object` | 18,532 | 1,468 | 7.34% | 15,242 | High-cardinality text / identifier |
| `forwarded_by` | `str` | 14,985 | 5,015 | 25.07% | 30 | Categorical |
| `forwarded_dt` | `datetime64[us]` | 14,985 | 5,015 | 25.07% | 14,985 | Date/time |
| `beneficiary_uuid` | `object` | 20,000 | 0 | 0.00% | 6,011 | High-cardinality text / identifier |
| `beneficiary_details` | `str` | 24 | 19,976 | 99.88% | 24 | Categorical |
| `worker_sha1` | `str` | 6,537 | 13,463 | 67.31% | 5,836 | High-cardinality text / identifier |
| `beneficiary_sha1` | `str` | 6,537 | 13,463 | 67.31% | 6,018 | High-cardinality text / identifier |
| `batch_reqid` | `str` | 8,760 | 11,240 | 56.20% | 178 | High-cardinality text / identifier |
| `batch_req_date` | `datetime64[us]` | 7,170 | 12,830 | 64.15% | 4,227 | Date/time |
| `batch_req_by` | `str` | 6,885 | 13,115 | 65.58% | 1 | Categorical |
| `batch_req_clm_status` | `str` | 18,037 | 1,963 | 9.81% | 8 | Categorical |
| `batch_init_date` | `datetime64[us]` | 3,232 | 16,768 | 83.84% | 261 | Date/time |
| `batch_init_by` | `str` | 3,232 | 16,768 | 83.84% | 1 | Categorical |
| `batch_trans_date` | `datetime64[us]` | 6,704 | 13,296 | 66.48% | 165 | Date/time |
| `batch_trans_by` | `str` | 6,704 | 13,296 | 66.48% | 3 | Categorical |
| `batch_trnx_ref_no` | `float64` | 6,670 | 13,330 | 66.65% | 162 | Numeric / coded numeric |
| `scheme_turn` | `float64` | 8,783 | 11,217 | 56.08% | 5 | Numeric / coded numeric |
| `processed_dates` | `str` | 7,545 | 12,455 | 62.28% | 2,481 | High-cardinality text / identifier |
| `processed_remarks` | `str` | 9,608 | 10,392 | 51.96% | 9,573 | High-cardinality text / identifier |
| `bdrn_number` | `int64` | 20,000 | 0 | 0.00% | 1 | Numeric / coded numeric |
| `beneficiary_name` | `str` | 3,280 | 16,720 | 83.60% | 2,955 | High-cardinality text / identifier |

#### Column-level profiles

##### `worker_id`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 15,796.
  - **Unique values and frequencies** (15,796 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 12,373 distinct value(s); twice: 2,795 distinct value(s); 3–5 times: 623 distinct value(s); 6–10 times: 5 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `application_no`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 15,796.
  - **Unique values and frequencies** (15,796 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 12,373 distinct value(s); twice: 2,795 distinct value(s); 3–5 times: 623 distinct value(s); 6–10 times: 5 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `scheme_code`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 6.
- Numeric statistics: min 1; max 12; mean 4.93205; total 98641.
  - **Unique values and frequencies** (6 nonblank distinct; missing 0):
    - `4`: 12458; `9`: 4449; `3`: 2694; `1`: 352; `12`: 24; `2`: 23

##### `subscheme_code`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 6.
- Numeric statistics: min 1; max 6; mean 2.0938; total 41876.
  - **Unique values and frequencies** (6 nonblank distinct; missing 0):
    - `1`: 9015; `2`: 4981; `3`: 3101; `4`: 1484; `5`: 854; `6`: 565

##### `amount`
- Type: `float64`; missing: 3,261 (16.30%); distinct populated values: 42.
- Numeric statistics: min 0; max 1000000; mean 50661.0123663; total 848014686.
  - **Unique values and frequencies** (42 distinct populated values; 3,261 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 20 distinct value(s); twice: 1 distinct value(s); 3–5 times: 5 distinct value(s); 11+ times: 16 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `mode_payment`
- Type: `object`; missing: 19,361 (96.80%); distinct populated values: 4.
  - **Unique values and frequencies** (4 nonblank distinct; missing 19361):
    - (blank / missing): 19361; `1`: 512; `3`: 81; `I`: 39; `2`: 7

##### `bank_name`
- Type: `float64`; missing: 20,000 (100.00%); distinct populated values: 0.
- Completely empty; no distribution or summary statistics available.

##### `branch_name`
- Type: `float64`; missing: 20,000 (100.00%); distinct populated values: 0.
- Completely empty; no distribution or summary statistics available.

##### `station`
- Type: `object`; missing: 0 (0.00%); distinct populated values: 431.
  - **Unique values and frequencies** (431 nonblank distinct; missing 0):
    - Top 15 frequencies: `MAHABUBNAGAR`: 9169; `NARAYANPET`: 5729; `KALWAKURTHY`: 792; `WANAPARTHY`: 420; `SHADNAGAR`: 418; `1`: 197; `RANGAREDDY`: 172; `UTKOOR`: 167; `LALKOTA`: 155; `ATMAKUR`: 143; `MAKTHAL`: 128; `SHAD NAGAR`: 107; `RANGA REDDY`: 97; `KALWKAURTHY`: 94; `HANWADA`: 89
    - Remaining 416 distinct values account for 2123 records; individual values omitted for report size/privacy.

##### `payment_receipt`
- Type: `object`; missing: 13,292 (66.46%); distinct populated values: 5,581.
  - **Unique values and frequencies** (5,581 distinct populated values; 13,292 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 5,580 distinct value(s); 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `alocode`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 14.
  - **Unique values and frequencies** (14 nonblank distinct; missing 0):
    - `B173`: 7914; `B177`: 6731; `B174`: 2838; `B176`: 958; `B175`: 914; `B178`: 515; `B185`: 67; `B189`: 47; `B180`: 6; `B179`: 3; `B250`: 2; `B188`: 2; `B184`: 2; `B999`: 1

##### `date_payment`
- Type: `datetime64[us]`; missing: 3,261 (16.30%); distinct populated values: 567.
- Date range: 2018-06-30 through 2026-05-16; 567 distinct timestamps/dates.
  - **Unique values and frequencies** (567 distinct populated values; 3,261 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 89 distinct value(s); twice: 60 distinct value(s); 3–5 times: 63 distinct value(s); 6–10 times: 62 distinct value(s); 11+ times: 293 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `dept_accno`
- Type: `object`; missing: 3,246 (16.23%); distinct populated values: 13,663.
  - **Unique values and frequencies** (13,663 distinct populated values; 3,246 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 11,113 distinct value(s); twice: 2,110 distinct value(s); 3–5 times: 436 distinct value(s); 6–10 times: 4 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `reg_year`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 17.
- Numeric statistics: min 2009; max 2025; mean 2017.9423; total 40358846.
  - **Unique values and frequencies** (17 nonblank distinct; missing 0):
    - `2020`: 4138; `2019`: 3185; `2018`: 2761; `2017`: 2181; `2016`: 1663; `2021`: 1475; `2015`: 1226; `2014`: 941; `2013`: 830; `2022`: 528; `2012`: 521; `2023`: 238; `2024`: 144; `2009`: 96; `2025`: 30; `2010`: 26; `2011`: 17

##### `benefit_status`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 10.
- Numeric statistics: min 0; max 9; mean 6.7834; total 135668.
  - **Unique values and frequencies** (10 nonblank distinct; missing 0):
    - `7`: 16536; `8`: 1482; `6`: 705; `3`: 640; `2`: 280; `5`: 179; `0`: 83; `1`: 40; `9`: 39; `4`: 16

##### `trno`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 16,207.
- Numeric summary omitted because this identifier-like field is not a quantitative measure.
  - **Unique values and frequencies** (16,207 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 16,090 distinct value(s); twice: 10 distinct value(s); 3–5 times: 20 distinct value(s); 6–10 times: 11 distinct value(s); 11+ times: 76 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `claim_data_details`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 20,000.
  - **Unique values and frequencies** (20,000 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 20,000 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `remark`
- Type: `object`; missing: 2,873 (14.37%); distinct populated values: 951.
  - **Unique values and frequencies** (951 distinct populated values; 2,873 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 679 distinct value(s); twice: 90 distinct value(s); 3–5 times: 76 distinct value(s); 6–10 times: 32 distinct value(s); 11+ times: 74 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `claim_verification`
- Type: `str`; missing: 1,839 (9.20%); distinct populated values: 2.
  - **Unique values and frequencies** (2 distinct populated values; 1,839 missing):
    - Literal values withheld. Frequency-of-frequency summary: twice: 1 distinct value(s); 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `acl_code`
- Type: `str`; missing: 2,423 (12.12%); distinct populated values: 19.
  - **Unique values and frequencies** (19 distinct populated values; 2,423 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 1 distinct value(s); twice: 4 distinct value(s); 3–5 times: 2 distinct value(s); 6–10 times: 1 distinct value(s); 11+ times: 11 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `dcl_code`
- Type: `str`; missing: 1,813 (9.06%); distinct populated values: 8.
  - **Unique values and frequencies** (8 distinct populated values; 1,813 missing):
    - Literal values withheld. Frequency-of-frequency summary: twice: 1 distinct value(s); 3–5 times: 1 distinct value(s); 11+ times: 6 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `verified_date`
- Type: `datetime64[us]`; missing: 19,955 (99.78%); distinct populated values: 45.
- Date range: 2018-05-29 through 2026-05-06; 45 distinct timestamps/dates.
  - **Unique values and frequencies** (45 distinct populated values; 19,955 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 45 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `approved_date`
- Type: `datetime64[us]`; missing: 1,891 (9.46%); distinct populated values: 18,109.
- Date range: 2018-06-28 through 2026-05-16; 18,109 distinct timestamps/dates.
  - **Unique values and frequencies** (18,109 distinct populated values; 1,891 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 18,109 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `screening_committe`
- Type: `str`; missing: 1,932 (9.66%); distinct populated values: 282.
  - **Unique values and frequencies** (282 distinct populated values; 1,932 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 157 distinct value(s); twice: 34 distinct value(s); 3–5 times: 36 distinct value(s); 6–10 times: 19 distinct value(s); 11+ times: 36 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `instrument_no`
- Type: `object`; missing: 19,359 (96.80%); distinct populated values: 131.
  - **Unique values and frequencies** (131 distinct populated values; 19,359 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 117 distinct value(s); twice: 7 distinct value(s); 3–5 times: 1 distinct value(s); 6–10 times: 1 distinct value(s); 11+ times: 5 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `payment_date`
- Type: `datetime64[us]`; missing: 19,359 (96.80%); distinct populated values: 73.
- Date range: 2018-06-30 through 2026-04-27; 73 distinct timestamps/dates.
  - **Unique values and frequencies** (73 distinct populated values; 19,359 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 29 distinct value(s); twice: 14 distinct value(s); 3–5 times: 6 distinct value(s); 6–10 times: 7 distinct value(s); 11+ times: 17 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `department_bank_name`
- Type: `object`; missing: 3,330 (16.65%); distinct populated values: 493.
  - **Unique values and frequencies** (493 distinct populated values; 3,330 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 298 distinct value(s); twice: 59 distinct value(s); 3–5 times: 58 distinct value(s); 6–10 times: 26 distinct value(s); 11+ times: 52 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `department_bank_branch_name`
- Type: `str`; missing: 3,330 (16.65%); distinct populated values: 1,352.
  - **Unique values and frequencies** (1,352 distinct populated values; 3,330 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 828 distinct value(s); twice: 153 distinct value(s); 3–5 times: 149 distinct value(s); 6–10 times: 62 distinct value(s); 11+ times: 160 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `ifsc_code`
- Type: `object`; missing: 3,247 (16.23%); distinct populated values: 855.
  - **Unique values and frequencies** (855 distinct populated values; 3,247 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 428 distinct value(s); twice: 85 distinct value(s); 3–5 times: 87 distinct value(s); 6–10 times: 48 distinct value(s); 11+ times: 207 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `dcl_remark`
- Type: `object`; missing: 1,824 (9.12%); distinct populated values: 941.
  - **Unique values and frequencies** (941 distinct populated values; 1,824 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 562 distinct value(s); twice: 62 distinct value(s); 3–5 times: 56 distinct value(s); 6–10 times: 62 distinct value(s); 11+ times: 199 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `applied_date`
- Type: `datetime64[us]`; missing: 0 (0.00%); distinct populated values: 2,693.
- Date range: 2007-05-02 through 2026-05-16; 2,693 distinct timestamps/dates.
  - **Unique values and frequencies** (2,693 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 349 distinct value(s); twice: 229 distinct value(s); 3–5 times: 602 distinct value(s); 6–10 times: 836 distinct value(s); 11+ times: 677 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `screeningcommittesignfile`
- Type: `float64`; missing: 20,000 (100.00%); distinct populated values: 0.
- Completely empty; no distribution or summary statistics available.

##### `incident_date`
- Type: `datetime64[us]`; missing: 1 (0.01%); distinct populated values: 3,370.
- Date range: 2012-05-20 through 2026-04-25; 3,370 distinct timestamps/dates.
  - **Unique values and frequencies** (3,370 distinct populated values; 1 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 341 distinct value(s); twice: 359 distinct value(s); 3–5 times: 1,159 distinct value(s); 6–10 times: 1,171 distinct value(s); 11+ times: 340 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `distcode`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 10.
- Numeric statistics: min 3; max 99; mean 27.1742; total 543484.
  - **Unique values and frequencies** (10 nonblank distinct; missing 0):
    - `25`: 12251; `33`: 5228; `23`: 1003; `28`: 920; `27`: 515; `24`: 69; `14`: 8; `26`: 3; `3`: 2; `99`: 1

##### `proceeding_go`
- Type: `object`; missing: 2,247 (11.24%); distinct populated values: 236.
  - **Unique values and frequencies** (236 distinct populated values; 2,247 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 160 distinct value(s); twice: 13 distinct value(s); 3–5 times: 14 distinct value(s); 6–10 times: 7 distinct value(s); 11+ times: 42 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `created_dt`
- Type: `datetime64[us]`; missing: 0 (0.00%); distinct populated values: 19,994.
- Date range: 2017-02-07 through 2026-05-16; 19,994 distinct timestamps/dates.
  - **Unique values and frequencies** (19,994 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 19,990 distinct value(s); twice: 2 distinct value(s); 3–5 times: 2 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `created_by`
- Type: `str`; missing: 24 (0.12%); distinct populated values: 159.
  - **Unique values and frequencies** (159 distinct populated values; 24 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 51 distinct value(s); twice: 9 distinct value(s); 3–5 times: 23 distinct value(s); 6–10 times: 13 distinct value(s); 11+ times: 63 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `modified_dt`
- Type: `datetime64[us]`; missing: 2 (0.01%); distinct populated values: 16,547.
- Date range: 2018-06-28 through 2026-05-16; 16,547 distinct timestamps/dates.
  - **Unique values and frequencies** (16,547 distinct populated values; 2 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 16,345 distinct value(s); twice: 101 distinct value(s); 3–5 times: 20 distinct value(s); 6–10 times: 10 distinct value(s); 11+ times: 71 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `modified_by`
- Type: `str`; missing: 1 (0.01%); distinct populated values: 30.
  - **Unique values and frequencies** (30 distinct populated values; 1 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 4 distinct value(s); 3–5 times: 2 distinct value(s); 6–10 times: 2 distinct value(s); 11+ times: 22 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `applicant_mobile`
- Type: `float64`; missing: 2 (0.01%); distinct populated values: 14,761.
- Numeric summary omitted because this identifier-like field is not a quantitative measure.
  - **Unique values and frequencies** (14,761 distinct populated values; 2 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 11,820 distinct value(s); twice: 2,263 distinct value(s); 3–5 times: 585 distinct value(s); 6–10 times: 52 distinct value(s); 11+ times: 41 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `beneficiary_aadhar`
- Type: `object`; missing: 1,456 (7.28%); distinct populated values: 15,795.
  - **Unique values and frequencies** (15,795 distinct populated values; 1,456 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 13,344 distinct value(s); twice: 2,169 distinct value(s); 3–5 times: 282 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `sms_status`
- Type: `str`; missing: 82 (0.41%); distinct populated values: 19,918.
  - **Unique values and frequencies** (19,918 distinct populated values; 82 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 19,918 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `sms_message`
- Type: `str`; missing: 897 (4.49%); distinct populated values: 18,117.
  - **Unique values and frequencies** (18,117 distinct populated values; 897 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 17,599 distinct value(s); twice: 400 distinct value(s); 3–5 times: 88 distinct value(s); 6–10 times: 15 distinct value(s); 11+ times: 15 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `worker_aadhar`
- Type: `object`; missing: 1,468 (7.34%); distinct populated values: 15,242.
  - **Unique values and frequencies** (15,242 distinct populated values; 1,468 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 12,512 distinct value(s); twice: 2,268 distinct value(s); 3–5 times: 459 distinct value(s); 6–10 times: 3 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `forwarded_by`
- Type: `str`; missing: 5,015 (25.07%); distinct populated values: 30.
  - **Unique values and frequencies** (30 distinct populated values; 5,015 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 9 distinct value(s); twice: 3 distinct value(s); 3–5 times: 2 distinct value(s); 6–10 times: 2 distinct value(s); 11+ times: 14 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `forwarded_dt`
- Type: `datetime64[us]`; missing: 5,015 (25.07%); distinct populated values: 14,985.
- Date range: 2020-07-29 through 2026-05-16; 14,985 distinct timestamps/dates.
  - **Unique values and frequencies** (14,985 distinct populated values; 5,015 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 14,985 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `beneficiary_uuid`
- Type: `object`; missing: 0 (0.00%); distinct populated values: 6,011.
  - **Unique values and frequencies** (6,011 distinct populated values; 0 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 5,494 distinct value(s); twice: 510 distinct value(s); 3–5 times: 6 distinct value(s); 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `beneficiary_details`
- Type: `str`; missing: 19,976 (99.88%); distinct populated values: 24.
  - **Unique values and frequencies** (24 distinct populated values; 19,976 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 24 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `worker_sha1`
- Type: `str`; missing: 13,463 (67.31%); distinct populated values: 5,836.
  - **Unique values and frequencies** (5,836 distinct populated values; 13,463 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 5,168 distinct value(s); twice: 638 distinct value(s); 3–5 times: 30 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `beneficiary_sha1`
- Type: `str`; missing: 13,463 (67.31%); distinct populated values: 6,018.
  - **Unique values and frequencies** (6,018 distinct populated values; 13,463 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 5,504 distinct value(s); twice: 509 distinct value(s); 3–5 times: 5 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_reqid`
- Type: `str`; missing: 11,240 (56.20%); distinct populated values: 178.
  - **Unique values and frequencies** (178 distinct populated values; 11,240 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 29 distinct value(s); twice: 16 distinct value(s); 3–5 times: 22 distinct value(s); 6–10 times: 11 distinct value(s); 11+ times: 100 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_req_date`
- Type: `datetime64[us]`; missing: 12,830 (64.15%); distinct populated values: 4,227.
- Date range: 2024-04-24 through 2026-05-14; 4,227 distinct timestamps/dates.
  - **Unique values and frequencies** (4,227 distinct populated values; 12,830 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 4,005 distinct value(s); twice: 17 distinct value(s); 3–5 times: 34 distinct value(s); 6–10 times: 44 distinct value(s); 11+ times: 127 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_req_by`
- Type: `str`; missing: 13,115 (65.58%); distinct populated values: 1.
  - **Unique values and frequencies** (1 distinct populated values; 13,115 missing):
    - Literal values withheld. Frequency-of-frequency summary: 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_req_clm_status`
- Type: `str`; missing: 1,963 (9.81%); distinct populated values: 8.
  - **Unique values and frequencies** (8 nonblank distinct; missing 1963):
    - `T`: 9076; `S`: 5169; (blank / missing): 1963; `V`: 1126; ` `: 1023; `A`: 805; `P`: 470; `I`: 352; `E`: 16

##### `batch_init_date`
- Type: `datetime64[us]`; missing: 16,768 (83.84%); distinct populated values: 261.
- Date range: 2024-04-24 through 2024-08-31; 261 distinct timestamps/dates.
  - **Unique values and frequencies** (261 distinct populated values; 16,768 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 39 distinct value(s); twice: 16 distinct value(s); 3–5 times: 35 distinct value(s); 6–10 times: 42 distinct value(s); 11+ times: 129 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_init_by`
- Type: `str`; missing: 16,768 (83.84%); distinct populated values: 1.
  - **Unique values and frequencies** (1 distinct populated values; 16,768 missing):
    - Literal values withheld. Frequency-of-frequency summary: 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_trans_date`
- Type: `datetime64[us]`; missing: 13,296 (66.48%); distinct populated values: 165.
- Date range: 2024-04-24 through 2026-04-24; 165 distinct timestamps/dates.
  - **Unique values and frequencies** (165 distinct populated values; 13,296 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 26 distinct value(s); twice: 16 distinct value(s); 3–5 times: 20 distinct value(s); 6–10 times: 10 distinct value(s); 11+ times: 93 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_trans_by`
- Type: `str`; missing: 13,296 (66.48%); distinct populated values: 3.
  - **Unique values and frequencies** (3 distinct populated values; 13,296 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 1 distinct value(s); 11+ times: 2 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `batch_trnx_ref_no`
- Type: `float64`; missing: 13,330 (66.65%); distinct populated values: 162.
- Numeric summary omitted because this identifier-like field is not a quantitative measure.
  - **Unique values and frequencies** (162 distinct populated values; 13,330 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 24 distinct value(s); twice: 15 distinct value(s); 3–5 times: 20 distinct value(s); 6–10 times: 10 distinct value(s); 11+ times: 93 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `scheme_turn`
- Type: `float64`; missing: 11,217 (56.08%); distinct populated values: 5.
- Numeric statistics: min 0; max 4; mean 0.913810770807; total 8026.
  - **Unique values and frequencies** (5 nonblank distinct; missing 11217):
    - (blank / missing): 11217; `1.0`: 6468; `0.0`: 1618; `2.0`: 538; `3.0`: 154; `4.0`: 5

##### `processed_dates`
- Type: `str`; missing: 12,455 (62.28%); distinct populated values: 2,481.
  - **Unique values and frequencies** (2,481 distinct populated values; 12,455 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 2,337 distinct value(s); twice: 16 distinct value(s); 3–5 times: 27 distinct value(s); 6–10 times: 15 distinct value(s); 11+ times: 86 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `processed_remarks`
- Type: `str`; missing: 10,392 (51.96%); distinct populated values: 9,573.
  - **Unique values and frequencies** (9,573 distinct populated values; 10,392 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 9,567 distinct value(s); twice: 2 distinct value(s); 3–5 times: 1 distinct value(s); 6–10 times: 2 distinct value(s); 11+ times: 1 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.
##### `bdrn_number`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 1.
- Numeric statistics: min 0; max 0; mean 0; total 0.
  - **Unique values and frequencies** (1 nonblank distinct; missing 0):
    - `0`: 20000

##### `beneficiary_name`
- Type: `str`; missing: 16,720 (83.60%); distinct populated values: 2,955.
  - **Unique values and frequencies** (2,955 distinct populated values; 16,720 missing):
    - Literal values withheld. Frequency-of-frequency summary: once: 2,701 distinct value(s); twice: 209 distinct value(s); 3–5 times: 41 distinct value(s); 6–10 times: 4 distinct value(s). Individual value-to-frequency pairs are omitted to prevent disclosure.

### SubScheme

- **Rows:** 26; **columns:** 6; **exact duplicate records:** 0 (0.00% of rows).
- **Completely empty columns:** `rate`

| Column | Inferred data type | Nonmissing | Missing | Missing % | Distinct nonmissing | Profile / values |
|---|---|---:|---:|---:|---:|---|
| `scheme_code` | `int64` | 26 | 0 | 0.00% | 14 | Numeric / coded numeric |
| `subscheme_code` | `int64` | 26 | 0 | 0.00% | 6 | Numeric / coded numeric |
| `subscheme_desc` | `str` | 26 | 0 | 0.00% | 25 | Categorical |
| `amount` | `float64` | 18 | 8 | 30.77% | 7 | Numeric / coded numeric |
| `rate` | `float64` | 0 | 26 | 100.00% | 0 | Numeric / coded numeric |
| `relation_code` | `float64` | 6 | 20 | 76.92% | 2 | Numeric / coded numeric |

#### Column-level profiles

##### `scheme_code`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 14.
- Numeric statistics: min 1; max 15; mean 6.73076923077; total 175.
  - **Unique values and frequencies** (14 nonblank distinct; missing 0):
    - `4`: 6; `2`: 4; `9`: 3; `10`: 2; `15`: 2; `1`: 1; `3`: 1; `5`: 1; `6`: 1; `7`: 1; `8`: 1; `11`: 1; `12`: 1; `13`: 1

##### `subscheme_code`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 6.
- Numeric statistics: min 1; max 6; mean 2; total 52.
  - **Unique values and frequencies** (6 nonblank distinct; missing 0):
    - `1`: 14; `2`: 5; `3`: 3; `4`: 2; `5`: 1; `6`: 1

##### `subscheme_desc`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 25.
  - **Unique values and frequencies** (25 nonblank distinct; missing 0):
    - `Setwin OFFLINE Training for Workers/Worker Dependents`: 2; `Fatall Accident Relief(Accidental Death)`: 1; `Total Permanent Disability`: 1; `50% & above Partial Permanent`: 1; `26% to 49% Partial Permanent Disability`: 1; `Up to 25% Partial Permanent Disability`: 1; `Natural Death`: 1; `1st Maternity benefit for wife or self`: 1; `2nd  Maternity benefit for wife or self`: 1; `1st Maternity Benefit for First Daughter`: 1; `2nd  Maternity Benefit for First Daughter`: 1; `1st Maternity Benefit for Second Daughter`: 1; `2nd  Maternity Benefit for Second Daughter`: 1; `15 Days Recognition Of Prior Learning(R.P.L)`: 1; `15 Days Residential Skill Upgradation Training`: 1; `Unemployed Girls,Widowed,Divorced and Desarted Daughters/Spouse`: 1; `Unemployed Youth of dependents`: 1; `Marriage Gift for First Daughter`: 1; `Marriage Gift for Second Daughter`: 1; `Marriage Gift for unmarried women worker`: 1; `Setwin Online Training for Workers/Worker Dependents`: 1; `Loss of earning during medical treatment`: 1; `Sanction of Artifical Limbs`: 1; `APPC Online Training for Workers/Worker Dependents`: 1; `Acquiring of New Skills & Upgradation of existing Skills`: 1

##### `amount`
- Type: `float64`; missing: 8 (30.77%); distinct populated values: 7.
- Numeric statistics: min 0; max 600000; mean 141127.777778; total 2540300.
  - **Unique values and frequencies** (7 nonblank distinct; missing 8):
    - `20000.0`: 9; (blank / missing): 8; `400000.0`: 3; `0.0`: 2; `600000.0`: 1; `500000.0`: 1; `60000.0`: 1; `300.0`: 1

##### `rate`
- Type: `float64`; missing: 26 (100.00%); distinct populated values: 0.
- Completely empty; no distribution or summary statistics available.

##### `relation_code`
- Type: `float64`; missing: 20 (76.92%); distinct populated values: 2.
- Numeric statistics: min 2; max 4; mean 3.33333333333; total 20.
  - **Unique values and frequencies** (2 nonblank distinct; missing 20):
    - (blank / missing): 20; `4.0`: 4; `2.0`: 2

### Scheme

- **Rows:** 13; **columns:** 3; **exact duplicate records:** 0 (0.00% of rows).
- **Completely empty columns:** None.

| Column | Inferred data type | Nonmissing | Missing | Missing % | Distinct nonmissing | Profile / values |
|---|---|---:|---:|---:|---:|---|
| `scheme_code` | `int64` | 13 | 0 | 0.00% | 13 | Numeric / coded numeric |
| `scheme_desc` | `str` | 13 | 0 | 0.00% | 13 | Categorical |
| `scheme_type` | `str` | 13 | 0 | 0.00% | 4 | Categorical |

#### Column-level profiles

##### `scheme_code`
- Type: `int64`; missing: 0 (0.00%); distinct populated values: 13.
- Numeric statistics: min 1; max 15; mean 7.30769230769; total 95.
  - **Unique values and frequencies** (13 nonblank distinct; missing 0):
    - `1`: 1; `2`: 1; `3`: 1; `4`: 1; `5`: 1; `6`: 1; `7`: 1; `8`: 1; `9`: 1; `10`: 1; `12`: 1; `13`: 1; `15`: 1

##### `scheme_desc`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 13.
  - **Unique values and frequencies** (13 nonblank distinct; missing 0):
    - `Accidental Death & Funeral Expenses`: 1; `Disability`: 1; `Natural Death & Funeral Expenses`: 1; `Maternity Benefit`: 1; `15 Days Recognition Of Prior Learning(R.P.L)`: 1; `15 Days Residential Skill Upgradation Training Prog.`: 1; `90 days Non-Resdential Skill Devlopment Training Prog.`: 1; `90 days Residential Skill Upgradation Training Programme`: 1; `Marriage Gift`: 1; `Setwin Online Training`: 1; `Application for Claiming of Distress relief`: 1; `Sanction of Artifical Limbs`: 1; `APPC Training Program`: 1

##### `scheme_type`
- Type: `str`; missing: 0 (0.00%); distinct populated values: 4.
  - **Unique values and frequencies** (4 nonblank distinct; missing 0):
    - `WELFARE`: 7; `NAC`: 4; `SETWIN`: 1; `APC`: 1

## Cross-worksheet relationships and key candidates

- `Worker_scheme_data.scheme_code` ↔ `Scheme.scheme_code`: candidate many-to-one relationship; validate code coverage below.
- (`Worker_scheme_data.scheme_code`, `Worker_scheme_data.subscheme_code`) ↔ (`SubScheme.scheme_code`, `SubScheme.subscheme_code`): candidate composite many-to-one relationship.
- `Scheme.scheme_code` and the composite (`SubScheme.scheme_code`, `SubScheme.subscheme_code`) are candidate lookup keys, subject to uniqueness and unmatched-code checks. `worker_id`, `application_no`, and `trno` are candidate transaction identifiers, but repeated worker ids may be legitimate and no key semantics are assumed.
- SubScheme composite key check: unique=True; duplicate composite-key rows=0.
- Scheme key check: `scheme_code` unique=True; values=1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 15.
- Observed `Worker_scheme_data.scheme_code` values absent from `Scheme`: None.
- Distinct worker scheme/subscheme pairs: 16; pairs absent from `SubScheme`: 0; examples: [].

## Sensitive information requiring protection

The transaction sheet contains direct or indirect sensitive data. Treat the workbook and any derived exports as restricted access, encrypt at rest/in transit, minimize copies, apply role-based access and retention controls, and avoid exposing raw data in dashboard tables or logs. Fields of concern include: Aadhaar-like identifiers (`beneficiary_aadhar`, `worker_aadhar`), mobile (`applicant_mobile`), personal names (`beneficiary_name`, names embedded in `claim_data_details`/`beneficiary_details`), bank/payment data (`dept_accno`, `ifsc_code`, instrument/payment references, bank/branch fields), beneficiary UUID/hash identifiers, application/worker/transaction IDs, approval and processing audit fields, and potentially sensitive free-text remarks/messages/claim data. Hashes and UUIDs remain linkable identifiers and should not be considered anonymized.

## Data quality issues and inconsistencies

- `Worker_scheme_data` has 3 completely empty column(s): `bank_name`, `branch_name`, `screeningcommittesignfile`.
- `Worker_scheme_data` has fields at least 50% missing: `mode_payment` (96.8%), `payment_receipt` (66.5%), `verified_date` (99.8%), `instrument_no` (96.8%), `payment_date` (96.8%), `beneficiary_details` (99.9%), `worker_sha1` (67.3%), `beneficiary_sha1` (67.3%), `batch_reqid` (56.2%), `batch_req_date` (64.1%), `batch_req_by` (65.6%), `batch_init_date` (83.8%), `batch_init_by` (83.8%), `batch_trans_date` (66.5%), `batch_trans_by` (66.5%), `batch_trnx_ref_no` (66.6%), `scheme_turn` (56.1%), `processed_dates` (62.3%), `processed_remarks` (52.0%), `beneficiary_name` (83.6%).
- `SubScheme` has 1 completely empty column(s): `rate`.
- `SubScheme` has fields at least 50% missing: `relation_code` (76.9%).
- Dates and amounts appear in multiple lifecycle fields; distinguish applied, incident, verification, approval, payment, and batch processing timestamps before analytics. Some fields have different missingness and may be populated only for certain workflow stages.
- Excel/pandas inferred types can lose leading zeros or treat identifiers as numbers (e.g. `applicant_mobile` inferred as float; `batch_trnx_ref_no`/`scheme_turn` and several all-empty fields also numeric). Preserve identifiers as text in downstream ingestion and validate source formatting.
- `claim_data_details`, `processed_dates`, `processed_remarks`, `sms_message`, and beneficiary details contain serialized or free-text payloads, not clean atomic dimensions; do not chart them as categories without a separate parsing/data dictionary.
- SubScheme.scheme_code contains code 11, which is absent from Scheme.scheme_code; no worker-sheet scheme codes or worker scheme/subscheme pairs are unmatched. This may reflect a retired or missing lookup entry; its meaning is unknown.
- Status, scheme, district, and other codes should remain raw values until a codebook is supplied. The spelling `screening_committe` and `screeningcommittesignfile` may be source naming inconsistencies; preserve source headers until confirmed.

## Dashboard field analysis

| Dashboard use | Candidate fields | Notes |
|---|---|---|
| KPI cards | `worker_id`, `application_no`, `amount`, `benefit_status`, `scheme_code`, `subscheme_code`, `date_payment`, `applied_date`, `approved_date` | Use distinct applications/workers and amounts with explicit date/status definitions; avoid summing amounts across non-payment stages. |
| Dropdown filters | `scheme_code`, `subscheme_code`, `reg_year`, `distcode`, `station`, `alocode`, `benefit_status`, `mode_payment`, `scheme_turn`, `created_by` | Scheme labels can join to `Scheme` and `SubScheme` after code coverage is resolved; other codes/labels need definitions. |
| Date-range filters | `applied_date`, `incident_date`, `verified_date`, `approved_date`, `date_payment`, `payment_date`, `created_dt`, `modified_dt`, `forwarded_dt`, `batch_req_date`, `batch_init_date`, `batch_trans_date` | Use one clearly named event date per analysis; avoid mixing dates with different workflow meanings. |
| Line charts | Date fields above with application counts, distinct workers, approved counts, paid counts, and `amount` | Aggregate by month/quarter/year only after event date and status semantics are confirmed. |
| Bar charts | `scheme_code`, `subscheme_code`, `distcode`, `station`, `reg_year`, `benefit_status`, `mode_payment`, `alocode` | Counts and sums may be compared; coded values remain uninterpreted. |
| Donut charts | `benefit_status`, `mode_payment`, `scheme_code`, `scheme_type` | Best for small category sets; label scheme lookup categories from source only. |
| Geographic visualisations | `distcode`, `station`, `alocode` | No coordinates or confirmed district names observed in the inventory; a trusted geography code map/geojson is needed. |
| Financial analytics | `amount`, `SubScheme.amount`, `SubScheme.rate`, `scheme_code`, `subscheme_code`, event dates, `benefit_status` | `rate` is empty in SubScheme; amount semantics and whether values are requested/approved/paid require clarification. |
| Payment analytics | `amount`, `mode_payment`, `date_payment`, `payment_date`, `instrument_no`, `department_bank_name`, `department_bank_branch_name`, `ifsc_code`, `benefit_status` | Bank/account/instrument fields are sensitive; expose only aggregated/necessary attributes. |
| Application and approval analytics | `application_no`, `applied_date`, `claim_verification`, `verified_date`, `approved_date`, `benefit_status`, `acl_code`, `dcl_code`, `screening_committe`, `proceeding_go` | Need a codebook and lifecycle definitions; status codes are not interpreted. |
| Detailed tables | `application_no`, `worker_id`, scheme/subscheme codes, `distcode`, `station`, dates, `amount`, `benefit_status` | Mask identifiers and exclude Aadhaar, phone, bank details, free text by default; apply row-level access. |
| Scheme/sub-scheme analytics | `scheme_code`, `subscheme_code`, joined `scheme_desc`, `subscheme_desc`, `SubScheme.amount`, `rate`, `relation_code` | Composite code pair is the likely sub-scheme join. Lookup coverage and duplicate keys require resolution. |

## Potential dashboard visualisations

- KPI cards: distinct applications, distinct workers, approved/paid record counts (after defining status), total payment amount, average payment amount, and approval/payment rates if denominators and workflow meanings are confirmed.
- Time series: applications by applied date; approvals by approval date; payments/amount by payment date. Keep separate series and label each event date.
- Ranked bars: application count/amount by scheme, sub-scheme, district code, station, registration year, or status code.
- Composition charts: status, scheme type, or payment mode distributions when category counts are manageable.
- Map: district/station aggregation after supplying a verified geography lookup; do not geocode unverified codes by guess.
- Financial/payment views: amount distribution, totals and averages by scheme/sub-scheme, date, payment mode, and geography, with explicit inclusion rules.
- Application funnel: applied → verified → approved → paid using documented status transitions and dates; the workbook has candidate fields but does not establish the exact transition semantics.

## Questions requiring clarification

- What do `benefit_status`, `claim_verification`, `scheme_turn`, `mode_payment`, `alocode`, `distcode`, `acl_code`, `dcl_code`, `relation_code`, and batch status codes mean? Please provide authoritative codebooks.
- Which field is the authoritative application key, worker key, transaction/payment key, and scheme/sub-scheme key? Can repeated values be expected?
- What are the precise meanings of `amount`, `date_payment`, and `payment_date`; which represents approved versus actually disbursed amounts and dates?
- Which event/date should drive the default dashboard period and each time-series/funnel stage?
- Can `station` or `distcode` be mapped to named districts and geographic boundaries? Please provide an authoritative lookup.
- Are `Worker_scheme_data`, `Scheme`, and `SubScheme` complete for the same time period, and how should unmatched codes be handled?
- Should personal identifiers, bank/payment attributes, beneficiary names, and case remarks be excluded, masked, or available only to authorized users? What access and retention rules apply?
- Are empty fields legacy/inapplicable, or should they be populated? What timezone applies to stored timestamps?

## Limitations

This is a read-only profiling audit, not a validation against an external codebook or source system. Type inference reflects the workbook values visible to pandas and may not match Excel cell formats. Frequencies for sensitive/high-cardinality fields are privacy/volume-limited as described above. No values were normalized, corrected, or written back to the workbook.

