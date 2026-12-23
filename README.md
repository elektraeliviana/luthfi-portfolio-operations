# Luthfi Fauzan - Operations Portfolio V3.0 (Clean Workflow Blueprint)

Standalone single-page Operations, Warehouse Stock Reconciliation, Express Parcel Dispatch, and 16-Staff Shift Supervision playbook built on a Light Technical-Paper blueprint design (`#F8FAFC` canvas, `#FFFFFF` cards, `#E2E8F0` structural hairlines, `#0F172A` ink) with Signal Amber (`#D97706`), Industrial Cyan (`#0284C7`), and Verified Emerald (`#059669`) operational status accents, plus an optional Dark Console toggle stored under `ops_portfolio_theme`.

## Folder Contents

- `index.html`: Cohesive full-width single-page operational playbook featuring:
  1. Sticky top bar with live-only Portfolio Switcher, 6 quick jump links, theme toggle, CV link, and 16:9 PDF download.
  2. Blueprint Hero, 3 modular proof stat blocks, and the interactive 4-Step Daily Verification Workflow SVG pipeline (`01 Intake & Duplicate Check` to `04 Shift-Close Handoff`).
  3. Interactive Before vs. After Operational Bottleneck Gate across Jamil Industry, J&T Express, and Empire of Caveine.
  4. Grounded field case studies and sanitized control tables (`Sanitized Structure · Names Redacted`).
  5. Filterable 16-Staff Shift Departure Board and `Golongan I-VI` Major vs. Minor escalation ladder.
  6. 3-Module interactive Chart.js MS Excel Telemetry Console (`Practice / Sanitized Dataset`) with comparison hover tooltips, clean `<code>` formula bars, direct `.xlsx` downloads, and the compact `project_csv_cleaner.py` batch script card.
  7. Formal education, 6 verified credentials in a balanced 2x3 grid, relocation corridors, and direct contact links.
- `archive.html`: Instant clean redirect to `index.html#telemetry-workbooks` so legacy bookmarks resolve with zero broken links.
- `css/styles.css`: Clean Workflow Blueprint stylesheet (Light Technical Paper default + optional Dark Console mode).
- `js/app.js`: Vanilla JavaScript powering the live-only Portfolio Switcher, theme toggle, top-nav scrollspy, interactive 4-step verification pipeline diagram, bottleneck gate switcher, 16-staff roster filters, incident impact filter, and Chart.js comparison tooltips (with a 1:1 embedded fallback snapshot for `file://` preview).
- `data/ops-data.json`: Read-only operational telemetry synced 1:1 with the three formula-driven MS Excel workbooks.
- `assets/excel/`:
  1. `Shift_Close_Order_Stock_Reconciliation.xlsx` (`Shift Close Summary` + `Daily Order Ledger`)
  2. `Daily_Dispatch_Cutoff_Retur_Tracker.xlsx` (`Dispatch & Retur Summary` + `Parcel Manifest Log`)
  3. `Staff_Shift_Handoff_Incident_SLA_Board.xlsx` (`Shift Coverage & Triage` + `Jobdesk & Incident Log`)
- `assets/CV-Luthfi-Fauzan-Operations.pdf`: Read-only Operations CV PDF.
- `assets/Portfolio-Operations-Luthfi-Fauzan.pdf`: Companion 10-slide 16:9 widescreen PDF playbook synchronized with the light technical-paper design.
- `vercel.json`: Static cache-control header configuration.

## Local Preview & Automated QA

```powershell
python -m http.server 8090
```

Open `http://localhost:8090/index.html` in a browser. To regenerate the companion 16:9 PDF deck and run all automated QA gates:

```powershell
python "..\..\HTML\Operations\build_ops_portfolio_pdf.py"
```
