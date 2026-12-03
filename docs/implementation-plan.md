# UI-preserving reliability work

Historical plan for the initial no-UI-change phase. The owner subsequently authorized UI refinements while retaining the overall structure. The current scope is recorded in `ui-refinement.md`; the original phase and its verification results below are retained for context.

## Contract

Preserve existing CSS, assets, rendered text, element hierarchy and classes. Do not fix contrast or add mobile navigation because those require UI changes. Contact destinations may change; visible contact text remains unchanged. No database, admin panel or form is required by the existing site.

## Execution

- Capture production screenshots of all 12 routes on desktop and mobile before implementation.
- Add tests for contact normalization, URL encoding, invalid configuration and missing configuration.
- Centralize contact destinations using public environment variables. Never invent business contact details. Use the existing contact page as fallback when a destination is unavailable.
- Correct map queries to contain only the address. Normalize international telephone numbers and Instagram handles.
- Require TypeScript validation during builds. Add repeatable unit, browser and release-readiness commands.
- Update vulnerable dependency chains without changing rendered output.
- Run unit tests, typecheck, production build, dependency audit and exact screenshot comparisons.
- Report missing real contact values explicitly. A configuration-ready application is not proof of external message delivery.

## Verification

UI snapshots must match without accepting new baselines after implementation. CSS and asset hashes must remain unchanged. Release-readiness validation must fail for absent or invalid phone, email and Instagram destinations. The owner explicitly deferred the map; an empty address is allowed. Browser tests cover filters, detail navigation and unknown-slug 404 responses.

## Result

- Contact targets configured with owner-provided values in ignored .env.local.
- Map deferred at owner request.
- 7 unit tests, TypeScript and release build passed.
- Browser suite covers 32 cases, including 24 exact pre-change visual snapshots.
- Project CSS and assets remain unchanged; shadcn updated to 4.23.1, audit reports zero known vulnerabilities.
