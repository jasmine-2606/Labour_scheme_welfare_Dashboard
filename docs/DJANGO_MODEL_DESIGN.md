# Django Model Design

## Scope

This document specifies a proposed Django 5.2.19 / SQLite schema from `data/original/SchemeData.xlsx`, `docs/EXCEL_DATA_AUDIT.md`, and `docs/DATA_MAPPING.md`. It is a design only: no `models.py`, migrations, import code, or workbook changes are made here.

The source has 3 sheets and 73 columns: `Worker_scheme_data` (20,000 rows / 64 columns), `Scheme` (13 / 3), and `SubScheme` (26 / 6). The mappings below account for each source column once. Observed types and missingness follow the audit. Proposed `CharField` lengths are initial capacity choices; verify against the source and anticipated future values before implementation.

## Proposed model structure

```mermaid
erDiagram
    SCHEME o|--o{ SUBSCHEME : "resolved scheme FK"
    SCHEME o|--o{ WORKERSCHEMERECORD : "resolved scheme FK"
    SUBSCHEME o|--o{ WORKERSCHEMERECORD : "resolved code-pair FK"
```

- **`Scheme`**: scheme lookup. Add a generated `BigAutoField` `id` primary key. `scheme_code` is a unique business key, not the physical PK.
- **`SubScheme`**: sub-scheme lookup. Add generated `BigAutoField` `id`. Keep the exact source `scheme_code` and `subscheme_code`; enforce `UniqueConstraint(fields=['scheme_code', 'subscheme_code'], ...)`. Include an optional `scheme` FK for resolved parent rows.
- **`WorkerSchemeRecord`**: one row from `Worker_scheme_data`; generated `BigAutoField` `id` primary key. Do not use `worker_id`, `application_no`, or `trno` as PKs: each repeats in the source. No separate Worker model is justified by the supplied key evidence.

### Relationship and source-code decisions

- `SubScheme.scheme` is a nullable FK to `Scheme` with `on_delete=PROTECT`. Keep `SubScheme.scheme_code` as the raw imported integer as well. For codes present in `Scheme`, populate the FK and verify that its `scheme_code` equals the raw code. For source code `11`, leave `scheme` null and flag it as unresolved. **Do not create a placeholder Scheme or infer a relationship.** The source has one SubScheme lookup row using code 11, no Scheme row with code 11, and no Worker row/pair using that code.
- `WorkerSchemeRecord.scheme` is a nullable FK to `Scheme`; keep the source `scheme_code` as a required integer field. Resolve by exact code. All Worker scheme codes currently match `Scheme`; nullability lets a future import retain an unmatched raw code without inventing a parent, while validation flags it.
- `WorkerSchemeRecord.sub_scheme` is a nullable FK to `SubScheme`; keep the source `subscheme_code` integer and `scheme_code`. Resolve using the **pair** `(scheme_code, subscheme_code)`, not `subscheme_code` alone. All 16 distinct pairs in the current Worker sheet match a SubScheme row. Where resolved, verify that the FK row matches both raw codes. Django has no ordinary two-column FK; enforce pair consistency during import/model validation and preserve both source codes.
- Use `on_delete=PROTECT` for lookup FKs so referenced source records cannot be removed accidentally. A null relation means “unresolved,” never “unknown code has been mapped.”
- `Scheme.scheme_code` was unique in the workbook; the SubScheme code pair was unique. Preserve both uniqueness rules. Source business identifiers in the Worker sheet are not unique.

## Field mapping and nullability

`null=True, blank=True` is proposed for source columns with observed blanks. Required source columns use the default `null=False, blank=False`. `blank` controls validation/forms; `null` controls database storage. Django’s field reference documents those options, `ForeignKey(to_field=...)`, and the automatic PK behavior; its constraints reference documents `UniqueConstraint` ([Django 5.2 model fields](https://docs.djangoproject.com/en/5.2/ref/models/fields/), [Django 5.2 constraints](https://docs.djangoproject.com/en/5.2/ref/models/constraints/)).

### `Worker_scheme_data` → `WorkerSchemeRecord` (64 source columns)

| Excel column | Observed type | Proposed Django field | Nullable / blank | Design notes |
|---|---|---|---|---|
| `worker_id` | str | `CharField(max_length=64)` | No / No | Repeats; identifier, not PK. Sensitive; never public. |
| `application_no` | str | `CharField(max_length=64)` | No / No | Repeats; not PK. Restrict or mask in case views. |
| `scheme_code` | int64 | `IntegerField(db_index=True)` plus `scheme` FK | No / No | Preserve raw source code; FK nullable as above. |
| `subscheme_code` | int64 | `IntegerField(db_index=True)` plus `sub_scheme` FK | No / No | Preserve raw code; resolve with scheme code pair. |
| `amount` | float64 | `DecimalField(max_digits=14, decimal_places=2)` | Yes / Yes | 3,261 missing. Financial measure; stage/currency/precision unknown. |
| `mode_payment` | object | `CharField(max_length=32)` | Yes / Yes | 19,361 missing; retain opaque code. |
| `bank_name` | float64 (empty) | nullable `TextField` placeholder | Yes / Yes | 20,000 missing; intended type/meaning unverified. |
| `branch_name` | float64 (empty) | nullable `TextField` placeholder | Yes / Yes | 20,000 missing; intended type/meaning unverified. |
| `station` | object | `CharField(max_length=255)` | No / No | 431 source spellings; preserve raw value until approved crosswalk. |
| `payment_receipt` | object | `CharField(max_length=255)` | Yes / Yes | 13,292 missing; sensitive payment reference. |
| `alocode` | str | `CharField(max_length=32)` | No / No | Opaque code; do not assign a label without codebook. |
| `date_payment` | datetime64[us] | `DateTimeField` | Yes / Yes | 3,261 missing; event meaning differs/unclear versus `payment_date`. |
| `dept_accno` | object | `CharField(max_length=64)` | Yes / Yes | 3,246 missing; financial identifier, restricted. |
| `reg_year` | int64 | `PositiveSmallIntegerField` | No / No | Numeric year value; filterable after source range validation. |
| `benefit_status` | int64 | `IntegerField(db_index=True)` | No / No | Opaque code; no guessed choices. |
| `trno` | int64 | `CharField(max_length=64)` | No / No | Repeats; transaction-like identifier, not PK; do not aggregate numerically. |
| `claim_data_details` | str | `TextField` | No / No | Serialized claim payload; sensitive; no public serialization. |
| `remark` | object | `TextField` | Yes / Yes | 2,873 missing; potentially sensitive free text. |
| `claim_verification` | str | `TextField` | Yes / Yes | 1,839 missing; serialized/opaque content; inspect schema before parsing. |
| `acl_code` | str | `CharField(max_length=64)` | Yes / Yes | 2,423 missing; opaque operational code. |
| `dcl_code` | str | `CharField(max_length=64)` | Yes / Yes | 1,813 missing; opaque operational code. |
| `verified_date` | datetime64[us] | `DateTimeField` | Yes / Yes | 19,955 missing; only 45 populated. |
| `approved_date` | datetime64[us] | `DateTimeField` | Yes / Yes | 1,891 missing; approval semantics to confirm. |
| `screening_committe` | str | `TextField` | Yes / Yes | 1,932 missing; format/meaning unknown; may identify staff. |
| `instrument_no` | object | `CharField(max_length=128)` | Yes / Yes | 19,359 missing; financial instrument identifier. |
| `payment_date` | datetime64[us] | `DateField` | Yes / Yes | 19,359 missing; all populated values are midnight; distinguish from `date_payment`. |
| `department_bank_name` | object | `CharField(max_length=255)` | Yes / Yes | 3,330 missing; sensitive finance data. |
| `department_bank_branch_name` | str | `CharField(max_length=255)` | Yes / Yes | 3,330 missing; sensitive finance data. |
| `ifsc_code` | object | `CharField(max_length=16)` | Yes / Yes | 3,247 missing; sensitive bank-routing code. |
| `dcl_remark` | object | `TextField` | Yes / Yes | 1,824 missing; potentially sensitive free text. |
| `applied_date` | datetime64[us] | `DateField` | No / No | Present in all rows; all populated values are midnight in this extract. |
| `screeningcommittesignfile` | float64 (empty) | nullable `TextField` placeholder | Yes / Yes | 20,000 missing; source gives no evidence of intended file type. |
| `incident_date` | datetime64[us] | `DateField` | Yes / Yes | 1 missing; all populated values are midnight in this extract. |
| `distcode` | int64 | `IntegerField(db_index=True)` | No / No | Opaque district code; mapping/boundaries not supplied. |
| `proceeding_go` | object | `TextField` | Yes / Yes | 2,247 missing; format/meaning unknown. |
| `created_dt` | datetime64[us] | `DateTimeField` | No / No | Operational timestamp; do not substitute for application date. |
| `created_by` | str | `CharField(max_length=64)` | Yes / Yes | 24 missing; staff/system identifier, restricted. |
| `modified_dt` | datetime64[us] | `DateTimeField` | Yes / Yes | 2 missing; audit metadata. |
| `modified_by` | str | `CharField(max_length=64)` | Yes / Yes | 1 missing; staff identifier, restricted. |
| `applicant_mobile` | float64 | `CharField(max_length=32)` | Yes / Yes | 2 missing; preserve as text; direct personal data. |
| `beneficiary_aadhar` | object | `CharField(max_length=32)` | Yes / Yes | 1,456 missing; highly sensitive identifier. |
| `sms_status` | str | `TextField` | Yes / Yes | 82 missing; high-cardinality delivery payload/status. |
| `sms_message` | str | `TextField` | Yes / Yes | 897 missing; free text, potentially personal. |
| `worker_aadhar` | object | `CharField(max_length=32)` | Yes / Yes | 1,468 missing; highly sensitive identifier. |
| `forwarded_by` | str | `CharField(max_length=64)` | Yes / Yes | 5,015 missing; staff identifier, restricted. |
| `forwarded_dt` | datetime64[us] | `DateTimeField` | Yes / Yes | 5,015 missing; workflow timestamp. |
| `beneficiary_uuid` | object | `CharField(max_length=128)` | No / No | Linkable identifier; restrict/tokenize. |
| `beneficiary_details` | str | `TextField` | Yes / Yes | 19,976 missing; sensitive payload. |
| `worker_sha1` | str | `CharField(max_length=128)` | Yes / Yes | 13,463 missing; hash remains linkable. |
| `beneficiary_sha1` | str | `CharField(max_length=128)` | Yes / Yes | 13,463 missing; hash remains linkable. |
| `batch_reqid` | str | `CharField(max_length=128)` | Yes / Yes | 11,240 missing; operational/payment identifier. |
| `batch_req_date` | datetime64[us] | `DateTimeField` | Yes / Yes | 12,830 missing; batch timestamp. |
| `batch_req_by` | str | `CharField(max_length=64)` | Yes / Yes | 13,115 missing; staff/system identifier. |
| `batch_req_clm_status` | str | `CharField(max_length=64)` | Yes / Yes | 1,963 missing; opaque status code. |
| `batch_init_date` | datetime64[us] | `DateTimeField` | Yes / Yes | 16,768 missing; batch timestamp. |
| `batch_init_by` | str | `CharField(max_length=64)` | Yes / Yes | 16,768 missing; staff/system identifier. |
| `batch_trans_date` | datetime64[us] | `DateTimeField` | Yes / Yes | 13,296 missing; batch timestamp. |
| `batch_trans_by` | str | `CharField(max_length=64)` | Yes / Yes | 13,296 missing; actor/code unclear. |
| `batch_trnx_ref_no` | float64 | `CharField(max_length=128)` | Yes / Yes | 13,330 missing; reference, not a measure; preserve as text. |
| `scheme_turn` | float64 | `IntegerField` | Yes / Yes | 11,217 missing; values appear whole-number codes; validate before load. |
| `processed_dates` | str | `TextField` | Yes / Yes | 12,455 missing; serialized timeline; keep raw until contract exists. |
| `processed_remarks` | str | `TextField` | Yes / Yes | 10,392 missing; serialized/free text; sensitive. |
| `bdrn_number` | int64 | `IntegerField` | No / No | Constant zero in this extract; meaning unknown; exclude from analytics. |
| `beneficiary_name` | str | `CharField(max_length=255)` | Yes / Yes | 16,720 missing; direct personal data; never public. |

### `SubScheme` (6 source columns)

| Excel column | Observed type | Proposed Django field | Nullable / blank | Design notes |
|---|---|---|---|---|
| `scheme_code` | int64 | `IntegerField(db_index=True)` | No / No | Raw source code retained; code 11 is orphaned from Scheme. |
| `subscheme_code` | int64 | `IntegerField` | No / No | Pair with `scheme_code` is unique in current lookup. |
| `subscheme_desc` | str | `CharField(max_length=255)` | No / No | Preserve source description as written. |
| `amount` | float64 | `DecimalField(max_digits=14, decimal_places=2)` | Yes / Yes | 8 missing; reference meaning/currency/precision need confirmation. |
| `rate` | float64 (empty) | `DecimalField(max_digits=14, decimal_places=2)` | Yes / Yes | All 26 missing; type/meaning provisional, no dashboard use. |
| `relation_code` | float64 | `IntegerField` | Yes / Yes | 20 missing; populated values appear integral; opaque code. |

### `Scheme` (3 source columns)

| Excel column | Observed type | Proposed Django field | Nullable / blank | Design notes |
|---|---|---|---|---|
| `scheme_code` | int64 | `IntegerField(unique=True)` | No / No | Unique business key referenced by resolved FKs. |
| `scheme_desc` | str | `CharField(max_length=255)` | No / No | Source description; preserve original wording. |
| `scheme_type` | str | `CharField(max_length=64)` | No / No | Source category; preserve raw label. |

## Type and nullability policy

- **Identifiers/codes:** use integer types only for actual numeric codes/years; use `CharField` for phone, Aadhaar-like, account, transaction, receipt, instrument, UUID, hash, batch, and other identifier values. Numeric-looking identifiers can lose leading zeros or format if stored as numbers. Keep scheme/sub-scheme code columns as integers because their source values are numeric and use them for exact lookup matching.
- **Financial values:** use `DecimalField(max_digits=14, decimal_places=2)` for Worker `amount` and SubScheme `amount`/`rate`, rather than float. This is an initial scale choice, not a business determination: observed values are below the proposed limit, while currency and fractional precision are unknown. Confirm before migration/import; test SQLite persistence/reconciliation for the selected precision.
- **Date-only fields:** use `DateField` for `applied_date`, `incident_date`, and `payment_date`; every populated value in the inspected extract is at midnight. Confirm these are calendar dates in the source contract before migration, since Excel inference alone does not guarantee intended semantics.
- **Date/time fields:** use `DateTimeField` for `date_payment`, `verified_date`, `approved_date`, `created_dt`, `modified_dt`, `forwarded_dt`, `batch_req_date`, `batch_init_date`, and `batch_trans_date`; the source includes non-midnight times in these fields. Preserve distinct event fields. Timestamp timezone is not established by the workbook; reconcile source timezone before conversion. Project settings already use `TIME_ZONE='Asia/Kolkata'` and `USE_TZ=True`.
- **Whole-number values inferred as float:** `scheme_turn` and SubScheme `relation_code` have missing cells and were inferred float, but observed populated values are integral. Use nullable `IntegerField` only after import validation confirms every populated value is whole-number; otherwise use a decimal type without rounding.
- **Empty source columns:** Worker `bank_name`, `branch_name`, `screeningcommittesignfile`, and SubScheme `rate` have no populated values. The placeholder types above are provisional; leave nullable/blank and out of active dashboard behavior until meaning and intended format are confirmed.
- **Nullable versus blank:** For every column marked `Yes / Yes`, set both `null=True` and `blank=True` to preserve source nulls and permit validation forms to omit them. Required fields use `null=False, blank=False`. Do not replace missing values with zero or empty text. Optional relationship FKs are nullable only to represent unresolved mappings while retaining raw source codes.

## Sensitive data and API boundary

Sensitive Worker fields include personal names, Aadhaar-like identifiers, mobile, account/IFSC/bank/instrument/payment references, UUIDs/hashes, application/worker/transaction identifiers, staff identifiers, claim/beneficiary payloads, SMS content, and remarks. Keep them in restricted storage only when there is an approved need. Do not serialize these fields in public APIs, tables, logs, or exports. Public endpoints should use explicit allowlists of aggregate fields (counts, approved date buckets, scheme/sub-scheme labels, district/station only after validation, and aggregate financial values under an approved threshold/policy). Do not expose a model wholesale through a serializer. Authentication alone does not make beneficiary-level data public-safe.

## Unresolved questions before implementation

- What are the definitions/codebooks for `benefit_status`, `mode_payment`, `alocode`, `distcode`, ACL/DCL codes, batch status codes, `scheme_turn`, `relation_code`, and `bdrn_number`?
- Does `amount` mean requested, sanctioned, or disbursed value? What currency, scale, and rounding rules apply to both amount columns and the empty `rate` field?
- What is the semantic difference between `date_payment` and `payment_date`? What timezone applies to naive Excel timestamps?
- What is the authoritative data grain and meaning of repeated `worker_id`, `application_no`, and `trno` values?
- Is `SubScheme.scheme_code=11` a retired code or a missing Scheme lookup? Until answered, leave its FK null and retain/flag the raw code.
- What formats were intended for the empty bank/branch/sign-file/rate fields, and what are the structures of serialized claim/verification/processing fields?
- What are approved retention/access rules, masking requirements, and minimum cohort thresholds for any public aggregate?

## Implementation boundary

This document does not implement models or migrations, import records, or alter the source workbook. When implementation is authorized, add constraints only after confirming source precision and definitions; retain raw source codes and add import validation for lookup resolution and relationship consistency.
