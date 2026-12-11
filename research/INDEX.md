# Seth Atlas — Research Archive

**Preamble.** This investigation established one mechanism operating within one domain (sleep paralysis: one process, many labels), found no positive evidence for a mechanism spanning domains, and its accumulated value is the record of what was tested and what failed, not the conclusions.

Permanent identifiers never change; versions beneath them are added, never edited. Superseded versions stay visible. The audit verdict is a machine-readable field, not prose.

## Versions (machine-readable)

| Identifier | Version | Hash | Verdict | Verdict date | Superseded-by |
|------------|---------|------|---------|--------------|---------------|
| MB-I | r1 | `cb74c6f93b52ae0a15513de4515170f7b56cfc1c6939312d97caea18cb53017c` | internal | — | — |
| MB-II | r1 | `2bd006efe8235b82fc1c5a60c3a3e931281ae8ef9e6bca6b80783791cda88415` | audited | 2026-11-02 | MB-IIA/r1 |
| MB-IIA | r1 | `c8edc00e5ecf955f92a1c3f0abc8d601b18cf60e9df5de3faba2c7ed17d131ad` | audit record | 2026-11-02 | — |
| MB-III | r1 | `e38b03a5858e59f3431179c88204233e8eaf15384f25f1a9030d0b12b868c831` | audited | 2026-11-02 | MB-III/r1 §11 |
| MB-IV | r1 | `74560d596bce9ec6e55b5d94b8b182675f5598ec531c2485537acc6022ee23e0` | audited (erratum) | 2026-11-02 | MB-IV/r1 E-1..E-4 |
| MB-V | r1 | `c5911273de8cfe8d0309b764fa17d7bf894b2d81e67751e611ed60887b8e44c1` | PASS | 2026-11-02 | MB-V/r2 (pending) |
| MB-VI | r2 | 8523 B, sha256 ac8268aebb37525260a584b292ffe7b8831b1805809f74ed3ad2bfea0337c251 | **PASS-WITH-AMENDMENTS** (Ohm) | 2026-11-03 | MB-VI/r3 (pending) |
| MB-XREF | r1 | `67e5bfa994feb6e14a7d86b2c1be285d7cd9e77b466f66d4e20506045c0f7b54` | reviewed (bounded) | 2026-11-02 | — |
| MB-ATLAS | r1 | `b64d252da583ac2aca4fe8a0b0e5b373ef924f807f11457185a4038a8a90c67b` | PASS | 2026-11-02 | — |
| AOR-1 | r1 | hash of the published note, recorded at commit | internal — self-reviewed, **no independent audit** | 2026-12-03 | — |
| MBP-1 | r1 | hash of the published note, recorded at commit | internal — self-reviewed, **no independent audit** | 2026-12-10 | — |

## MB-V §5 — unapplied amendments (visible, do not read r1 as current)

The published r1 protocol is known to be defective in ways already diagnosed. These four amendments are **not** in the published file and a reader who sees only r1 would take a flawed protocol as current:

- **Baseline** — the uniform 1/6 chance assumption is wrong; needs an empirical baseline by label permutation.
- **P1 restatement** — non-recovery is a null, not evidence for a shared generator.
- **Positive control** — mandatory gate (A3); without it P1 and P5 are indistinguishable.
- **Gradient** — withdrawn, recorded "not supported", not refuted.

When authored and verified they become MB-V/r2 with a new hash. r1 stays visible, marked superseded.

## MB-VI r2 — three amendments outstanding (verdict PASS-WITH-AMENDMENTS, not final)

Ohm audited r2 at hash ac8268ae and returned PASS-WITH-AMENDMENTS. Three amendments are outstanding and NOT in the r2 bytes:

- **A1 (corpus quantification)** — the "searched-holdings absence" must carry a number and date in the verdict line itself: what corpus, how many claims, searched when. A negative finding's only strength is the size of the net.
- **A2 (falsifier)** — the S3 core positive claim needs an explicit falsifier stated (what would break it).
- **A3 (Urantia 112:3.7 addendum)** — reserved; Hope's final correction has not yet been delivered. Verdict on anything touching Thought Adjusters is held until it lands.

These land as MB-VI/r3 with a new hash. r2 stays visible, marked superseded.

## MBP-1 — Meta-Bridge Patterns comparative thread (published 2026-12-10)

A third research thread, not a Seth version and not an AOR version. Note:
[`mbp-01-meta-bridge-patterns.md`](mbp-01-meta-bridge-patterns.md). Standing editorial
procedure: [`EDITORIAL-PROCEDURE.md`](EDITORIAL-PROCEDURE.md). Locator conventions:
[`SOURCE-LOCATORS.md`](SOURCE-LOCATORS.md). Tracking: https://github.com/meistro57/seth-atlas/issues/1

- **Verdict:** `internal`. Self-reviewed against stored passages; **not independently audited.**
- **Namespace:** entries carry ids beginning `mbp-`. Distinct from `aor-*` and from `c1`–`c15` / `mb-*`.
- **Locator type:** collection + chunk index (or "no corpus locator"), **never** a Seth character offset.
- **Subject:** recurring general, non-personal descriptions of recognition, knowing, analogy, and perspective, mapped across independent traditions as a pattern map — not a shared mechanism and not support for Seth metaphysics.
- **Coverage:** partial by design, and labelled as such in the note.

## AOR-1 — Architecture of Reality comparative thread (published 2026-12-03)

A separate research thread, not a Seth version. Note: [`aor-01-architecture-of-reality.md`](aor-01-architecture-of-reality.md). Locator conventions: [`SOURCE-LOCATORS.md`](SOURCE-LOCATORS.md). Tracking: https://github.com/meistro57/seth-atlas/issues/1

- **Verdict:** `internal`. Self-reviewed against stored passages; **not independently audited.**
- **Locator difference:** AOR entries carry a collection + chunk index, **never** a Seth character offset.
- **Main result:** three incompatible answers to what bounds a relation — conceptual, ontological, energetic. None settled.
- **Counterexample carried against itself:** hierarchy recurs in form, not content.
- **Negative result:** the primary ancient texts this thread needs are absent from the holdings reviewed. These are acquisition candidates, not ingested material.
- **Coverage:** partial by design, and labelled as such in the note.

## Verdict legend

- **PASS** / **PASS-WITH-AMENDMENTS** / **REVISE** / **BLOCK** — Ohm's verdicts, bound to the exact hash reviewed.
- **internal** — produced and logged, no independent review; must not read as a finding.
- **pending** — a version exists but has not been reviewed; distinguishable from "verdict withheld."
- **audited** — reviewed, with corrections recorded in the superseded-by target.
- A differing hash means the file differs from what was reviewed.

## Drive artifacts

- MB-V/r1: https://drive.google.com/open?id=1jMmq_1dw2XeSojRMsR2Phb6tLzcEsyQ-
- MB-I/r1 Drive ID: 1OAC9RCKT0OsPnrtBblfr4RnG0rJuuN8m
