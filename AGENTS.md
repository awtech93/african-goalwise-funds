<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Site structure
- Shared marketing components live in src/components/site; store links and contact details live only in src/components/site/config.ts. Why: one place to update real URLs.
- Contact form validates with zod and opens a prefilled email to support (no stored submissions). Why: no backend yet.
- Brand styles are the awtech.org `.aw-marketing`/`awm-*` CSS in src/styles.css, applied on <body>. Why: user requires the exact awtech.org system.
- Scroll animations: add class `awm-reveal` (optional inline transitionDelay); RevealObserver in __root adds `is-visible`. Why: one global observer, no per-component hooks.
- Goal detail pages use separate static routes with shared GoalPage layout and goal-content data. Why: each category has a shareable URL and tailored content without duplicating page design.
- Mutual fund detail pages use separate static routes with shared FundPage layout and fund-content data; category guidance is educational, not fund-specific terms or a guaranteed goal allocation. Why: keep clickable category pages consistent while avoiding unsupported product promises.
- Insurance and Loans use dedicated static routes (loan copy in loan-fr.json) with localized educational copy and a contact enquiry CTA, without quoting premiums or promising policy benefits. Why: product-specific coverage must be confirmed before purchase.
- French translations live in src/lib/i18n/fr.json with product-page copy in fund-fr.json and insurance-fr.json, merged by language.ts and rendered through Localized React boundaries; after hydration use the browser-local language choice before navigator.languages, with English for unsupported languages. Why: preserve exact English legal sources and SSR consistency while keeping product catalogs focused and remembering manual preferences without storing personal data.
