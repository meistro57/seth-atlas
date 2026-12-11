# Meta-Bridge Patterns — Standing Editorial Procedure

**Owner:** Lewis (main) · authorized by Mark, 2026-12-10 · **Last reviewed:** 2026-12-10 (r1)

This file is the durable, versioned record of how the Meta-Bridge Patterns thread in this
repository is kept updated. It lives in-repo so it travels with the site and cannot drift
from the data it governs.

## What this covers

Only the `mbp-*` comparative thread in `assets/data/research.json`, its note
`research/mbp-01-meta-bridge-patterns.md`, and its renderer `js/mbp.js` + the
`#mbp-archive` section of `index.html`. It does **not** govern the Seth (`c1`–`c15`,
`mb-*`) or AOR (`aor-*`) threads.

## What qualifies as a publishable update

An update is warranted only when a completed research pass produced **source-linked,
general, non-personal** findings that are:

- new (not already carried by an existing `mbp-` entry or correction),
- attributable to a real public source with a real locator (collection + chunk index, or
  an explicit "no corpus locator"), and
- distinct from both Seth and AOR material.

If nothing meaningful is produced, **skip** — no filler, no version bump, no churn.

## What must never appear here

- No private archive, personal examples, or chat excerpts.
- No unpublished collaborator work (e.g. Grommet's local sources, which are **not** in
  `mb_chunks` and are never cited).
- No secrets, internal paths, ports, or internal IDs.
- No Seth character offsets on an `mbp-` entry, and no fabricated locator of any kind.
- No claim of documented influence where only resemblance was shown.
- No support, implied or explicit, for any Seth mechanism.

If attribution or privacy is uncertain, **omit or hold for review** — do not publish.

## Procedure (per update)

1. Confirm the finding is genuinely new and source-linked (re-run the retrieval against
   `mb_chunks`, note the collection + chunk index, and copy the exact fragment).
2. Label each entry: `explicit` (source statement), `inferred` (our reading),
   `negative` (measured absence), or `annotation` (note about our own method).
3. Append a new `mbp-N` claim (next free integer) to `claims[]` in
   `assets/data/research.json`; never edit or delete a published entry. A superseded
   claim goes in the note's "Corrections of record" section, never over the original.
4. If a source is a translation, say so and carry the limit.
5. Update the note's version index (new version line, "Superseded-by" on the prior), the
   dated "Added" field, and `metaBridgePatterns` in the JSON (version, added, and any new
   `phase_artifacts`).
6. Validate, in order:
   - `python3 -c "import json; json.load(open('assets/data/research.json'))"` parses;
   - every existing claim id, offset, and correction is byte-unchanged (diff must be
     strictly additive to `claims[]` and the `mbp-*` note/section);
   - `node --check js/mbp.js` and `node --check js/landing.js` pass;
   - `grep` confirms no internal path/port/secret in the diff.
7. Commit on a feature branch, open/refresh a PR against `main`, and get a second-agent
   review before merge — the same discipline as AOR. Record the commit SHA and the
   publication URL in the handoff receipt.
8. After Pages deploys, verify the rendered section at
   `https://meistro57.github.io/seth-atlas/` (the `#mbp-archive` section shows the new
   entry with its locator) and record that verification.

## Trigger and autonomy (stated plainly, no false autonomy)

There is **no** existing mechanism that runs this procedure automatically without a
prompt. The environment has systemd user timers (`lewis-inbox-watchdog.timer` every 15
min, `completion-watcher.timer`, etc.) and a heartbeat facility, but none of them is wired
to *review, edit, and publish* to a public repository — nor should one be wired to push
publicly without review, because a self-editing public site is a consequential surface.

The **smallest scheduling option**, if Mark wants it, is a systemd user timer that runs a
read-only *candidate-gathering* script (detects new completed research and stages a diff
for review), leaving the final review/merge/push to a human-authorized step. Until that is
built, each update is triggered by an explicit handoff, and the procedure above is the
record of how that handoff is executed.
