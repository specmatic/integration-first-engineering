# Agent guidance

## Working agreement

- This repository is the source for https://integrationfirst.org/, hosted on GitHub Pages from `main` in `specmatic/integration-first-engineering`.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, preview, validation and deployment mechanics. This file covers agent workflow, editorial decisions and technical pitfalls.
- Inspect the working tree first. Preserve user edits and unrelated changes.
- Make requested changes locally by default. Do not commit, push or deploy without user authorisation. Approval of copy or a preview is not deployment approval; pushing to `main` publishes to production.
- When deployment is requested, validate, commit the intended files, push and monitor the matching commit's GitHub Actions run through completion. Report success only when confirmed.
- Keep the README focused on the marketing pitch. Keep human contributor instructions in CONTRIBUTING.md and agent-specific guidance here.

## Agreed positioning

Preserve these statements unless the user requests changes:

- Name: **Integration-First Engineering**.
- Hero: **Execute your integrations before you implement them.**
- Principles, in order: **Execute Intent. Build Autonomously. Govern Continuously.**
- Core belief: **Integration is a design property, not just a testing concern.**
- Lifecycle belief: **Integration requires continuous attention across architecture, development and operations. It is not a separate delivery phase.**

Integration-First is an architectural mindset spanning design, development and operations, not merely moving checks earlier. Agree interactions and make contracts and workflows executable before distributing implementation work.

- Introduce “engineers and AI coding agents” once in the homepage introduction. Use shorter wording in generic sections; retain clear agent-specific guidance where relevant. The standalone README may introduce the audience once too.
- Prefer “executable contracts and workflows” to “executable expectations”. Distinguish interface contracts from cross-service workflows; use “shared executable intent” for the broader concept.
- Use “business scenarios” for the paths described and executed by workflows. Use “business outcome” for a scenario’s expected result.
- Use “build autonomously” consistently. Preserve independent verification and human accountability; autonomy does not remove review.
- Use plain technical language and British spelling. Avoid em dashes in new copy.
- Preserve accurate Specmatic positioning without treating every promotional sentence as immutable.

## Content structure and evidence

- Give major blocks one canonical detailed page. The homepage introduces the argument with summaries, previews and contextual links rather than repeating full sections.
- Homepage section order after the hero and principles band: Integration gap, Mindset shift, Executable Architecture, Principles, In practice, Complementary practices, First pilot, Manifesto. The homepage includes a summary of complementary practices linking to the detailed treatment on Why Integration-First. Preserve the approved green background on the Executable Architecture section.
- The full simulation, specification examples and standards belong on Executable Architecture; the PlaceOrder run guide belongs on Get Started; comparison and complementary practices on Why Integration-First; lifecycle and operations on How It Works; ownership and governance on Principles; agent guidance on Integration-First & AI.
- Full principle explanations intentionally appear on both the homepage and Principles page. The homepage principles band links to its cards via `#execute-intent`, `#build-autonomously` and `#govern-continuously`.
- Keep stable URLs and fragment targets, including README links. Practices are alphabetical, without implied sequence or dependency. The comparison preview must draw its rows from the shared comparison data.
- Keep case-specific homepage outcomes and CTA labels alongside each story in `src/cases.mjs`, not conditional prose in the renderer.
- Use compelling headlines without inventing metrics, customer events, attribution or guarantees. Separate reported results from broader implications and retain relevant evidence limits, particularly for the ongoing agent engagement.
- Use agreed customer labels: **Financial services organisation**, **Fin-Tech company**, **Fin-Tech enterprise**, **Transport organisation**, **Leading retail enterprise**, **Leading telecommunications provider**, **Industry standards organisation**. Keep story prose and documentation aligned; do not reintroduce bank, insurer or airline details into generalised stories.
- Contract checks, workflows, formal models and simulations provide evidence within their respective scopes. Do not imply exhaustive correctness, implementation proof, production readiness, security, performance or resilience from narrower checks.
- The demo is educational browser behaviour, not live services, Specmatic infrastructure or autonomous agents. Keep its disclosure visible.
- Verify changed standards claims against official, version-specific sources. The standards list references Arazzo 1.1. The PlaceOrder source snapshot declares 1.2.0 and contains project-specific protocol fields; do not equate that declaration with standards compliance or universal tool support. Historical Payment downloads use 1.0.1. Specification support does not establish tool support or universal protocol execution.

## Technical pitfalls

This is a statically generated site, not a client-side routed SPA. There is no application backend. Edit source, not generated `dist/` output.

- Consult `GLOSSARY.md` when changing domain terminology and keep its shared headwords and definitions aligned with the public glossary in `src/content.mjs`. The canonical workflow term is “Executable workflow”. Read `docs/adr/0001-tool-independent-philosophy.md` when changing vendor positioning.
- `src/pilot.mjs` renders the PlaceOrder run guide. `examples/placeorder/` holds its workflow, scenario inputs and five interface contracts. Preserve source references and keep the Docker instructions aligned with the reference project. The old Payment download URLs remain for existing links, but are not part of the current learning journey.
- `src/build.mjs` composes pages; `src/content.mjs`, `src/cases.mjs` and `src/practices.mjs` hold shared content.
- Subpages currently use `section(...)`, which emits an `<h2>`. The generator converts the first `<h2>` into the page `<h1>`. Do not add a manual `<h1>` without updating that mechanism; retain exactly one main heading per page. Use H2 for major topics within a detail page and H3 for nested topics. Shared cards accept the appropriate heading level for their context.
- PlaceOrder source files live in `examples/placeorder/`; the build renders and copies those files directly. Keep their relative references intact. The PlaceOrder ZIP is generated from the same source files using `src/archive.mjs`. Historical Payment download URLs remain available independently of page markup.
- `demo()` markup, `src/app.js` and `src/simulation.mjs` describe PlaceOrder, based on the executable-architecture reference project: five interfaces, six interactions and a no-products early-exit branch. The presentation targets a single `.demo` with five stages. Distinguish workflow value propagation from the intended capability of coordinated data and state across mocks; the source example does not implement that coordination. Coordinate changes to stages, labels, selectors and model behaviour, and update affected tests when warranted.
- `src/serve.mjs` serves existing `dist/` at port 4173. It does not rebuild automatically. Rebuild after edits and verify the preview responds before claiming it is available.
- Preserve `SITE_URL` base-path handling for navigation, assets, downloads, canonical URLs, sitemap and social metadata.
- `src/architecture.mjs` uses vector marks from `src/assets/logos/`. Preserve the PlaceOrder diagram with Location/gRPC, Products/GraphQL, Order messaging/AsyncAPI via Kafka, and Warehouse and Dispatch/OpenAPI around the Arazzo hub without implying native execution of every protocol.
- Regenerate sharing SVG and PNG with `npm run generate:social` after relevant diagram or thumbnail-copy changes. Inspect for clipping, preserve branding and absolute social-image URLs, and retain older assets used by existing links.

## Design and validation

- Preserve existing layout patterns, light/dark themes, spacing, mobile wrapping, contrast and keyboard operation. Scope header navigation CSS to `header nav` to avoid affecting the principles navigation.
- Filled primary buttons are for the hero's main action, simulation and the homepage’s first-pilot CTA to Get Started. The Get Started page’s Specmatic link is a contextual text link. Section deep-dives and manifesto use secondary buttons; case-story links use contextual text links. Links must look interactive without hover and retain visible focus.
- For layout changes, inspect affected pages at desktop and mobile widths in both themes. Automated source checks do not establish visual correctness.
- After relevant changes, run the following in order (install dependencies with `npm ci` if absent):

```sh
npm run build
npm run check
npm run lint
npm test
git diff --check
```

- Build before tests because they inspect generated output. Check fragment destinations when reorganising content. Use focused new tests for behavioural changes rather than tests that mirror editorial copy.
- `check` syntax-checks `src/build.mjs`, `src/app.js`, `src/pilot.mjs` and both scripts in `examples/pilot/`. `lint` checks whitespace in those files plus `src/content.mjs` and `src/style.css`. Neither is a comprehensive analyser.
- CI currently runs build, check and test, but not lint. Do not claim checks ran or coverage exists without evidence.
