# UI refinement — 2026-12-03

The owner authorized UI edits while preserving the site's overall structure. Keep the existing dark/concrete/yellow palette, display and body fonts, project drawings, card design and page sections.

## Changes

- Add an accessible mobile navigation disclosure using the existing header style. Support toggle, Escape, outside click, normal keyboard navigation and closing after route selection.
- Restore readable text in the company services section and the home process section. Use dark focus outlines on light sections.
- Show the configured public contact details. Hide the deferred map link until an address is supplied.
- Replace unfinished project fields with an em dash and generic team labels. Do not invent business facts, people, addresses, permit dates or project measurements.
- Show the current copyright year and a location-neutral hero footer.
- Preserve usable header controls and wrapped contact details at 320px.

## Verification

Production build and unit tests pass. Browser coverage checks navigation, contact targets, project filters, all routes, 404 responses, contrast, narrow-screen overflow and visual regression. Mobile navigation is tested only in the mobile project. Updated desktop/contact/company and mobile/contact/menu images were visually inspected; approved baselines retain the original composition. Original baselines remain in Git history.
