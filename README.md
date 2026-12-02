# Labour Welfare Schemes Dashboard

A Telangana government themed dashboard for exploring labour welfare scheme catalogues, application aggregates, district and status distributions, analytics, and privacy-filtered reports. It uses a React/Vite frontend and Django REST Framework backend backed by SQLite.

## Features

- **Dashboard:** six KPIs and overview charts for application trends, scheme distribution, and district distribution.
- **Schemes:** scheme and subscheme catalogue, categories, source codes, and aggregate record counts.
- **Applications:** staff-only paginated records with approved non-sensitive serializer fields and filters. Full records are not public.
- **Analytics:** application, scheme, district, benefit-status, financial, processing-time, and advanced aggregate views.
- **Reports:** filterable aggregate previews; CSV, Excel-compatible `.xls`, and browser print / Save as PDF.
- **Privacy:** the worker-record serializer omits names, Aadhaar, phone, bank details, and beneficiary identifiers. Report aggregate groups below 20 records are suppressed by the report API. Privacy behavior is endpoint-specific; review the individual view before exposing any additional public aggregation.
- **Telangana theme:** existing state emblem, banner, colors, and responsive dashboard components.

## Architecture and technology

| Area | Technology |
| --- | --- |
| Frontend | React 19, React Router 7, Vite 8, Axios, Recharts, Framer Motion, Lucide |
| Backend | Python 3.11, Django 5.2, Django REST Framework, django-filter, django-cors-headers |
| Data tools | pandas, openpyxl; project scripts for cleaning, import, and validation |
| Database | SQLite (`backend/db.sqlite3`) |
| Authentication | Django session authentication; Django admin for staff access |

The browser calls `/api/` and `/admin/`. In local development Vite proxies these paths to `http://127.0.0.1:8000`. In deployment, route the frontend and backend through a same-origin reverse proxy where possible, or configure the frontend API base URL and Django CORS/CSRF origins for the actual deployed origins.

## Folder structure

```text
.
├── backend/
│   ├── config/             # Django settings, root URLs, WSGI/ASGI
│   ├── welfare/            # Models, serializers, views, routes, tests, migrations
│   ├── scripts/            # Excel inspection, CSV cleaning, import, validation
│   ├── manage.py
│   └── requirements.txt
├── data/
│   ├── original/           # Private source workbooks (not committed)
│   └── cleaned/            # Private cleaned CSV files (not committed)
├── docs/                   # Data and model audits/mappings
└── frontend/
    ├── src/components/     # Shared UI and analytics charts
    ├── src/layouts/        # Dashboard shell
    ├── src/pages/          # Dashboard, Schemes, Applications, Analytics, Reports
    └── package.json
```

## Requirements

- Python **3.11.x** (the backend requirements were verified with Python 3.11; the workspace previously used Python 3.11.9).
- Node.js **20.19+ or 22.12+** recommended for Vite 8; this workspace currently reports Node `v24.18.0` and npm `11.16.0`.
- Windows PowerShell commands below are provided. Use an equivalent Python 3.11 virtual environment and shell activation command on other operating systems.
- The checked-in `backend/requirements.txt` pins Django 5.2.19, DRF 3.18.3, django-cors-headers 4.9.0, django-filter 26.2, python-dotenv 1.2.4, pandas 3.1.1, and openpyxl 3.1.5.
- Frontend dependency versions are declared in `frontend/package.json` and locked in `frontend/package-lock.json`; use `npm ci` for reproducible installs.

## Local setup (Windows PowerShell)

Run commands from the repository root. Copy the examples and replace the clearly marked development secret locally. Never commit a real `.env` file.

```powershell
# Backend
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set `SECRET_KEY` to a locally generated development value. Generate one with:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(64))"
```

Then:

```powershell
python manage.py check
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

In a second terminal, from the repository root:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The configured Vite proxy forwards API, admin, and static requests to Django. For staff-only application records, create a Django staff account with `python manage.py createsuperuser` and sign in through `/admin/` in the same browser session. The worker-record API requires an authenticated admin user; public aggregates do not require login.

## API reference

All routes are under `/api/` and return JSON. DRF page-number pagination defaults to 50 results per page for list endpoints. The worker list accepts `page`, `search`, and exact filters. Filter parameter names are `scheme_code`, `subscheme_code`, `distcode`, `reg_year`, and `benefit_status`.

| Endpoint | Access | Purpose |
| --- | --- | --- |
| `GET schemes/` | Public | Scheme catalogue |
| `GET subschemes/` | Public | Subscheme catalogue |
| `GET worker-records/` | Admin user | Paginated approved worker-record fields; supports search and filters above |
| `GET dashboard-summary/` | Public | KPI summary |
| `GET scheme-distribution/`, `subscheme-distribution/` | Public | Scheme/subscheme aggregates |
| `GET district-distribution/`, `district-ranking/`, `district-scheme-distribution/` | Public | District aggregates |
| `GET district-benefit-status/`, `district-amount-distribution/`, `district-insights/` | Public | District status, amount, and insight aggregates |
| `GET benefit-status-distribution/`, `registration-year-distribution/` | Public | Status and registration-year aggregates |
| `GET application-trends/`, `date-analytics/`, `approval-trends/`, `verification-trends/`, `payment-trends/` | Public | Date and processing trend summaries |
| `GET amount-summary/`, `scheme-amount-distribution/` | Public | Financial aggregates |
| `GET filtered-application-analytics/` | Public | Filterable scheme, district, year, and status aggregates |
| `GET benefit-status-analysis/` | Public | Benefit status analysis |
| `GET processing-time-analytics/` | Public | Processing time summary |

The Django admin is at `/admin/`. Worker data requires Django session authentication. Django CSRF middleware and DRF session authentication are enabled; unsafe session-authenticated requests must use CSRF protection. Do not weaken authentication or expose extra serializer fields to make an integration work.

## Data limitations and report exports

- The application uses the supplied source extract and lookup files; it is not a live scheme enrollment or payment system.
- District, benefit-status, payment-mode, and several office/source fields remain raw codes where an authoritative codebook was not supplied. Scheme descriptions and subscheme relationships can have unmatched source codes; the UI preserves these rather than inventing labels.
- Some monetary fields' currency, stage, and interpretation are not confirmed. Different date fields have distinct/unconfirmed meanings. Treat related analytics as descriptive summaries of recorded fields.
- Public worker-derived grouped aggregates use an inclusive minimum group size of 20 and complementary suppression when a small remainder could otherwise be recovered from the total. Filtered aggregate totals below 20 are suppressed. Date-count partitions are hidden when either side is below 20. The amount summary omits minimum/maximum values and withholds its amount count, total, and average when the amount cohort or complement is too small.
- A threshold is not a formal guarantee against every inference across multiple related endpoints or repeated queries. Restrict access and review combined-query disclosure risks before using the APIs for sensitive decisions; differential privacy or a controlled query-release policy would be needed for stronger guarantees.
- CSV downloads are UTF-8 CSV. Excel export is SpreadsheetML XML delivered with an `.xls` extension (Excel-compatible; it is not an `.xlsx` workbook). PDF is produced through the browser's print dialog using **Print / Save PDF**; there is no server-side PDF generator.
- Reports contain aggregates only and do not export individual worker rows or direct identifiers. Keep source workbooks, cleaned CSVs, SQLite database, and backups access-restricted.

## Environment variables

See `backend/.env.example` and `frontend/.env.example`. Backend settings read comma-separated `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS`; `DEBUG`, `SECRET_KEY`, `SECURE_SSL_REDIRECT`, and optional HSTS settings are also configurable. The frontend accepts `VITE_API_BASE_URL` (defaults to `/api/`). Vite variables are bundled into client code: never place secrets in `VITE_*` values.

## Production configuration review

Before a real deployment:

1. Use a unique high-entropy `SECRET_KEY` from the hosting secret manager; set `DEBUG=False`.
2. Set `ALLOWED_HOSTS` to the exact backend hostnames and `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` to actual HTTPS origins. Do not use wildcard hosts/origins. Keep credentials enabled only for trusted origins.
3. Serve only over HTTPS. With `DEBUG=False`, HTTPS redirect and secure session/CSRF cookies default on. `SECURE_SSL_REDIRECT` can be explicitly set only to support a deliberate TLS-terminating proxy design; validate proxy headers and forwarded HTTPS behavior with the host before overriding it.
4. HSTS defaults off. Enable `SECURE_HSTS_SECONDS` only after HTTPS is confirmed; include subdomains/preload only if every affected hostname supports HTTPS.
5. Run `python manage.py collectstatic` and serve `STATIC_ROOT` (`backend/staticfiles`) using the chosen web server/static host. Static serving/CDN is not configured by this repository.
6. Use an operational WSGI/ASGI server and reverse proxy, configure monitoring/logging, host-level firewall, secret management, and least-privilege access. No hosting provider, domain, TLS termination, or process manager is specified here.
7. SQLite is configured for this project. For multi-worker/high-write production use, assess a managed database migration and operational backup/restore requirements before deployment; no database migration target is assumed here.

Run Django's deployment check after supplying deployment settings: `python manage.py check --deploy`. Resolve every warning for the chosen hosting topology before release.

## Backup and deployment outline

Back up `backend/db.sqlite3` and the source/cleaned datasets using an approved encrypted, access-controlled storage location. For a consistent SQLite copy, use SQLite's online backup while the database is available:

```powershell
python -c "import sqlite3; src=sqlite3.connect('backend/db.sqlite3'); dst=sqlite3.connect('backend/db.sqlite3.backup'); src.backup(dst); dst.close(); src.close()"
```

Protect the resulting backup like the source dataset. Verify restores only in a separate, access-controlled environment; never test by overwriting the live database. Define retention, encryption, recovery point/time objectives, and backup monitoring with the data owner—these values are not specified by the project.

Generic deployment sequence (adapt to the selected host; no provider-specific commands are inferred):

1. Provision the runtime and secret/environment configuration; install pinned backend requirements and frontend dependencies from a committed lockfile.
2. Configure hosts, trusted origins, HTTPS, secure cookies, static storage, and a protected database location.
3. Take and verify a backup; deploy application code; run `python manage.py check --deploy`, `python manage.py migrate`, and `python manage.py collectstatic` in the target environment.
4. Build the frontend with `npm run build`; serve the resulting `frontend/dist` through the configured web server or static host and route API/admin paths to Django.
5. Run backend tests and frontend lint/build, verify login, public aggregate APIs, protected worker endpoint permissions, static assets, and aggregate export behavior; monitor and maintain backups.

Do not run the data import script as part of routine deployment. `backend/scripts/import_data.py` imports the local cleaned CSV files into the database and changes records; run it only as a separately approved data operation after validation and backup.

## Checks

```powershell
# From backend/
python manage.py check
python manage.py test

# From frontend/
npm run lint
npm run build
```

## Documentation

The `docs/` directory includes source-data inspection, data mapping, Excel audit, and Django model design notes. Update these documents alongside changes to source schemas, privacy behavior, or deployment configuration.
