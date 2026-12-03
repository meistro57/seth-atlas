# AOR-1 — Architecture of Reality: comparative research note

**Version:** r1 · **Added:** 2026-12-03 · **Status:** internal — self-reviewed, **not independently audited**
**Tracking:** https://github.com/meistro57/seth-atlas/issues/1
**Author:** Kepler · authorized by Mark, 2026-12-03

---

## What this thread is, and what it is not

A separate line of investigation from the Seth work, published alongside it because both
run on the same evidence discipline. It asks one working question:

> Is reality a hierarchy of interacting systems, where the properties of each level emerge
> through its relationship with the others?

That is a question, not a finding. **Nothing in this thread supports any Seth mechanism,
and nothing in the Seth investigation bears on it.** The two are kept in separate
identifier namespaces (`aor-*` versus `c1`–`c15`, `mb-*`) precisely so a reader cannot
mistake one for the other.

## Locator policy — read this before checking any entry

This repository's Seth claims carry **character offsets** into one verified extraction
(SHA-256 `a96cae0e…`, 1,123,310 bytes). The comparative entries carry a **different kind
of locator**: a collection name plus a chunk index into a stored corpus, or an explicit
statement that no corpus locator applies.

- A comparative entry **never** carries a Seth character offset.
- Conversely, the comparative corpus uses chunk positions, not character positions —
  the two numbering systems are unrelated and must not be interchanged. The general
  distinction is in `SOURCE-LOCATORS.md`.
- Where a claim is a reading of several texts rather than a statement in one, the entry
  says so and lists all the chunk sources it rests on.

## Version index

| Identifier | Version | Verdict | Review status | Superseded-by |
|---|---|---|---|---|
| AOR-1 | r1 | internal | self-reviewed against stored passages; **no independent audit** | — |

Per the archive convention: identifiers never change, versions are added and never edited,
superseded versions stay visible, and the verdict is a field rather than prose.

## Findings

### A1 — Interaction, not the object, is the unit the sources actually describe
**Label: hypothesis.** Read from two sources, in full, not from search snippets. Neither
uses "relation" as a technical term; the reading is ours. Carried as `aor-1`.

### A2 — Autonomy is real but bounded by context width
**Label: source statement.** The strongest surviving structural claim. Its virtue is that
the bound is a *nameable quantity*, which makes it a claim with a parameter rather than
a metaphysical priority thesis. Carried as `aor-2`.

### A3 — The one genuine generative rule makes a directional claim, not an analogy
**Label: source statement.** A sequence that can halt at named intervals unless an
additional input arrives; ascending and descending differ in cost and in the location of
the break. That asymmetry is a real disagreement with symmetric scaling behaviour in
established physics — a disagreement, not a resemblance. Carried as `aor-3`.

### A4 — The strongest interaction-first text claims determination, not constitution
**Label: source statement, with our reading attached.** A translation that explicitly
marks its own inserted words ("the idea of") limits the text to how categories are
formed. Whether objects *are* their relations is not what that passage says. The
distinction between determination and constitution is the load-bearing one and it is
ours. Carried as `aor-4`.

### A5 — Two nested accounts that answer the designer question oppositely
**Label: conceptual parallel.** One nests by copying against an archetype that precedes
the copy; the other nests with no mechanism and no designer. They are not variants of one
doctrine. Carried as `aor-5`.

### A6 — Three incompatible answers to "what bounds a relation" (main result)
**Label: our synthesis.** Conceptual, ontological, energetic. No synthesis exists in the
material examined. This is more valuable than an equivalence table: it means the question
has a real history of disagreement rather than being a modern invention. Carried as `aor-6`.

### A7 — Established-science neighbours support level interaction and not constitution
**Label: established science used for comparison.** Effective field theory supplies a
systematic account of why low-energy descriptions are insensitive to high-energy detail,
with a stated error budget. Layered protocols and federalism are designed hierarchies:
strong on "do levels interact", silent on "are properties their relations". Carried as
`aor-7`.

### A8 — Counterexample: hierarchy recurs in form, not content
**Label: negative finding.** Several mutually incompatible referents get counted as one
"level". The recurrence is the organising habit. This is the ordinary failure mode this
site already names elsewhere — the third level of claim presented as the first — and it
is stated here against this thread's own main hypothesis. Carried as `aor-8`.

### A9 — The primary ancient sources are absent from the holdings reviewed
**Label: negative finding.** Absent: early Buddhist dependent origination, Madhyamaka,
the I Ching, the Heraclitus fragments, the Vedic text. Present but insufficient: a volume
labelled "Upanishads" that is a short anthology sliver, and Egyptian material that is
secondary. These are acquisition candidates.

**The measured claim is "absent from these holdings".** No claim is made that they are
absent from scholarship, and this note does not support one. Carried as `aor-9`.

### A10 — Instrument limit: keyword density is not centrality
**Label: annotation on our own method.** A source can be dense in search terms and
contribute nothing; a sparse source can carry the decisive passage. Every density figure
here is a lower bound on discussion. Carried as `aor-10`.

## Corrections of record

- **aor-x1** — a density ratio was restated; the corrected figure replaces an earlier
  over-claim of roughly 40×.
- **aor-x2** — an etymological argument was withdrawn before publication; it could not be
  tested from the material available.
- **aor-x3** — "absent" was narrowed to "absent from the reviewed holdings", because the
  original wording generalised past the evidence.

## Coverage and limits — explicit

- **Method:** read-only lexical scanning of a stored corpus; no ingestion, no downloads,
  no paid calls.
- **Coverage is partial, deliberately.** Named sources were checked one at a time against
  what the holdings actually contain. The famous ones came back missing. That negative
  result is part of the finding rather than a reason to stop.
- One text was read only in translation. **A translation is not a text**, and that limit
  rides with A4.
- The host machine was under severe resource pressure for this pass (near-full disk and
  exhausted swap), so the work was documentation-only by necessity. No bulk scanning was
  attempted.

## Open questions

1. **What is the smallest coherent unit at which the relational account makes a
   prediction instead of a description?** (`aor-q1`) This is the falsifiable form of A2:
   name the context width at which decomposition into levels stops predicting.
2. Does the apparent absence in A9 reflect the holdings or the tradition? Not answerable
   without acquiring the texts.

## Review status — stated plainly

These entries were checked against stored passages before publication, and every quoted
fragment in the JSON was matched to its source chunk. They have **not** been independently
audited by a second agent. Under this archive's own legend, `internal` must not be read as
a finding, and the absence of a withdrawn claim is not a verification of what replaced it.

## Workflow for subsequent phases

1. Read the previous phase's note and this one before touching the site.
2. Add new entries under the next free `aor-` id; never edit or delete a published one.
3. New locators: collection + chunk index, or "no corpus locator". Never a Seth offset.
4. If a claim is superseded, add an entry to `corrections` — do not delete the original.
5. Re-run `tools/build_aor_update.py` style validation: JSON parses, existing claim ids and
   offsets unchanged, no duplicate ids, no numeric offset on an `aor-` entry.
6. Publish as a small reviewed change and record the commit.
7. Update issue #1 with a short, deduplicated entry — material findings only, not searches.
