# grok-log.md

Work log for [`KashinathTilagul/commerce-os`](https://github.com/KashinathTilagul/commerce-os).

Commerce OS (`commerce.abata.tech`). Commit history on `main` starts 14 Aug 2026; earlier closed PRs are listed on the dates they were opened or merged.

Dates and times are in IST (Asia/Calcutta). Entries are grouped by day, newest first. Historical entries are taken from this repository’s commit and pull request history. Operational notes that never landed as git commits are marked as such. This log does not claim a production deploy unless the history itself records one.

## 1 Dec 2026

**What was done:** Patched the Python sidecar dependency pins in `apps/backend-py/requirements.txt` (~02:09 IST). No application code changed. That directory has no lock file or constraints file.

Versions before → after:

- fastapi 0.109.2 → 0.165.0
- uvicorn 0.27.0.post1 → 0.55.0
- starlette 0.36.3 → 1.10.0 (now an explicit pin; FastAPI 0.165.0 requires `starlette>=1.6.0`)
- anyio 4.9.0 → 4.16.0 (explicit pin)
- h11 0.9.0 → 0.16.0 (explicit pin)

Advisories these pins clear:

- anyio PYSEC-2026-4025 (CVE-2026-63374, GHSA-82r6-8w77-94w6): TLSStream IDNA 2003 host matching. Fixed in 4.14.2. 4.16.0 is the current release and includes that fix. PYSEC-2026-4024 is fixed in the same release.
- h11 PYSEC-2026-348 (CVE-2025-43859, GHSA-vqfr-h8mv-ghfj): malformed chunked bodies. OSV marks every release before 0.16.0 affected, including 0.15.0. Uvicorn 0.55.0 only requires `h11>=0.8`, so h11 is pinned to 0.16.0.
- starlette 0.36.3, all fixed at or before 1.3.1; 1.10.0 is the current release and is not in those ranges:
  - CVE-2024-47874 / GHSA-f96h-pmfr-66vw, multipart DoS, fixed in 0.40.0
  - CVE-2025-54121 / GHSA-2c2j-9gv5-cj73, multipart file DoS, fixed in 0.47.2
  - CVE-2026-48710 / GHSA-86qp-5c8j-p5mr / PYSEC-2026-161, Host header path poison, fixed in 1.0.1
  - CVE-2026-48817 / GHSA-x746-7m8f-x49c, unexpected HTTP method dispatch, fixed in 1.1.0
  - CVE-2026-48818 / GHSA-wqp7-x3pw-xc5r, Windows UNC path SSRF, fixed in 1.1.0
  - CVE-2026-54282 / GHSA-jp82-jpqv-5vv3 / PYSEC-2026-248, request path poisons `request.url.hostname`, fixed in 1.3.0
  - CVE-2026-54283 / GHSA-82w8-qh3p-5jfq / PYSEC-2026-249, urlencoded form limits ignored, fixed in 1.3.1

Compatibility: FastAPI 0.165.0 requires Python >=3.11, `starlette>=1.6.0`, and `anyio>=4.1.0`. Starlette 1.10.0 requires `anyio>=4,<5`. Uvicorn 0.55.0 requires Python >=3.11 and `h11>=0.8`.

Tests, on a fresh Python 3.12.3 venv after `pip install -r apps/backend-py/requirements.txt`:

- `python -m unittest test_main.py -v`: 3 tests, OK (`test_root_health`, `test_cors_origins`, `test_non_existent_route`). pytest is not a project dependency.
- Import smoke: `from main import app` loaded `EKVAAR OS — Browser Automation Sidecar` 1.0.0.
- Startup smoke: `uvicorn main:app` on 127.0.0.1:8765 returned HTTP 200 `{"status":"ok","service":"browser-automation-sidecar"}`.
- No application code change was required.

`pip freeze` shows `fastapi==0.165.0`, `uvicorn==0.55.0`, `starlette==1.10.0`, `anyio==4.16.0`, `h11==0.16.0`. `pip-audit` 2.10.1 reported no findings for those five. The only findings were pillow 12.3.0 (42 advisories, fix 13.0.0), a transitive dependency of `browser-use`, left unchanged.

**Files or systems touched:** `apps/backend-py/requirements.txt`, `grok-log.md`

**Outcome:** open pull request, not merged. Not deployed.

**What was done:** Added this work log (`grok-log.md`) at the repo root, backfilled from commit and pull request history (~01:33 IST).

**Files or systems touched:** `grok-log.md`

**Outcome:** open pull request, not merged.

## 27 Nov 2026

**What was done:** Merged [#110 Use Geist, Instrument Serif, and JetBrains Mono](https://github.com/KashinathTilagul/commerce-os/pull/110) at 22:09 IST. Also on `main`:

**Files or systems touched:** UI / design

**Outcome:** merged to `main`.

## 24 Nov 2026

**What was done:** Commits on `main`:
- demo form saves the request into the ABATA AI CRM (Enquiries) instead of only opening the email app; falls back to email if the CRM can't be reached; page text updated

**Files or systems touched:** CRM / leads, email / outreach, UI / design

**Outcome:** committed to `main`.

## 23 Nov 2026

**What was done:** Commits on `main`:
- seo+ads: canonical tags and search-focused titles/descriptions on product, integrations, security and docs; Google tag + Meta Pixel switched on by NEXT_PUBLIC_GOOGLE_TAG_ID / NEXT_PUBLIC_META_PIXEL_ID

**Files or systems touched:** marketing site / pages, docs / session notes, security

**Outcome:** committed to `main`.

## 11 Nov 2026

**What was done:** Commits on `main`:
- feat(auth): add shared Continue with Google button to signup page
- perf(vercel): reduce serverless function storage by excluding unused Chromium/Sharp traces

**Files or systems touched:** auth, deploy / CI

**Outcome:** committed to `main`.

## 10 Nov 2026

**What was done:** Merged 8 pull requests: 17 commits on `main`. Notable changes include:
- [#102 Unblock production deploys and correct public health and source claims](https://github.com/KashinathTilagul/commerce-os/pull/102) (00:31 IST)
- [#103 Add the Commerce OS marketing site for review](https://github.com/KashinathTilagul/commerce-os/pull/103) (01:55 IST)
- [#104 Split the marketing site and the app across hosts](https://github.com/KashinathTilagul/commerce-os/pull/104) (02:19 IST)
- [#105 Keep marketing session checks on the marketing host](https://github.com/KashinathTilagul/commerce-os/pull/105) (02:26 IST)
- [#106 Fix signup capability constraint and hide Google sign-in](https://github.com/KashinathTilagul/commerce-os/pull/106) (02:36 IST)
- [#107 fix: prepare Commerce OS for open-source Hostinger & Docker self-hosting](https://github.com/KashinathTilagul/commerce-os/pull/107) (19:55 IST)
- [#108 fix: harden API security, fix AI model routing, and wire all OS apps](https://github.com/KashinathTilagul/commerce-os/pull/108) (20:57 IST)
- [#109 fix: patch npm advisories, remove AWS deploy workflow, and align work…](https://github.com/KashinathTilagul/commerce-os/pull/109) (21:27 IST)
- fix: deploy without the private rakazo submodule
- feat: add the Commerce OS marketing site on the app domain
- feat: split marketing and app across hosts
- fix: keep the marketing session check on the marketing host
- fix: allow system capabilities without an agent owner
- fix: patch npm advisories, remove AWS deploy workflow, and align worker keys
- fix(health): treat unconfigured external kernel as optional in serverless mode

**Files or systems touched:** deploy / CI, marketing site / pages, auth, security, voice portal / telephony, AI Employees / Sena

**Outcome:** merged to `main`.

## 9 Nov 2026

**What was done:** Commits on `main`:
- fix: Commerce OS naming, Vercel cron jobs, direct AI fallback, demo seed and read-only reviewer

**Files or systems touched:** deploy / CI

**Outcome:** committed to `main`.

## 2 Nov 2026

**What was done:** Commits on `main`:
- rebrand: Ekvaar OS → Commerce OS across all app surfaces
- fix: wrap getServerSession in try/catch to survive missing env vars

**Files or systems touched:** auth

**Outcome:** committed to `main`.

## 30 Oct 2026

**What was done:** Commits on `main`: Closed without merge [#101 chore(deps): bump undici from 7.30.0 to 7.30.1 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/101). Closed without merge [#100 chore(deps): bump fast-uri from 3.1.8 to 3.1.9 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/100).
- rebrand: Fashion OS → Commerce OS
- Add Commerce OS landing page
- Trigger deploy
- Fix: set git identity

**Files or systems touched:** marketing site / pages, deploy / CI

**Outcome:** committed to `main`.

## 18 Oct 2026

**What was done:** Closed without merge [#99 chore(deps): bump source-map-js from 1.2.1 to 1.2.2 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/99).

**Files or systems touched:** marketing site / pages

**Outcome:** pull request closed without merge.

## 17 Oct 2026

**What was done:** Closed without merge [#98 chore(deps): bump handlebars from 4.7.9 to 4.7.10 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/98).

**Files or systems touched:** repo files

**Outcome:** pull request closed without merge.

## 2 Oct 2026

**What was done:** Merged [#97 Fix slow chat sends and missing agent replies](https://github.com/KashinathTilagul/commerce-os/pull/97) at 17:51 IST. Also on `main`:
- fix: unblock chat sends and show recent agent replies

**Files or systems touched:** voice portal / telephony, app screens, AI Employees / Sena

**Outcome:** merged to `main`.

## 1 Oct 2026

**What was done:** Merged 2 pull requests: Also on `main`:
- [#95 Harden commerce, tenant access and approved publishing](https://github.com/KashinathTilagul/commerce-os/pull/95) (15:14 IST)
- [#96 fix(security): restore workspace chat with tenant isolation, rate limit ai chat, and resolve audit vulnerabilities](https://github.com/KashinathTilagul/commerce-os/pull/96) (19:14 IST)

**Files or systems touched:** security, app screens

**Outcome:** merged to `main`.

## 29 Sep 2026

**What was done:** Closed without merge [#94 chore(deps): bump undici from 7.29.0 to 7.30.0 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/94).

**Files or systems touched:** repo files

**Outcome:** pull request closed without merge.

## 13 Sep 2026

**What was done:** Closed without merge [#93 chore(deps): bump js-yaml from 4.3.1 to 4.3.2 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/93).

**Files or systems touched:** marketing site / pages

**Outcome:** pull request closed without merge.

## 11 Sep 2026

**What was done:** Closed without merge [#92 chore(deps): bump next from 16.2.12 to 16.3.4 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/92).

**Files or systems touched:** repo files

**Outcome:** pull request closed without merge.

## 6 Sep 2026

**What was done:** Commits on `main`:
- fix(security): remove hardcoded fallback secrets in oauth and security events

**Files or systems touched:** auth, security

**Outcome:** committed to `main`.

## 3 Sep 2026

**What was done:** Closed without merge [#91 chore(deps): bump fast-uri from 3.1.5 to 3.1.7 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/91).

**Files or systems touched:** repo files

**Outcome:** pull request closed without merge.

## 2 Sep 2026

**What was done:** Commits on `main`:
- feat(workforce): add Grouped View mode for bot sidebar & roster nesting bots under department groups
- feat(sidebar): nest bots under groups in left sidebars across Workforce Shell and Chat
- fix(security): resolve Dependabot alerts #59 & #60 by upgrading mysql2 to 3.24.3 and deepmerge-ts to 8.0.1

**Files or systems touched:** app screens, security

**Outcome:** committed to `main`.

## 1 Sep 2026

**What was done:** 13 commits on `main`. Notable changes include:
- fix: publish compact Workforce runtime
- fix: serve Workforce runtime from build root
- fix: restore Rakazo Workforce workspace
- fix: publish Workforce chat responsiveness
- feat: show Workforce activity and company context
- feat: bound Workforce concurrency
- fix: improve Workforce message readability
- fix: stop Workforce bot conversation loops
- …and 5 further commits the same day.

**Files or systems touched:** UI / design, app screens, deploy / CI, voice portal / telephony, AI Employees / Sena

**Outcome:** committed to `main`.

## 31 Aug 2026

**What was done:** 11 commits on `main`. Notable changes include:
- fix: restore Workforce computer runtime
- fix: require evidence for agent risk alerts
- fix: initialize Workforce deployment source
- fix: bound Workforce deployment disk usage
- fix: serialize Workforce computer image stages
- fix: publish Workforce computer outside production host
- fix: isolate GHCR credentials during deployment
- fix: slim Workforce computer runtime
- …and 3 further commits the same day.

**Files or systems touched:** deploy / CI, UI / design, voice portal / telephony, AI Employees / Sena, Android / Expo

**Outcome:** committed to `main`.

## 30 Aug 2026

**What was done:** 8 commits on `main`. Notable changes include:
- fix: stabilize embedded Workforce startup
- fix: free AWS disk before frontend rebuild
- fix: release Workforce image during AWS rebuild
- fix: isolate Workforce authentication routes
- fix: route Workforce auth without browser patch
- fix: reduce Supabase polling egress
- fix: verify Bedrock keys and brand Workforce
- fix: route Workforce integrations through Ekvaar

**Files or systems touched:** UI / design, auth, Android / Expo, Supabase

**Outcome:** committed to `main`.

## 29 Aug 2026

**What was done:** Commits on `main`:
- feat: add Ekvaar OS marketing site and docs
- feat: replace AI workspace with Rakazo Workforce
- chore: add campaign recovery utilities
- fix: deploy Rakazo Workforce inside Ekvaar OS
- fix: reclaim AWS disk before Workforce image pull
- fix: allow startup after completed Workforce image pull

**Files or systems touched:** marketing site / pages, docs / session notes, deploy / CI

**Outcome:** committed to `main`.

## 24 Aug 2026

**What was done:** Commits on `main`:
- feat(marketing): rebuild content studio workspace
- fix(ai): verify image models before activation
- fix(ai): bound image catalog discovery
- fix(ai): preserve image provider errors as JSON

**Files or systems touched:** marketing site / pages, voice portal / telephony, UI / design, lead discovery

**Outcome:** committed to `main`.

## 23 Aug 2026

**What was done:** 16 commits on `main`. Notable changes include:
- fix(security): patch pnpm transitive dependencies
- feat(krishna): add n8n node-based LLM routing
- fix(settings): repair tenant-scoped omniroute connection
- feat(settings): add verified LLM key connections
- fix(theme): apply persisted accent color
- refactor(krishna): remove voice and llm integrations
- chore: remove dead code and stale fixture data
- fix(ai): enforce tenant-owned providers and real media
- …and 8 further commits the same day.

**Files or systems touched:** UI / design, deploy / CI, security, voice portal / telephony

**Outcome:** committed to `main`.

## 22 Aug 2026

**What was done:** Merged [#90 fix: make omniroute healthcheck reliable](https://github.com/KashinathTilagul/commerce-os/pull/90) at 21:46 IST. Also on `main`:
- fix(desktop+marketing): repair shell bugs, rebuild marketing pipeline, add Content Studio
- feat(workforce): navigation redesign — live badges, quick-nav, clearer tabs
- merge: resolve PR #90 against main
- feat(ai): add realtime Krishna voice and Composio triggers

**Files or systems touched:** marketing site / pages, voice portal / telephony, UI / design, CRM / leads

**Outcome:** merged to `main`.

## 21 Aug 2026

**What was done:** Merged [#89 feat(omniroute): integrate OmniRoute as single AI routing layer](https://github.com/KashinathTilagul/commerce-os/pull/89) at 12:49 IST. Also on `main`:
- fix: resolve docker-compose.yml merge conflict with main
- fix: make omniroute healthcheck reliable
- fix(deploy): align omniroute container health
- fix(frontend): repair latest compile errors

**Files or systems touched:** deploy / CI, tests

**Outcome:** merged to `main`.

## 20 Aug 2026

**What was done:** Merged [#88 Session/agent 02bc07f5 35f7 4d0e 9335 0ce1f09323db](https://github.com/KashinathTilagul/commerce-os/pull/88) at 21:53 IST. Also on `main`:
- fix: use result.images[0] for AI SDK v7 generateImage response
- fix: remove duplicate omniroute service from docker-compose.yml

**Files or systems touched:** auth, voice portal / telephony, AI Employees / Sena, deploy / CI

**Outcome:** merged to `main`.

## 19 Aug 2026

**What was done:** Merged 2 pull requests: 25 commits on `main`. Notable changes include:
- [#86 AI Workforce: Model selection UI, References tab, Overview improvements](https://github.com/KashinathTilagul/commerce-os/pull/86) (09:31 IST)
- [#87 feat(n8n): add daily agent learning workflow](https://github.com/KashinathTilagul/commerce-os/pull/87) (18:35 IST)
- feat(ai): add Hugging Face serverless router and FLUX image generation support
- Merge origin/main with Hugging Face image and text support
- feat(ui): implement auto-save and model selection in settings
- refactor(ui): allow passing apiKey to bedrock model resolution
- feat(ui): add references tab to agent workspace
- refactor(ui): update file icons in references tab
- Merge session branch: AI model selection UI, References tab, Workforce overview
- fix: vision model routing + overview UI fixes + model vision indicators
- …and 15 further commits the same day.

**Files or systems touched:** UI / design, auth, voice portal / telephony, AI Employees / Sena, deploy / CI, marketing site / pages

**Outcome:** merged to `main`.

## 17 Aug 2026

**What was done:** Merged 3 pull requests: Also on `main`:
- [#83 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/83) (14:07 IST)
- [#84 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/84) (15:14 IST)
- [#85 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/85) (23:53 IST)
- feat: auto-executing AI workforce with brand-true UGC reels
- fix: unblock brand-conflict image tasks and harden secret/JSON handling
- Merge remote-tracking branch 'origin/main' into fix/overrides-dedupe-and-stray-dir
- fix(image): fall back across OmniRoute URLs on connect errors
- chore(deps): override deepmerge-ts to 8.0.1 (CVE-2026-40345)

**Files or systems touched:** marketing site / pages

**Outcome:** merged to `main`.

## 16 Aug 2026

**What was done:** Merged 3 pull requests: Also on `main`:
- [#80 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/80) (02:01 IST)
- [#81 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/81) (13:28 IST)
- [#82 Fix/overrides dedupe and stray dir](https://github.com/KashinathTilagul/commerce-os/pull/82) (14:44 IST)
- fix(agents): make agent task execution honest and reliable
- Merge remote-tracking branch 'origin/main' into fix/overrides-dedupe-and-stray-dir
- fix(ai): make OmniRoute routing reach a live gateway
- fix(krishna): stop echo replies and cut voice latency

**Files or systems touched:** voice portal / telephony, AI Employees / Sena

**Outcome:** merged to `main`.

## 15 Aug 2026

**What was done:** Merged 11 pull requests: 25 commits on `main`. Notable changes include:
- [#70 feat(frontend): add publication coordinator for campaign revisions](https://github.com/KashinathTilagul/commerce-os/pull/70) (01:29 IST)
- [#69 Tenant-safe AI workspace, embedded automation, and founder UX](https://github.com/KashinathTilagul/commerce-os/pull/69) (01:30 IST)
- [#71 Fix production infrastructure bootstrap](https://github.com/KashinathTilagul/commerce-os/pull/71) (11:52 IST)
- [#72 Prevent deployment disk exhaustion](https://github.com/KashinathTilagul/commerce-os/pull/72) (12:27 IST)
- [#73 fix(deploy): fit frontend build on production runner](https://github.com/KashinathTilagul/commerce-os/pull/73) (12:59 IST)
- [#74 fix(deploy): shrink production frontend runtime](https://github.com/KashinathTilagul/commerce-os/pull/74) (13:18 IST)
- [#75 fix(deploy): install pinned Buildx plugin](https://github.com/KashinathTilagul/commerce-os/pull/75) (13:20 IST)
- [#76 fix(db): backfill tenant settings before schema sync](https://github.com/KashinathTilagul/commerce-os/pull/76) (13:33 IST)
- [#78 build(deps-dev): bump js-yaml from 4.3.0 to 4.3.1 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/78) (16:33 IST)
- [#79 build(deps): bump glob and eslint-config-next in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/79) (16:33 IST)
- [#77 Session/agent 02bc07f5 35f7 4d0e 9335 0ce1f09323db](https://github.com/KashinathTilagul/commerce-os/pull/77) (16:33 IST)
- Add embedded automation and agent services
- Isolate tenant credentials and execution
- Improve founder workspace and deployment safety
- docs: update terminology in README to reflect AI Workforce branding
- Prevent duplicate service pulls during deploy
- test(frontend): add puppeteer and browser testing utility
- feat(auth): enable password login for Google users
- feat(infra): comprehensive production readiness improvements
- …and 3 further commits the same day.

**Files or systems touched:** deploy / CI, UI / design, voice portal / telephony, AI Employees / Sena, auth, marketing site / pages

**Outcome:** merged to `main`.

## 14 Aug 2026

**What was done:** Merged [#68 Add n8n marketing studio to Ekvaar OS](https://github.com/KashinathTilagul/commerce-os/pull/68) at 14:38 IST. 8 commits on `main`. Notable changes include:
- Ekvaar OS — production baseline
- Add n8n marketing automation workspace
- Route generated marketing to Founder Inbox
- Fix n8n output parsing and API timeout
- Block incomplete marketing approvals
- Add OAuth-first marketing channel controls
- Add per-agent human voice configuration
- Use saved model routing and add OmniRoute

**Files or systems touched:** marketing site / pages, voice portal / telephony, auth, AI Employees / Sena

**Outcome:** merged to `main`.

## 13 Aug 2026

**What was done:** Merged 2 pull requests:
- [#45 Rework: Ekvaar Deployment Fix & Docs Polish](https://github.com/KashinathTilagul/commerce-os/pull/45) (23:14 IST)
- [#67 chore: ponytail audit cleanup + dead file removal](https://github.com/KashinathTilagul/commerce-os/pull/67) (23:26 IST)

**Files or systems touched:** docs / session notes, deploy / CI

**Outcome:** merged to `main`.

## 10 Aug 2026

**What was done:** Merged 5 pull requests:
- [#62 feat: complete campaign workforce operations](https://github.com/KashinathTilagul/commerce-os/pull/62) (00:21 IST)
- [#63 fix: plan only the workforce a request needs](https://github.com/KashinathTilagul/commerce-os/pull/63) (00:26 IST)
- [#64 fix: honor exact reply requests](https://github.com/KashinathTilagul/commerce-os/pull/64) (00:53 IST)
- [#65 fix: complete AI workforce workflows](https://github.com/KashinathTilagul/commerce-os/pull/65) (09:06 IST)
- [#66 fix: parse multiline generated media data](https://github.com/KashinathTilagul/commerce-os/pull/66) (09:43 IST)

**Files or systems touched:** deploy / CI

**Outcome:** merged to `main`.

## 9 Aug 2026

**What was done:** Merged 26 pull requests:
- [#35 Fix Dockerfile BuildKit incompatibility](https://github.com/KashinathTilagul/commerce-os/pull/35) (14:01 IST)
- [#36 Add Jarvis voice preset (British male, deep, authoritative) to voice-config.ts](https://github.com/KashinathTilagul/commerce-os/pull/36) (14:14 IST)
- [#40 Fix Supabase deployment configuration](https://github.com/KashinathTilagul/commerce-os/pull/40) (14:38 IST)
- [#37 Consolidate duplicate docs and clean up docs/ directory](https://github.com/KashinathTilagul/commerce-os/pull/37) (14:53 IST)
- [#39 Tune backend Edge TTS SSML for Jarvis voice style](https://github.com/KashinathTilagul/commerce-os/pull/39) (14:56 IST)
- [#41 Overhaul Jarvis panel UI with Iron Man JARVIS aesthetic (orb, HUD scan-lines, cyan glow)](https://github.com/KashinathTilagul/commerce-os/pull/41) (14:58 IST)
- [#38 Polish README.md for GitHub profile landing page](https://github.com/KashinathTilagul/commerce-os/pull/38) (15:01 IST)
- [#44 Fix production Docker disk exhaustion](https://github.com/KashinathTilagul/commerce-os/pull/44) (15:07 IST)
- [#42 Krishna Jarvis — Voice & UI Upgrade](https://github.com/KashinathTilagul/commerce-os/pull/42) (15:12 IST)
- [#43 docs: add CONTRIBUTING.md and CHANGELOG.md](https://github.com/KashinathTilagul/commerce-os/pull/43) (15:13 IST)
- [#46 Fix Edge middleware production build](https://github.com/KashinathTilagul/commerce-os/pull/46) (15:29 IST)
- [#47 fix(deploy): copy Prisma config into runtime image](https://github.com/KashinathTilagul/commerce-os/pull/47) (15:55 IST)
- [#48 fix(deploy): route Supabase through IPv4 pooler](https://github.com/KashinathTilagul/commerce-os/pull/48) (16:21 IST)
- [#49 fix(deploy): configure pooler TLS compatibility](https://github.com/KashinathTilagul/commerce-os/pull/49) (16:24 IST)
- [#50 fix(deploy): force config-only container restart](https://github.com/KashinathTilagul/commerce-os/pull/50) (16:29 IST)
- [#51 fix(deploy): normalize existing Supabase pooler URLs](https://github.com/KashinathTilagul/commerce-os/pull/51) (16:41 IST)
- [#52 fix(deploy): trust Supabase database CA](https://github.com/KashinathTilagul/commerce-os/pull/52) (16:44 IST)
- [#53 fix(auth): validate organization membership from database](https://github.com/KashinathTilagul/commerce-os/pull/53) (17:12 IST)
- [#54 fix: return Krishna action results](https://github.com/KashinathTilagul/commerce-os/pull/54) (18:48 IST)
- [#55 fix: support legacy Docker Compose builds](https://github.com/KashinathTilagul/commerce-os/pull/55) (18:50 IST)
- [#56 chore: remove automatic Ponytail audit](https://github.com/KashinathTilagul/commerce-os/pull/56) (18:56 IST)
- [#57 fix: make Krishna voice input push-to-talk](https://github.com/KashinathTilagul/commerce-os/pull/57) (19:05 IST)
- [#58 Add autonomous campaign workforce foundation](https://github.com/KashinathTilagul/commerce-os/pull/58) (23:00 IST)
- [#59 Fix production roster synchronization](https://github.com/KashinathTilagul/commerce-os/pull/59) (23:24 IST)
- [#60 feat: launch campaigns through digital workforce](https://github.com/KashinathTilagul/commerce-os/pull/60) (23:33 IST)
- [#61 feat: run campaign employees automatically](https://github.com/KashinathTilagul/commerce-os/pull/61) (23:39 IST)

**Files or systems touched:** deploy / CI, UI / design, voice portal / telephony, Supabase, auth, docs / session notes

**Outcome:** merged to `main`.

## 4 Aug 2026

**What was done:** Merged 6 pull requests: Closed without merge [#34 chore(deps): bump fast-uri from 3.1.4 to 3.1.5 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/34). Closed without merge [#27 chore(deps): bump postcss from 8.5.22 to 8.5.23 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/27).
- [#28 Turn digital employees into a workboard](https://github.com/KashinathTilagul/commerce-os/pull/28) (13:11 IST)
- [#29 Render employee artifacts in the workboard](https://github.com/KashinathTilagul/commerce-os/pull/29) (15:32 IST)
- [#30 Generate real employee image deliverables](https://github.com/KashinathTilagul/commerce-os/pull/30) (16:18 IST)
- [#31 Fall back to OpenRouter for image generation](https://github.com/KashinathTilagul/commerce-os/pull/31) (17:48 IST)
- [#32 Remove Qikink desktop application](https://github.com/KashinathTilagul/commerce-os/pull/32) (18:06 IST)
- [#33 Add product launch workflow foundation](https://github.com/KashinathTilagul/commerce-os/pull/33) (19:07 IST)

**Files or systems touched:** AI Employees / Sena, deploy / CI, marketing site / pages

**Outcome:** some work merged to `main`; see pull request states above.

## 3 Aug 2026

**What was done:** Merged 5 pull requests:
- [#22 Replace Krishna with command HUD](https://github.com/KashinathTilagul/commerce-os/pull/22) (16:46 IST)
- [#23 Reset deployment runner to main](https://github.com/KashinathTilagul/commerce-os/pull/23) (16:49 IST)
- [#24 Integrate Krishna HUD into desktop](https://github.com/KashinathTilagul/commerce-os/pull/24) (17:12 IST)
- [#25 Center and refine Krishna desktop HUD](https://github.com/KashinathTilagul/commerce-os/pull/25) (17:54 IST)
- [#26 Animate Krishna with particle field](https://github.com/KashinathTilagul/commerce-os/pull/26) (18:11 IST)

**Files or systems touched:** deploy / CI

**Outcome:** merged to `main`.

## 2 Aug 2026

**What was done:** Merged 9 pull requests:
- [#13 Fix organization-scoped Composio execution](https://github.com/KashinathTilagul/commerce-os/pull/13) (00:19 IST)
- [#14 Use durable organization-scoped Shopify OAuth](https://github.com/KashinathTilagul/commerce-os/pull/14) (00:43 IST)
- [#15 Fresh multi-tenant onboarding and Shopify write access](https://github.com/KashinathTilagul/commerce-os/pull/15) (01:27 IST)
- [#16 Fix production tenant reset Prisma client](https://github.com/KashinathTilagul/commerce-os/pull/16) (01:45 IST)
- [#17 Recover onboarding after tenant reset](https://github.com/KashinathTilagul/commerce-os/pull/17) (09:11 IST)
- [#18 Fix Krishna provider keys and structured responses](https://github.com/KashinathTilagul/commerce-os/pull/18) (11:09 IST)
- [#19 Fix Shopify data sync and revenue visibility](https://github.com/KashinathTilagul/commerce-os/pull/19) (11:29 IST)
- [#20 Show imported Shopify customers and lifetime revenue](https://github.com/KashinathTilagul/commerce-os/pull/20) (12:02 IST)
- [#21 Make Krishna voice chat continuous](https://github.com/KashinathTilagul/commerce-os/pull/21) (12:28 IST)

**Files or systems touched:** app screens, auth, voice portal / telephony

**Outcome:** merged to `main`.

## 1 Aug 2026

**What was done:** Merged [#12 add Shopify admin integration config](https://github.com/KashinathTilagul/commerce-os/pull/12) at 23:57 IST.

**Files or systems touched:** repo files

**Outcome:** merged to `main`.

## 24 Jul 2026

**What was done:** Merged 3 pull requests: Closed without merge [#10 chore(deps): bump fast-uri from 3.1.3 to 3.1.4 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/10). Closed without merge [#9 chore(deps): bump sharp from 0.34.5 to 0.35.0 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/9).
- [#5 chore(deps): bump next-auth from 4.24.14 to 4.24.15 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/5) (14:04 IST)
- [#6 chore(deps): bump @auth/core and @auth/prisma-adapter in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/6) (14:04 IST)
- [#11 chore(deps): bump @hono/node-server and prisma in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/11) (14:08 IST)

**Files or systems touched:** auth

**Outcome:** some work merged to `main`; see pull request states above.

## 23 Jul 2026

**What was done:** Closed without merge [#8 chore(deps): bump postcss from 8.5.10 to 8.5.12 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/8). Closed without merge [#7 chore(deps): bump next from 16.2.10 to 16.2.11 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/7).

**Files or systems touched:** marketing site / pages

**Outcome:** pull request closed without merge.

## 19 Jul 2026

**What was done:** Merged [#4 chore(deps): bump next from 14.2.30 to 16.2.10 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/4) at 18:09 IST.

**Files or systems touched:** repo files

**Outcome:** merged to `main`.

## 13 Jul 2026

**What was done:** Closed without merge [#3 chore(deps): bump uuid from 11.1.1 to 14.0.0 in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/3). Closed without merge [#2 chore(deps): bump js-yaml and @mdxeditor/editor in /apps/frontend](https://github.com/KashinathTilagul/commerce-os/pull/2).

**Files or systems touched:** UI / design, marketing site / pages

**Outcome:** pull request closed without merge.

## 22 Jun 2026

**What was done:** Closed without merge [#1 Install Vercel Speed Insights for project](https://github.com/KashinathTilagul/commerce-os/pull/1).

**Files or systems touched:** deploy / CI

**Outcome:** pull request closed without merge.

