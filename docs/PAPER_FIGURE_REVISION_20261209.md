# Local paper/interface revision, 9 December 2026

> 13 December 2026 terminology update: the current UI now uses mode labels `(1)` to `(3)` (Empirical Mode, Trace Replay Mode, Assumption Mode) and policy labels `(a)` to `(d)` (semantic sequential, parallel broadcast, random sequential, single database). The numbered/lettered mapping described below records the earlier 9 December revision. Use the new screenshot and matching caption for the revised manuscript.

This is a local, unpublished revision of the existing release. No model is
retrained, no physical experiment is rerun, and no new performance result is
claimed.

## Interface

- The left sidebar exposes the three evidence modes as radio cards `(a)` to `(c)`.
- The four policies are visible as cards `(1)` to `(4)`; their values and API
  configuration remain unchanged. Unsupported single-database choices are disabled
  outside empirical mode.
- Short descriptions are visible on every card. Longer field definitions are in
  Optional settings; Quick guide explains the workflow.
- Whole-number means display as `3`, not `3.00`. Fractional means, such as `1.96`,
  remain fractional rather than being misleadingly rounded to a whole worker.
- The p95 card is explicitly retrieval/search completion time. It is not TTFT.
  `render()` reads `summary.retrieval_ms.p95`; the recorded generation backend uses
  `stream: false` and has no first-token arrival timestamp.
- `/?paper=1` uses a stable two-column capture layout without a page hero/title.
  The normal page remains responsive.

## Recorded example

`/recorded-example.html?compact=1` renders an archived measured API exchange for
case `pg35-027`, policy `broadcast`, recorded on 12 October 2026. It does not
contact a lab worker or an LLM. The question and full response remain unchanged
in `web/recorded-example.json`; the page displays the first response paragraph.
The source-file hash and query identifier are retained. The displayed retrieval,
generation and client times are separate measurements, not TTFT.

Both `simulator/web/` and `web-demo/public/` use the same interface files. The
optional hosted adapter was not deployed by this revision.

## Figures

The figure asset package accompanies the local revision separately. Existing
Figures 6 and 7 are combined as one four-panel Figure 6. Top-level chart titles
and embedded captions are removed; captions remain external in LaTeX. The old
numeric source tables and calibrated artifacts are unchanged. The two top panels
of new Figure 6 are candidate-list replay; the two bottom panels are unvalidated
worker-count assumptions. Their evidence levels must not be conflated.

## Validation

- Existing laboratory tests: 38 passed.
- Existing simulator tests: 13 passed.
- Browser checks cover empirical sequential search, trace settings, assumption
  settings with eight workers, consolidated search, fallback from unsupported
  single/trace configuration, reset, CSV download, quick guide and archived output.
- Whole-number and fractional visit means were both observed in the browser.
- No browser console errors were recorded.

Primary metric reference:
https://docs.nvidia.com/nim/benchmarking/llm/metrics
