# Sajilo Admin — Playwright automation (demo notes)

## What we built

- **Playwright + TypeScript** against UAT (`baseURL` in `playwright.config.ts`).
- **Page Object Model** with module-oriented folders (`pages/auth`, `pages/dashboard`, `pages/admin-user-management`, `pages/offer-management`, `pages/store-management`, `pages/shared`).
- **Central fixtures** in `fixtures/test-fixtures.ts` for page object wiring.
- **Highlighted actions** (`utils/highlight.ts`, `utils/action-helper.ts`, `HighlightedActions` used from `BasePage`) for Selenium-style visual feedback during clicks/fills.

## Architecture (paste into PowerPoint or use Mermaid)

```mermaid
flowchart TB
  subgraph tests
    T1[tests/auth/login.spec.ts]
    T2[tests/* module specs]
  end
  subgraph fixtures
    F[test-fixtures.ts]
  end
  subgraph pages
    P1[auth/login.page.ts]
    P2[dashboard/* , admin-user-management/* , offer-management/* , store-management/*]
    B[shared/base.page.ts]
  end
  subgraph utils
    H[highlight.ts]
    A[action-helper.ts]
  end
  T1 --> F
  T2 --> F
  F --> P1
  F --> P2
  P1 --> B
  P2 --> B
  B --> A
  A --> H
```

## Excel traceability

Open `docs/automation-test-matrix.csv` in Microsoft Excel. Add columns (Actual Result, Run Date, Build) as needed for your QA process.

### Generated demo assets (Excel + PowerPoint)

- `docs/automation-test-matrix.xlsx`
- `docs/demo-framework-overview.pptx`

Generate (or refresh) them anytime:

- `npm run demo:assets`

## HTML slide deck (quick demo)

Open `docs/slides-demo.html` in a browser for a simple full-screen walkthrough. To move into PowerPoint: export slides as PDF from the browser print dialog, or copy section titles into blank slides.

## Credentials

Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in CI; local runs fall back to defaults in `constants/credentials.ts` only for convenience.

## PowerPoint for the demo

Use the generated PowerPoint file `docs/demo-framework-overview.pptx`, or use `docs/slides-demo.html` as a backup quick deck.

## Repository layout (one-slide summary)

```
sajilo-life-web-automation/
├── constants/          # urls, credentials (env), test-data
├── docs/               # slides-demo.html, automation-test-matrix.csv
├── fixtures/           # test-fixtures.ts
├── pages/
│   ├── auth/           # login.page.ts
│   ├── dashboard/
│   ├── admin-user-management/
│   ├── offer-management/
│   ├── store-management/
│   └── shared/         # base.page.ts, common-actions.page.ts
├── tests/              # specs (mirrors modules)
├── utils/              # highlight, action-helper, …
└── playwright.config.ts
```

## CI and local runs

- Install browsers once: `npm run install:browsers`
- Headless (agents/CI): set `PW_HEADLESS=1` then `npx playwright test` (see `npm run test:ci` on Windows cmd).
- HTML report: `npm run report` after a test run.
