# Sajilo Life Web Automation

Playwright + TypeScript automation framework for Ecom Web Admin, organized by real UI modules.

## Key points
- Module-based Page Object Model (POM)
- Shared fixtures and reusable components
- Selenium-style highlighted actions for demo visibility
- Cross-module all-in-one flow for stakeholder demo

## Important paths
- `pages/` - page objects by module
- `tests/` - test specs by module
- `fixtures/test-fixtures.ts` - fixture wiring
- `utils/highlight.ts` and `utils/action-helper.ts` - highlighter
- `tests/allinone/allinone.spec.ts` - single demo flow
- `pages/allinone/allinone-page.ts` - single flow page object

## Run
- All tests: `npm test`
- Headed sequential demo run: `npm run test:headed:all`
- Only all-in-one demo flow: `npx playwright test tests/allinone/allinone.spec.ts --headed --workers=1`
- Show report: `npm run report`

## Demo helper docs
- `demo.txt` - explain framework + flow A to Z
- `playwritetestcase.txt` - automated test cases in manual-style format
- `docs/automation-test-matrix.csv` and `.xlsx` - traceability matrix

