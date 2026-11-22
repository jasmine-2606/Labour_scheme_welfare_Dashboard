# Data Mapping and Dashboard Plan

## Scope and conventions

- Sources: `data/original/SchemeData.xlsx`, `docs/EXCEL_DATA_AUDIT.md`, `docs/DJANGO_MODEL_DESIGN.md`, and the validated implementation in `backend/welfare/models.py` / `backend/welfare/migrations/0001_initial.py`. No workbook records have been imported, and no APIs or serializers have been created.
- The workbook has three worksheets, 73 columns total: `Worker_scheme_data` (64), `SubScheme` (6), and `Scheme` (3). Source types below are inferred by pandas/openpyxl and may differ from Excel cell formatting.
- Coded values remain raw until authoritative codebooks are supplied. Purposes and uses are provisional where meanings are unknown.
- “Sensitive” includes direct personal data, financial data, linkable identifiers, staff identifiers, and free text that may contain personal information. Public analytics should expose approved aggregates only.

## 1. Complete column mapping

Each row maps one source column to its implemented model field and actual Django type/options. `scheme_code` and `subscheme_code` remain raw source fields; their separate nullable relationship fields are listed below and do not replace the source values. “Aggregate only” means no beneficiary-level values should be sent to public clients.

### `Worker_scheme_data` → implemented `WorkerSchemeRecord`

| Source column | Observed type | Purpose / dashboard usage | Implemented Django field | Sensitive? / display rule |
|---|---|---|---|---|
| `worker_id` | str | Worker identifier; distinct-worker KPI only | `CharField(max_length=64)` | Yes; aggregate only, mask in authorized detail |
| `application_no` | str | Application reference; counts and restricted lookup | `CharField(max_length=64)` | Yes; aggregate only, masked/restricted detail |
| `scheme_code` | int64 | Scheme filter/grouping; join using separate resolved relation | `IntegerField(db_index=True); raw source code; optional scheme FK (null=True, blank=True, on_delete=PROTECT)` | No; raw code/source label only |
| `subscheme_code` | int64 | Sub-scheme filter/grouping within scheme | `IntegerField(db_index=True); raw source code; optional sub_scheme FK by code pair (null=True, blank=True, on_delete=PROTECT)` | No; raw code/source label only |
| `amount` | float64 | Financial KPIs/charts after amount semantics confirmed | `DecimalField(max_digits=14, decimal_places=2, null=True, blank=True)` | Financial; aggregated only |
| `mode_payment` | object | Payment-mode filter and aggregate | `CharField(max_length=32, null=True, blank=True)` | Code unresolved; aggregate raw category |
| `bank_name` | float64, all empty | No use until populated/defined | `TextField(null=True, blank=True)` | Financial; do not display |
| `branch_name` | float64, all empty | No use until populated/defined | `TextField(null=True, blank=True)` | Financial; do not display |
| `station` | object | Location filter; grouped charts/map after normalization | `CharField(max_length=255)` | Potentially identifying; aggregate only |
| `payment_receipt` | object | Payment reconciliation | `CharField(max_length=255, null=True, blank=True)` | Financial/identifier; restricted only |
| `alocode` | str | Optional filter/grouping after codebook | `CharField(max_length=32)` | Code meaning unknown; aggregate raw code |
| `date_payment` | datetime64[us] | Payment date filter/trend after definition | `DateTimeField(null=True, blank=True)` | No; aggregate only |
| `dept_accno` | object | No public use; reconciliation only | `CharField(max_length=64, null=True, blank=True)` | Financial; restricted, never expose |
| `reg_year` | int64 | Year filter/grouping | `PositiveSmallIntegerField()` | No; display/aggregate |
| `benefit_status` | int64 | Status filter/counts; funnel only after codebook | `IntegerField(db_index=True)` | Unknown code; aggregate raw value only |
| `trno` | int64 | Internal reconciliation identifier; not unique | `CharField(max_length=64)` | Identifier; do not expose |
| `claim_data_details` | str | Serialized claim payload; parse only with schema | `TextField()` | PII/free text likely; never public |
| `remark` | object | Secured case review only; not public analytics | `TextField(null=True, blank=True)` | Potentially sensitive; never public |
| `claim_verification` | str | Application analytics/filter after definition | `TextField(null=True, blank=True)` | Unknown/serialized content; aggregate raw value |
| `acl_code` | str | Internal aggregate/filter after codebook | `CharField(max_length=64, null=True, blank=True)` | Potentially identifying; aggregate only |
| `dcl_code` | str | Internal aggregate/filter after codebook | `CharField(max_length=64, null=True, blank=True)` | Potentially identifying; aggregate only |
| `verified_date` | datetime64[us] | Verification trend after lifecycle confirmation | `DateTimeField(null=True, blank=True)` | No; aggregate only; 99.78% missing |
| `approved_date` | datetime64[us] | Approval date-range/time series after confirmation | `DateTimeField(null=True, blank=True)` | No; aggregate only |
| `screening_committe` | str | Meaning/format unknown; internal aggregate if clarified | `TextField(null=True, blank=True)` | Potential staff identity; no names in public UI |
| `instrument_no` | object | Payment reconciliation for authorized users | `CharField(max_length=128, null=True, blank=True)` | Financial identifier; restricted only |
| `payment_date` | datetime64[us] | Payment trend after resolving distinction from date_payment | `DateField(null=True, blank=True)` | No; aggregate only |
| `department_bank_name` | object | Optional bank-level payment aggregate | `CharField(max_length=255, null=True, blank=True)` | Financial; aggregate/restricted only |
| `department_bank_branch_name` | str | Optional internal payment aggregate | `CharField(max_length=255, null=True, blank=True)` | Financial; aggregate/restricted only |
| `ifsc_code` | object | No routine public analytics | `CharField(max_length=16, null=True, blank=True)` | Financial/linkable; never public |
| `dcl_remark` | object | Secured case review only | `TextField(null=True, blank=True)` | Potentially sensitive free text; never public |
| `applied_date` | datetime64[us] | Application trend; candidate default date filter | `DateField()` | No; aggregate only; confirm timezone |
| `screeningcommittesignfile` | float64, all empty | No use until populated/defined | `TextField(null=True, blank=True)` | Potential document reference; do not display |
| `incident_date` | datetime64[us] | Incident cohort/date analytics if approved | `DateField(null=True, blank=True)` | Sensitive context; aggregate only |
| `distcode` | int64 | District dropdown/chart/map after lookup | `IntegerField(db_index=True)` | Code unresolved; raw code until mapping |
| `proceeding_go` | object | Meaning unknown; administrative aggregate after review | `TextField(null=True, blank=True)` | Potentially sensitive; restricted/aggregate |
| `created_dt` | datetime64[us] | Record freshness/creation trend | `DateTimeField()` | Operational metadata; aggregate only |
| `created_by` | str | Internal audit only | `CharField(max_length=64, null=True, blank=True)` | Staff identifier; never public |
| `modified_dt` | datetime64[us] | Data freshness/audit trend | `DateTimeField(null=True, blank=True)` | Operational metadata; aggregate only |
| `modified_by` | str | Internal audit only | `CharField(max_length=64, null=True, blank=True)` | Staff identifier; never public |
| `applicant_mobile` | float64 | No public use; preserve as text | `CharField(max_length=32, null=True, blank=True)` | Direct personal data; never expose |
| `beneficiary_aadhar` | object | No public use | `CharField(max_length=32, null=True, blank=True)` | Highly sensitive identifier; restricted/tokenize |
| `sms_status` | str | Delivery diagnostics only after parsing | `TextField(null=True, blank=True)` | Potentially sensitive; aggregate only |
| `sms_message` | str | No public use; sanitized delivery diagnostics only | `TextField(null=True, blank=True)` | Personal/free text; never public |
| `worker_aadhar` | object | No public use | `CharField(max_length=32, null=True, blank=True)` | Highly sensitive identifier; restricted/tokenize |
| `forwarded_by` | str | Internal workflow aggregate only | `CharField(max_length=64, null=True, blank=True)` | Staff identifier; no public display |
| `forwarded_dt` | datetime64[us] | Workflow trend after event definition | `DateTimeField(null=True, blank=True)` | Operational metadata; aggregate only |
| `beneficiary_uuid` | object | No public use | `CharField(max_length=128)` | Sensitive/linkable; restricted/tokenize |
| `beneficiary_details` | str | No direct dashboard use | `TextField(null=True, blank=True)` | Personal payload; restricted only |
| `worker_sha1` | str | No public use | `CharField(max_length=128, null=True, blank=True)` | Linkable pseudonymous ID; restricted |
| `beneficiary_sha1` | str | No public use | `CharField(max_length=128, null=True, blank=True)` | Linkable pseudonymous ID; restricted |
| `batch_reqid` | str | Internal batch reconciliation | `CharField(max_length=128, null=True, blank=True)` | Operational/payment identifier; restricted |
| `batch_req_date` | datetime64[us] | Batch timeline after workflow definition | `DateTimeField(null=True, blank=True)` | Operational metadata; aggregate only |
| `batch_req_by` | str | Internal audit only | `CharField(max_length=64, null=True, blank=True)` | Staff/system ID; restricted |
| `batch_req_clm_status` | str | Internal status aggregation after codebook | `CharField(max_length=64, null=True, blank=True)` | Unknown code; aggregate raw value |
| `batch_init_date` | datetime64[us] | Batch timeline after definition | `DateTimeField(null=True, blank=True)` | Operational metadata; aggregate only |
| `batch_init_by` | str | Internal audit only | `CharField(max_length=64, null=True, blank=True)` | Staff/system ID; restricted |
| `batch_trans_date` | datetime64[us] | Payment processing timeline after definition | `DateTimeField(null=True, blank=True)` | Operational metadata; aggregate only |
| `batch_trans_by` | str | Internal audit after clarification | `CharField(max_length=64, null=True, blank=True)` | Staff/system ID; restricted |
| `batch_trnx_ref_no` | float64 | Payment reconciliation; store as text | `CharField(max_length=128, null=True, blank=True)` | Financial identifier; never public |
| `scheme_turn` | float64 | Potential filter only after codebook | `IntegerField(null=True, blank=True)` | Meaning unknown; raw aggregate only |
| `processed_dates` | str | Serialized timeline; parse only with contract | `TextField(null=True, blank=True)` | Operational/linkable payload; never expose raw |
| `processed_remarks` | str | Secured workflow review after sanitization | `TextField(null=True, blank=True)` | Sensitive free text; never public |
| `bdrn_number` | int64, constant 0 | Exclude from analytics until explained | `IntegerField()` | Unknown; do not display |
| `beneficiary_name` | str | No public use; authorized case view only if required | `CharField(max_length=255, null=True, blank=True)` | Direct personal data; never public |

### `SubScheme` → implemented `SubScheme`

| Source column | Observed type | Purpose / dashboard usage | Implemented Django field | Sensitive? / display rule |
|---|---|---|---|---|
| `scheme_code` | int64 | Parent scheme join candidate; code 11 is unmatched | `IntegerField(db_index=True); raw source code; optional scheme FK (null=True, blank=True, on_delete=PROTECT)` | No; flag unmatched code |
| `subscheme_code` | int64 | Sub-scheme code and composite lookup key | `IntegerField()` | No; raw code or confirmed label |
| `subscheme_desc` | str | Filter labels, chart labels, details | `CharField(max_length=255)` | No; preserve source wording pending review |
| `amount` | float64 | Reference amount comparison after meaning confirmed | `DecimalField(max_digits=14, decimal_places=2, null=True, blank=True)` | Financial; reference/aggregate only |
| `rate` | float64, all empty | No use until populated/defined | `DecimalField(max_digits=14, decimal_places=2, null=True, blank=True)` | Financial/unknown; do not display |
| `relation_code` | float64 | No use until codebook; 76.92% missing | `IntegerField(null=True, blank=True)` | Meaning unknown; raw aggregate only |

### `Scheme` → implemented `Scheme`

| Source column | Observed type | Purpose / dashboard usage | Implemented Django field | Sensitive? / display rule |
|---|---|---|---|---|
| `scheme_code` | int64 | Scheme business key and join | `IntegerField(unique=True)` | No; display with source label |
| `scheme_desc` | str | Scheme filter and chart/table label | `CharField(max_length=255)` | No; display source wording |
| `scheme_type` | str | Optional filter and composition chart | `CharField(max_length=64)` | No; display raw category |

### Source missingness reference

Missing counts/percentages are from the audit; empty means every row was blank. This informs nullable-field planning.

| Sheet | Column | Missing | Missing % |
|---|---|---:|---:|
| `Worker_scheme_data` | `amount` | 3,261 | 16.30% |
| `Worker_scheme_data` | `mode_payment` | 19,361 | 96.80% |
| `Worker_scheme_data` | `bank_name` | 20,000 | 100.00% |
| `Worker_scheme_data` | `branch_name` | 20,000 | 100.00% |
| `Worker_scheme_data` | `payment_receipt` | 13,292 | 66.46% |
| `Worker_scheme_data` | `date_payment` | 3,261 | 16.30% |
| `Worker_scheme_data` | `dept_accno` | 3,246 | 16.23% |
| `Worker_scheme_data` | `remark` | 2,873 | 14.37% |
| `Worker_scheme_data` | `claim_verification` | 1,839 | 9.20% |
| `Worker_scheme_data` | `acl_code` | 2,423 | 12.12% |
| `Worker_scheme_data` | `dcl_code` | 1,813 | 9.06% |
| `Worker_scheme_data` | `verified_date` | 19,955 | 99.78% |
| `Worker_scheme_data` | `approved_date` | 1,891 | 9.46% |
| `Worker_scheme_data` | `screening_committe` | 1,932 | 9.66% |
| `Worker_scheme_data` | `instrument_no` | 19,359 | 96.80% |
| `Worker_scheme_data` | `payment_date` | 19,359 | 96.80% |
| `Worker_scheme_data` | `department_bank_name` | 3,330 | 16.65% |
| `Worker_scheme_data` | `department_bank_branch_name` | 3,330 | 16.65% |
| `Worker_scheme_data` | `ifsc_code` | 3,247 | 16.23% |
| `Worker_scheme_data` | `dcl_remark` | 1,824 | 9.12% |
| `Worker_scheme_data` | `screeningcommittesignfile` | 20,000 | 100.00% |
| `Worker_scheme_data` | `incident_date` | 1 | 0.01% |
| `Worker_scheme_data` | `proceeding_go` | 2,247 | 11.24% |
| `Worker_scheme_data` | `modified_dt` | 2 | 0.01% |
| `Worker_scheme_data` | `modified_by` | 1 | 0.01% |
| `Worker_scheme_data` | `applicant_mobile` | 2 | 0.01% |
| `Worker_scheme_data` | `beneficiary_aadhar` | 1,456 | 7.28% |
| `Worker_scheme_data` | `sms_status` | 82 | 0.41% |
| `Worker_scheme_data` | `sms_message` | 897 | 4.49% |
| `Worker_scheme_data` | `worker_aadhar` | 1,468 | 7.34% |
| `Worker_scheme_data` | `forwarded_by` | 5,015 | 25.07% |
| `Worker_scheme_data` | `forwarded_dt` | 5,015 | 25.07% |
| `Worker_scheme_data` | `beneficiary_details` | 19,976 | 99.88% |
| `Worker_scheme_data` | `worker_sha1` | 13,463 | 67.31% |
| `Worker_scheme_data` | `beneficiary_sha1` | 13,463 | 67.31% |
| `Worker_scheme_data` | `batch_reqid` | 11,240 | 56.20% |
| `Worker_scheme_data` | `batch_req_date` | 12,830 | 64.15% |
| `Worker_scheme_data` | `batch_req_by` | 13,115 | 65.58% |
| `Worker_scheme_data` | `batch_req_clm_status` | 1,963 | 9.81% |
| `Worker_scheme_data` | `batch_init_date` | 16,768 | 83.84% |
| `Worker_scheme_data` | `batch_init_by` | 16,768 | 83.84% |
| `Worker_scheme_data` | `batch_trans_date` | 13,296 | 66.48% |
| `Worker_scheme_data` | `batch_trans_by` | 13,296 | 66.48% |
| `Worker_scheme_data` | `batch_trnx_ref_no` | 13,330 | 66.65% |
| `Worker_scheme_data` | `scheme_turn` | 11,217 | 56.08% |
| `Worker_scheme_data` | `processed_dates` | 12,455 | 62.28% |
| `Worker_scheme_data` | `processed_remarks` | 10,392 | 51.96% |
| `Worker_scheme_data` | `beneficiary_name` | 16,720 | 83.60% |
| `SubScheme` | `amount` | 8 | 30.77% |
| `SubScheme` | `rate` | 26 | 100.00% |
| `SubScheme` | `relation_code` | 20 | 76.92% |

All other columns had zero missing values in the audit. There were no exact duplicate rows in any worksheet.

## 2. Database planning

### Proposed models

- **`Scheme`**: lookup for scheme code, description, and type. Use generated Django `id` as PK and make source `scheme_code` a unique business key after validation.
- **`SubScheme`**: lookup with generated PK, source `scheme_code` and `subscheme_code`, description, nullable amount/rate/relation code. Enforce a unique constraint on `(scheme_code, subscheme_code)`. Keep code 11 despite its orphan status; do not fabricate a parent.
- **`WorkerSchemeRecord`**: one source row per imported transaction-sheet row, with generated PK and all 64 source fields. Do not create a separate Worker entity until the identity key and row grain are known. Optional import batch/file/sheet/row lineage fields may be added when implementation is authorized.

### Keys and relationships

- **Primary keys:** generated `id` on all models. `Scheme.scheme_code` is unique in the source and a candidate natural/business key. `(SubScheme.scheme_code, SubScheme.subscheme_code)` is unique in the source and is the candidate composite business key.
- **Worker → Scheme:** candidate many-to-one on `WorkerSchemeRecord.scheme_code` → `Scheme.scheme_code`. All worker-sheet scheme codes matched Scheme in the audit. After validation, use a Django `ForeignKey` to the unique code (`to_field`) or use the Scheme PK while retaining the source code.
- **Worker → SubScheme:** candidate many-to-one on the pair `(scheme_code, subscheme_code)`. All 16 distinct worker pairs were present in SubScheme. Django has no standard composite FK; resolve the pair during import to an internal `SubScheme` FK, retain the source pair, and quarantine any unresolved row.
- **SubScheme → Scheme:** intended many-to-one, but `SubScheme.scheme_code=11` is absent from `Scheme`. No worker records use code 11; no worker pair is unmatched. Keep the raw code and flag it. Do not invent a missing Scheme row or enforce a mandatory FK until the data owner confirms whether the lookup is incomplete or code 11 is retired.
- **Candidate identifiers are not row keys:** `worker_id` and `application_no` each have 15,796 distinct values across 20,000 rows; `trno` has 16,207. All repeat. The repeated application semantics (history, installments, multiple claims, etc.) are unknown.

### Special field handling

- Preserve phone, Aadhaar-like values, account numbers, IFSC, payment references, UUIDs, hashes, and numeric-looking identifiers as text. `applicant_mobile` and `batch_trnx_ref_no` were inferred as floats and may lose formatting/leading zeros if treated numerically.
- Use decimal storage for financial values, not binary float. Confirm currency, scale, and whether `amount` means requested, sanctioned, or disbursed before calculations.
- Keep timestamps separate. Confirm timezone and the meaning of each lifecycle event before defining ranges or elapsed times.
- Keep coded values raw (`benefit_status`, `mode_payment`, `alocode`, `distcode`, ACL/DCL and batch codes, `scheme_turn`, `relation_code`) until authoritative codebooks arrive.
- Treat `claim_data_details`, `processed_dates`, `processed_remarks`, `sms_message`, and remarks/details as restricted payload/free text; do not parse without a documented schema.
- The four entirely empty columns are Worker `bank_name`, `branch_name`, `screeningcommittesignfile`, and SubScheme `rate`. Keep them in source/staging traceability but exclude them from the active UI until defined/populated.
- `bdrn_number` is always zero in the source. Retain it pending clarification; exclude it from KPIs and filters.
- Preserve original worksheet headers in an import/staging layer and map explicitly to normalized fields only after definitions and rules are approved.

## 3. Dashboard planning

### KPI cards

- Total applications: count distinct `application_no`; validate repeated-value semantics first.
- Distinct workers: count distinct `worker_id`, never display identities.
- Record/application counts by raw `benefit_status`; do not label approved/paid until a codebook exists.
- Total/average `amount` for an explicitly selected financial stage only; exclude nulls and never add transaction `amount` to lookup `SubScheme.amount`.
- Approval/payment counts and rates only after dates/statuses and denominators are defined.
- Data-quality counts for missing amount, payment mode, and selected lifecycle dates.

### Interactive filters

| Filter | Available fields | Planned behavior and limits |
|---|---|---|
| Scheme | `scheme_code` with `Scheme.scheme_desc` | Single/multi-select; preserve raw code and use only matched source labels. |
| Sub-scheme | `(scheme_code, subscheme_code)` with `SubScheme.subscheme_desc` | Cascades from Scheme; only show matching pairs; flag unresolved lookup values. |
| District | `distcode` | Raw code dropdown until authoritative code-to-name mapping is supplied. |
| Location/station | `station` | Filter raw strings initially; 431 distinct spellings need an approved normalization crosswalk. |
| Benefit status | `benefit_status` | Raw code filter; no inferred state names. |
| Payment mode | `mode_payment` | Raw code filter; 96.8% missing, with explicit “not recorded” option and coverage note. |
| Date range | Select a single event-date field (`applied_date`, `incident_date`, `verified_date`, `approved_date`, `date_payment`, `payment_date`, etc.) | Candidate default is `applied_date`, subject to owner confirmation. Display the selected event field; never mix lifecycle dates silently. |

Combine different selected dimensions using AND logic; multi-select within a dimension uses OR. Sub-scheme options cascade from Scheme. District and station may combine. A date range applies to one explicitly selected event field. Missing payment mode remains “not recorded,” not a fabricated code.

### Charts and analytics

#### Line charts

- Applications by `applied_date` (monthly/quarterly).
- Approvals by `approved_date`; verification counts by `verified_date` after lifecycle clarification (99.78% missing).
- Payments and aggregate amount by confirmed payment timestamp (`date_payment` or `payment_date`); do not combine until their meanings are reconciled.
- Batch processing series only for internal operations after batch date/status definitions.

#### Bar charts

- Application/record counts by scheme and sub-scheme using matched descriptions.
- Counts and aggregate amount by district code, station, registration year, raw benefit status, payment mode, and `alocode`.
- Sub-scheme reference amounts from `SubScheme.amount`, clearly separated from transaction `amount`.

#### Donut charts

- Raw benefit status, scheme type, scheme mix, and payment mode where category counts are manageable.
- Show missing payment mode separately; use raw codes until labels are supplied.

#### Geographic visualisations

- District map only after `distcode` is joined to authoritative names and boundaries.
- Station map only after resolving spelling variants and obtaining coordinates/boundaries.
- No coordinates or verified geographic lookup is present. `alocode` is undefined. Until those arrive, use ranked bars/tables by raw location/code, not a map.

#### Financial and payment analytics

- Transaction `amount`: totals, averages, distribution, and comparisons by scheme/sub-scheme/time/geography only after its lifecycle stage, currency, and units are defined.
- Compare transaction amount to `SubScheme.amount` only after basis and timing are confirmed; `SubScheme.rate` is empty.
- Payment volume/amount by confirmed date, mode, scheme, sub-scheme, and district. Track missing mode/receipt/instrument/date fields as internal quality/reconciliation metrics.
- Bank/account/IFSC/receipt/instrument/transaction references remain restricted. Never expose beneficiary-level financial rows publicly; consider a minimum aggregate cohort threshold.

#### Application and approval analytics

- Applications by applied date, status code, scheme/sub-scheme, district, and station.
- Verification and approval counts/elapsed times using applied, verified, and approved dates only after event semantics and missing-date handling are confirmed.
- Funnel stages (applied → verified → approved → paid) are provisional; transition meanings and payment fields need a codebook.

#### Detailed tables

- Public view: aggregate rows (scheme/sub-scheme, district/station, period, approved labels, counts, aggregate amount).
- Authorized case view may show masked application/worker references and approved minimum case fields with row-level authorization.
- Never expose Aadhaar, phone, beneficiary name, account/IFSC, receipt/instrument references, UUID/hash, claim payload, SMS text, or remarks in public tables.

## 4. Data validation and quality controls

### Observed issues

- No exact duplicate full rows in any worksheet. Worker sheet is 20,000×64; SubScheme 26×6; Scheme 13×3.
- Entirely empty: Worker `bank_name`, `branch_name`, `screeningcommittesignfile`; SubScheme `rate`.
- High missingness: Worker `mode_payment` 96.80%, `payment_receipt` 66.46%, `verified_date` 99.78%, `instrument_no`/`payment_date` 96.80%, `beneficiary_details` 99.88%, batch fields 51.96–83.84%, and `beneficiary_name` 83.60%. SubScheme `relation_code` 76.92% and `amount` 30.77% missing.
- Unknown/orphan code: SubScheme has `scheme_code=11`, absent from Scheme. No Worker scheme codes or observed Worker scheme/sub-scheme pairs are unmatched.
- Worker `worker_id`, `application_no`, and `trno` repeat; use a generated row PK. Scheme code and SubScheme composite pair are unique in the audited source.
- `station` has 431 distinct values and spelling variants; normalization needs an approved crosswalk. Numeric inference for identifier-like fields requires text preservation.
- Several lifecycle timestamps coexist. Their meanings and timezone need confirmation.
- Claim/processing fields appear serialized; SMS and remark fields are high-cardinality strings, not clean categories.
- Source headers `screening_committe` and `screeningcommittesignfile` may contain naming inconsistencies; preserve exact headers pending confirmation.

### Proposed import-time checks

- Check expected workbook sheets/headers, row counts, and types; preserve source version and row lineage.
- Resolve Scheme code and `(scheme_code, subscheme_code)` before creating relationships; quarantine unresolved values rather than assigning meanings.
- Enforce unique Scheme business code and SubScheme composite key; generated PK for each imported row.
- Validate identifier fields as strings and dates under an agreed timezone policy. Do not make nonnegative amount assumptions until approved.
- Measure missingness and row counts after import; keep null distinct from zero and empty string.
- Normalize station spellings only through a reviewed mapping; preserve original text.
- Exclude sensitive fields from public API responses, exports, logs, and browser payloads by default; use role access and masking for any case workflow.

## 5. Clarifications needed before implementation

- Codebooks for benefit/status, payment mode, district, ALO, ACL/DCL, scheme turn, relation, batch status, and all other coded fields.
- Source row grain and authoritative application/worker/transaction keys; expected meaning of repeated identifiers.
- Meaning, currency, and stage of `amount`; difference between `date_payment` and `payment_date`.
- Authoritative timezone and preferred default date field.
- Whether SubScheme code 11 is retired or the Scheme lookup is incomplete.
- District/station names and boundary/coordinate data; approved station spelling normalization.
- Whether empty fields are intentionally unused, legacy, or expected to be populated; definitions for `bdrn_number`, screening committee fields, and serialized payload formats.
- Public vs authorized user scope, privacy/retention rules, permitted aggregates, and minimum cohort size.

## Summary: proposed database and dashboard

**Database:** three conceptual models: `WorkerSchemeRecord` (one imported row, generated PK), `Scheme` (unique source scheme code), and `SubScheme` (unique source code pair). Link WorkerSchemeRecord to Scheme and SubScheme only after code/pair validation. Keep SubScheme code 11 flagged, without inventing a missing Scheme. Preserve identifiers as text and keep sensitive/payload data restricted.

**Dashboard:** aggregate KPIs; cascading scheme/sub-scheme filters; district, station, raw benefit-status, payment-mode, and explicit event-date filters; line charts for applications/approvals/payments; ranked bars and small-category donuts; maps only after authoritative geography mapping; carefully scoped financial/payment analytics; a provisional application funnel; and separate public aggregate versus authorized case-detail tables.

## Final read-only validation summary

Validation compared the source workbook headers with the three column-mapping tables in this document and reviewed the proposed database, privacy, and dashboard sections. No source workbook data was changed.

### Results

- **Column coverage:** 73/73 source columns mapped (Worker_scheme_data: 64/64, SubScheme: 6/6, Scheme: 3/3).
- **Missing, extra, or duplicate mappings:** none.
- **Worksheets:** all three source worksheets are represented.
- **Proposed model coverage:** all source columns map to `WorkerSchemeRecord`, `SubScheme`, or `Scheme`; the four empty source columns remain explicitly mapped as placeholders.
- **Keys and relationships:** generated row primary keys, candidate business keys, Scheme and SubScheme relationships, composite pair resolution, repeated worker/application/transaction identifiers, and the Django composite-FK limitation are documented.
- **Unmatched lookup:** `SubScheme.scheme_code=11` is explicitly flagged as absent from `Scheme`; no Worker scheme code or observed Worker scheme/sub-scheme pair was unmatched.
- **Sensitive fields:** personal, financial, linkable identifier, staff, and free-text fields are identified with display restrictions; public analytics are planned as aggregates.
- **Dashboard support:** KPI cards, filters, line/bar/donut charts, geographic views, financial/payment analytics, application/approval analytics, and detailed tables each have source fields documented.
- **Dashboard field token check:** all field tokens checked resolve to source columns or documented model/placeholder terms.

### Inconsistencies and caveats

- **Audit privacy issue corrected:** literal serialized values in `claim_data_details` and other sensitive identifiers, financial amounts, payloads, and event-timestamp frequency listings have been replaced with aggregate frequency-of-frequency summaries. Date ranges remain at date precision; numeric aggregate statistics and analytical findings remain. This mapping document contains no source record-level sensitive values.
- **Unresolved business definitions:** code meanings, duplicate application/worker/transaction semantics, amount stage/currency, date distinctions/timezone, district/location mapping, and the code 11 lookup issue still require owner confirmation; the document correctly leaves them unresolved.
- **No application implementation:** no Django code, models, or migrations were created.
