# Adakan Yapı

Next.js architecture portfolio. Existing design and visible content are preserved.

## Local development

Use Node.js 24 or newer and the pnpm version declared in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Contact destinations

Copy `.env.example` to `.env.local` and supply the real phone number, email address, Instagram username and, optionally, a street address. The owner deferred the map integration. These are public values embedded at build time; rebuild after changing them. Never put credentials in `NEXT_PUBLIC_*` variables.

Only link destinations use these settings. Existing visible placeholder text remains unchanged because changing the UI was explicitly prohibited. Missing or invalid destinations lead to `/iletisim`, never to a made-up external account. This fallback does not send a message or place a call.

`pnpm check:release` rejects missing or invalid phone, email and Instagram settings. An empty map address is allowed; a supplied invalid address is rejected. `pnpm build:release` runs this check before building. Passing validation checks syntax, not account ownership, phone reachability or message delivery. Verify those with the business owner before publishing.

Use `.env.local` or environment variables in the deployment platform for public contact settings. The readiness command reads `.env` and `.env.local` (environment variables take precedence).

## Verification

```sh
pnpm test
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test:browser
pnpm audit
```

Browser tests start and stop a production server at `127.0.0.1:3100`. Build first. They cover all 12 pages, desktop/mobile appearance, project filters, navigation, 404 responses and contact targets. Windows Chromium screenshot baselines were captured before functional edits; do not regenerate them to conceal design changes.

## Production

```sh
pnpm build:release
pnpm start
```

No database or contact-submission backend is needed: existing calls to action open telephone, WhatsApp, email, Instagram and map destinations. No messages are sent automatically.
