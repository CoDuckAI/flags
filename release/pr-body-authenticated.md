## Release readiness — 2026-09-04

Release-preparation head: `02ef3996c1bedee0532f63e75a8a31a9094b68bb`.

- Rewritten [README](https://github.com/CoDuckAI/flags/blob/feat/oss-sdk-v1/README.md), executable quickstart and live-rollout examples, targeting/production guides, package documentation, issue template and maintainer release instructions.
- All six `0.1.0` archives pass clean-consumer installation, ESM/CommonJS loading, strict TypeScript declaration checks, and actual live release/kill-switch outcomes. Clean-source receipt and SHA-256/SHA-512 hashes are generated with `pnpm release:pack`.
- [Exact-head CI](https://github.com/CoDuckAI/flags/actions/runs/33838645506) passed on **Node 22 and 24**: 71 SDK tests, 3 release-policy tests, docs checks, package validation, 9 real protocol assertions, benchmark and isolated packed-package consumption.
- The supported minimum is Node **22.13+**. The initial Node 20 matrix exposed the build tools' newer Node requirement; requirements now match the verified release toolchain.
- Optional OpenFeature declaration compatibility is checked with TypeScript 5.9.3 and `@types/node` 24.13.3. The upstream OpenFeature 1.23.0 / Node 26 type conflict is documented, not suppressed.
- The manually dispatched npm workflow requires an approved tag on main, clean source, matching versions and verified archive integrity. It is prepared, **not yet proven by an actual npm publication**.
- Repository is now **public**, with anonymous access verified after the maintainer's approval. This PR is still **unmerged**. npm terminal authentication is now verified after the maintainer-authorized web/email login flow; package-scope permissions still need verification before publishing. Merge and v0.1.0 release decisions remain pending. No tag, GitHub release or npm package was published.
- A fresh bounded dependency-advisory audit timed out; it is not a current passing audit claim.

The SDK implementation under `packages/*/src/` has not changed since the browser-tested commit below. Packaging checks are fresh; the browser recordings remain the earlier, explicitly scoped evidence, including their full-playback-review limitation.

---

## Summary

- Build the headless `@coduck/flags` runtime with synchronous local evaluation, static/file/HTTP sources, SSE refresh, polling recovery, last-known-good cache, and explicit staleness.
- Add zero-dependency core evaluation, strict ruleset validation, JSON Schema, deterministic bucketing, targeting, segments, typed variations, and cross-language compatibility vectors.
- Add a UI-independent management SDK and an optional embeddable authenticated HTTP/SSE reference server with optimistic concurrency and atomic file persistence.
- Add an OpenFeature server provider, MIT/security/contribution docs, package metadata, CI, property/adversarial stress tests, package smoke tests, benchmark, and recorded browser proof.
- No CLI or UI ships. The browser application under `proof/` exists only to make the actual headless SDK behavior observable.

## Original SDK verification baseline

- `pnpm check`: 71 tests passed across 7 files; formatting, types, builds, all six package manifests, and ESM/CommonJS loading for all five code packages passed.
- Coverage: 79.09% statements, 76.39% branches, 85.57% functions, 82.85% lines.
- Stress: 1,000,000 evaluations over every 1%-100% ramp with no selected identity removed; 1,000,000 distribution samples; 24 simultaneous writers with no lost mutation.
- `pnpm proof`: 9/9 live protocol assertions, using built packages and real authenticated HTTP/SSE.
- `pnpm proof:browser`: 38/38 assertions, eight recorded journeys, 23 screenshots, five viewport sizes, eight raw WebMs and eight cursor-baked MP4s.
- `pnpm benchmark`: 1,000,000 evaluations at 18.8M operations/sec on the development machine; result checksum verified. This is a local microbenchmark, not a production throughput promise.
- `git diff --check` and full video decode validation passed. Reporter template remains verbatim.
- The fresh production dependency audit could not complete because npm's advisory endpoint failed; it is not claimed as a current passing audit.

Tested code: `9115c009e93647dde8c99863c8238d1c98eb1296`, with `codeDirty: false` and the actual process cwd verified. The subsequent evidence commit changes no SDK or runner source.

[Assertion ledger](https://github.com/CoDuckAI/flags/blob/feat/oss-sdk-v1/proof/flags-sdk/REPORT.md) · [Interactive proof page — download and open locally](https://github.com/CoDuckAI/flags/blob/feat/oss-sdk-v1/proof/flags-sdk/REPORT.html) · [Detailed scope and limitations](https://github.com/CoDuckAI/flags/blob/feat/oss-sdk-v1/proof/flags-sdk/VALIDATION.md)

## ✅ PROVEN — 38/38 assertions across 8 journeys

| journey | promise | steps |
| --- | --- | ---: |
| 01-live-rollout | A running application receives a percentage rollout live, without restarting or evaluating over the network. | ✅ 8/8 |
| 02-sticky-exclusion | A percentage rollout includes an early cohort while a holdout remains excluded. | ✅ 3/3 |
| 02a-unselected-cohort | An account outside the percentage boundary remains on the established experience. | ✅ 1/1 |
| 02b-sticky-expansion | Expanding a rollout admits the next cohort without removing the original cohort. | ✅ 4/4 |
| 03-kill-switch | The kill switch overrides even a 100% rollout immediately. | ✅ 5/5 |
| 04-persistence | A published rollout survives a full control-plane restart. | ✅ 4/4 |
| 05-outage-recovery | An outage marks configuration stale while the last valid value remains active, then recovers. | ✅ 6/6 |
| 06-safety-boundaries | Read credentials, malformed rulesets, and stale concurrent writers cannot corrupt the active revision. | ✅ 7/7 |

## Honest boundaries

- Browser proof uses a local real consumer, disk store and real HTTP/SSE—not a CoDuck PR deployment or production integration.
- All screenshots and video storyboards were inspected. Automated full 1x playback review in the Codex browser was blocked by its local-file URL policy and is not claimed complete. The self-contained HTML and complete recordings are committed for direct review.
- Not merged, npm-published, integrated into CoDuck, or guaranteed bug-free.
- The reference server is single-node. Production multi-node deployments need a shared `RulesetStore` implementation and normal edge/TLS controls.
