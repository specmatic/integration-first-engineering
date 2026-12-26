# Contributing to Integration-First Engineering

A ten-page, statically generated educational website with a browser-only architecture simulation. Use Node.js 24, matching CI. There is no application backend; Sharp is a development dependency for generating sharing images.

Agent-specific workflow, editorial constraints and technical pitfalls are documented in [AGENTS.md](AGENTS.md).

## Develop and verify

```sh
npm ci
npm run build
npm run dev
```

Open http://127.0.0.1:4173. After changes, rebuild and refresh.

```sh
npm run build
npm run check
npm run lint
npm test
git diff --check
```

Build before testing because tests read generated `dist/` files. `check` syntax-checks `src/build.mjs`, `src/app.js`, `src/pilot.mjs` and both scripts in `examples/pilot/`. `lint` checks whitespace in those files plus `src/content.mjs` and `src/style.css`. CI runs build, check and test, but not lint. This JavaScript project does not require TypeScript checking. Tests cover workflow success, contract drift, declined payment semantics, all page links and specification reference consistency.

## Edit content

- `src/practices.mjs`: alphabetically listed complementary practices, contributions and connections to Integration-First.
- `src/cases.mjs`: eight case-study narratives, reported outcomes and evidence notes.
- `src/content.mjs`: manifesto, principles, lifecycle, comparisons, case studies, adoption steps and glossary.
- `src/build.mjs`: page composition, educational prose, metadata, standards links and illustrative specifications.
- `src/style.css`: design tokens, themes and responsive layouts.
- `src/app.js`: interactive presentation and stage controls.
- `src/simulation.mjs`: pure checkout model and Payment contract check.
- `src/pilot.mjs`: four-step Payment exercise and optional independent-provider handoff.
- `examples/pilot/`: downloadable reference service and response verifier.
- `tests/pilot.test.mjs`: HTTP checks for the downloaded verifier.
- `GLOSSARY.md`: domain vocabulary shared with the public glossary.
- `docs/adr/0001-tool-independent-philosophy.md`: philosophy and vendor-positioning decision.

The generator writes `dist/`. Edit source files rather than generated pages. Each page has a meaningful directory URL, canonical and Open Graph metadata. Sitemap and robots.txt are generated alongside assets. Set `SITE_URL` if the production domain changes.

## Architecture and deployment

Static HTML generation uses reusable composition functions, shared content data and small browser ES modules. No framework hydration, runtime backend, credentials or application dependencies are required.

### GitHub Pages

Repository: https://github.com/specmatic/integration-first-engineering

Live URL: https://integrationfirst.org/

The `.github/workflows/pages.yml` workflow builds and tests pull requests. Pushes to `main` and manual runs also deploy `dist/` to GitHub Pages. In repository Settings → Pages, the publishing source must be GitHub Actions. The workflow uses GitHub's short-lived token; no repository secrets are required.

The Pages configuration supplies the production URL to the build. `SITE_URL` controls canonical URLs, sitemap URLs and the path prefix for navigation, assets and downloads. The default is `https://integrationfirst.org/`. To build for a root custom domain:

```sh
SITE_URL=https://example.org npm run build
SITE_URL=https://example.org npm test
```

Configure the custom domain and DNS in GitHub Pages settings. The deployment workflow reads that domain from the Pages configuration automatically. Keep local build, test and preview commands on the same `SITE_URL` value.

`npm run dev` serves the project at http://127.0.0.1:4173/ by default. Generated `dist/` is ignored in Git; Actions rebuilds it from source. This repository does not include the original Sites hosting identity or credentials. The existing Sites deployment is maintained separately.

## Design decisions

Three directions were considered:

- Editorial engineering manifesto: strong hierarchy and memorable ideas; less room for hands-on learning.
- Interactive architectural lesson: concrete system behaviour; needs careful explanation to avoid implying real execution infrastructure.
- Technical movement and community: extensible publishing and participation; risks implying a community that does not yet exist.

The selected combination uses editorial typography and architecture diagrams with a bounded interactive lesson. It reserves future publishing routes without creating empty community pages. Forest green expresses successful verification, rust expresses drift, and both states include text. Light and dark themes share semantic tokens. Reduced-motion settings are respected.

## Assumptions and evidence

The intended audience includes architects, experienced engineers, engineering leaders and teams using AI agents. The primary narrative is shared executable intent enabling autonomous implementation across architecture, development and operations. Operational verification uses deployment checks and runtime observations to inform changes to architectural intent; this website remains an educational resource, not a live operational monitoring tool. The site name is Integration-First Engineering.

The eight anonymised case studies are drawn from the supplied Specmatic_Detailed_Eight_Case_Studies.docx; they were not independently audited. The Fin-Tech company’s coding-agent engagement is ongoing. Reported customer outcomes and broader editorial implications are separated. These accounts do not establish adoption of Arazzo or the full Executable Architecture approach. No customer names, endorsements, signatories or adoption statistics are invented.

The illustrative OpenAPI 3.1.0 and Arazzo 1.0.1 JSON structures were reviewed against https://spec.openapis.org/oas/v3.1.0.html and https://spec.openapis.org/arazzo/v1.0.1.html. Arazzo operation references resolve to the included OpenAPI operation. The examples deliberately demonstrate one payment step, not a full checkout backend.

## Verification and limits

Browser review covered desktop (1440px), tablet (834px) and mobile (390px), plus workflow execution, Payment contract failure, remediation and mock replacement. The automated tests cover workflow behaviour, links, metadata, the social sharing image and the downloadable Payment pilot’s response and authorisation checks. No formal WCAG audit, Lighthouse performance score or production load test is claimed.

All service, agent, verification and implementation states in the architecture demonstration are educational simulations. The model checks a boolean Payment field and workflow sequencing; it does not run OpenAPI or Arazzo tooling, Specmatic, real services or coding agents. Real deployments still require integration, end-to-end, security, performance and production validation.

Google Fonts are optional network requests with system fallbacks. No analytics, data collection or accounts are added. The GitHub Pages publication is public.

## Coding-agent content review

The core narrative applies to engineers, independently operating AI coding agents and mixed teams. The homepage introduces this audience once; agent-specific guidance explains the implications without repeating that introduction throughout generic copy. The AI page describes a concrete multi-agent implementation and verification feedback loop. Case-study accounts retain the supplied facts; agent adoption is attributed only to the documented Fin-Tech company engagement. Human accountability for shared intent and release decisions remains explicit.

## Architecture illustration and social sharing image

`src/architecture.mjs` composes the approved architecture as native SVG using vector marks from `src/assets/logos/`. It shows OpenAPI, gRPC, GraphQL and AsyncAPI interfaces around a central Arazzo workflow-intent hub, with Kafka on the Shipping connection. The illustration is conceptual; it does not claim native Arazzo execution for every protocol.

The inline homepage illustration follows the site's light/dark switch. The build also exports `assets/architecture.svg` (system theme), `architecture-light.svg` and `architecture-dark.svg` as standalone vector assets. Mobile includes a readable text key.

All pages use the versioned `src/assets/social-preview-v2.png` for Open Graph and Twitter cards. This 1200 × 630 PNG is generated from the same SVG diagram for sharing-service compatibility; PNG thumbnails cannot react to a viewer's theme.

Run `npm ci` before development. After editing the illustration, run `npm run generate:social` to regenerate the committed social SVG and PNG, then `npm run build` and `npm test`. The generator uses Sharp as a development dependency and runs on macOS or Linux. Older preview assets are retained for existing cached links. Some platforms require their sharing inspector to refresh cached page metadata.

## Worked Payment pilot

The homepage follows the approved content selection: integration gap, mindset shift, Executable Architecture, principles, case evidence, complementary practices, first pilot and manifesto. The Executable Architecture section retains the local design’s green background. The agreed audience priority is an experienced engineer or architect; the primary reader outcome is being able to explain the philosophy and try one integration. The public philosophy remains tool-independent, with transparent Specmatic attribution. See `GLOSSARY.md` and `docs/adr/0001-tool-independent-philosophy.md` for the resolved language and positioning boundary.

`src/pilot.mjs` renders the Get Started exercise. `examples/pilot/payment-service.mjs` and `verify-payment.mjs` are copied into generated downloads. The local check covers selected response properties and the authorisation decision. It neither parses OpenAPI nor executes Arazzo. Keep this scope explicit when extending the lesson. The conceptual homepage diagram uses multiple protocols, while this pilot selects an HTTP Payment interface.

Verification of this iteration included the aligned and intentional string-response failures with Node, and Specmatic Open Source v2.53.0 using the locally available official Docker image. Docker could not mount the Documents directory, so the same generated contract was copied to `/private/tmp` for the tool run. Both the successful and failing contract checks behaved as expected. Arazzo Enterprise execution was not run. This does not verify the complete checkout or production readiness.

Browser inspection covered the homepage and Get Started at desktop (1440px) and mobile (390px) widths in light and dark themes. The preview returned HTTP 200. The reference scripts were exercised on Node.js 26.7.0; the supported contributor runtime remains Node.js 24 as configured in CI.
