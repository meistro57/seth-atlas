# MBP-1 — Meta-Bridge Patterns: comparative research note

**Version:** r1 · **Added:** 2026-12-10 · **Status:** internal — self-reviewed, **not independently audited**
**Author:** Lewis (main) · authorized by Mark, 2026-12-10

---

## What this thread is, and what it is not

A third line of investigation, separate from both the Seth work (`c1`–`c15`, `mb-*`) and
the Architecture of Reality thread (`aor-*`). It collects the strongest **general,
non-personal** recurring descriptions surfaced during the Meta-Bridge retrieval passes —
how sources across traditions describe *recognition, knowing, analogy, and perspective* —
as a traceable pattern map, not as a scientific claim.

> It is a map of recurring descriptions, not a mechanism. **Nothing here supports any
> Seth mechanism, and nothing in the Seth investigation bears on it.** It is kept in its
> own identifier namespace (`mbp-*`) for exactly that reason.

The pattern that prompted this thread: the same structural moves recur across unrelated
traditions — a move is made *first* by insight, *validated* by feedback; understanding is
distinguished from knowing; analogy has a boundary beyond which it stops transferring.
Those recurrences are documented as descriptions, each with its own locator, and no
cross-tradition arrow is asserted as influence.

## Locator policy — read this before checking any entry

Identical discipline to the AOR thread; see `SOURCE-LOCATORS.md`.

- A `mbp-` entry carries a **collection + chunk index**, or an explicit **"no corpus
  locator"** — never a Seth character offset, and never a fabricated number.
- Chunk indices are positions in a different, unrelated numbering and cannot be converted
  to character offsets.
- Where a claim reads several texts rather than one, the entry names every chunk source it
  rests on.
- Where a source was read only in English translation, the entry says so; the limit rides
  with the finding.

## Version index

| Identifier | Version | Verdict | Review status | Superseded-by |
|---|---|---|---|---|
| MBP-1 | r1 | internal | self-reviewed against stored passages; **no independent audit** | — |

Per archive convention: identifiers never change, versions are added and never edited, and
superseded versions stay visible. The verdict is a field, not prose.

## Findings

### P1 — Recognition is validated after action, not substituted for it
**Label: source statement, with our reading attached.** Across James's account, the
support for a recognised structure is the *feedback loop*: rehearsal produces an act,
the act's afferent return gates the next rehearsal, and the structure becomes
re-recognisable **only after that loop** has consolidated it. A separate James passage
distinguishes the *ideo-motor* case — a conception that already tends to execute — from
recognition that follows on action; the two are not the same thing, and collapsing them
is the error this thread corrects from a prior pass. Carried as `mbp-1`.
- `the_principles_of_psychology_vol_2` · chunk index 733 (feedback loop) · chunk index 661 (ideo-motor)

### P2 — Knowing is not understanding
**Label: conceptual parallel.** Confucius marks a lifetime scale at which doubt ends
("at forty, I had no doubts") — a consolidation reached only after repeated action, not
from information alone. The Taoist wood-carver is the embodied twin: the form is *seen*
in each new block by a hand that no longer deliberates. Two traditions name the same gap:
possession of the rule is not mastery of it. The parallel is ours; the two do not cite
each other. Carried as `mbp-2`.
- `spiritual_foundations_and_chinese_culture` · chunk index 248 (Confucius)
- `taoism_the_quest_for_immortality` · chunk index 72 (wood-carver) — read in translation

### P3 — Analogy has a boundary, and the boundary is the finding
**Label: source statement.** Cusanus (as reported in the Chinese-culture volume, in
parallel with Seng-Chao) states the rule and its failure in one breath: we understand the
unknown by comparing it with the known, "but the method only works when the compared
objects are relatively similar"; the infinite is "beyond every comparison." James states
the same boundary mechanistically: relation-transfer "occurs within homogeneous series,"
and not every series permits it — it is "not mere verbal association." The useful result
is not that analogy often works, but that *its failure is itself information about where a
structure's domain ends*. Carried as `mbp-3`.
- `spiritual_foundations_and_chinese_culture` · chunk index 191
- `the_principles_of_psychology_vol_2` · chunk index 836

### P4 — Belief/scope: a claim of reference is not a claim of constitution
**Label: conceptual parallel, negative framing.** In the medieval source, the
justice→geometry dialogue re-recognises an ethical principle *in* a shape (triangle vs
square) and climbs toward the figure of greatest equality — transfer demonstrated, not
asserted. The discipline it implies matches this thread's own locator rule: you may claim
a structure "reappeared" in a new domain only after you show it there. Where that showing
cannot be done, the claim is a flattering analogy, not a transfer. Carried as `mbp-4`.
- `john_wippel_allan_b_wolter_medieval_philosophy_from_st_augustine_to_nicholas_of_cusa` · chunk index 79
- `the_principles_of_psychology_vol_2` · chunk index 836

### P5 — Perspective and blind spots: confusing part for whole
**Label: source statement.** James's account of confusion as "mistaking the wrong part of
the phenomenon for the whole" versus reasoning as "substitution of the right part for the
whole." This is the blind-spot failure mode the other themes orbit: the third level of a
claim presented as the first. It generalises the caution the AOR thread already carries.
Carried as `mbp-5`.
- `the_principles_of_psychology_vol_2` · chunk index 484

## Corrections of record

- **C1 (2026-12-10): Meno passage is present, not absent.** A prior version of this note
  (commit `bcbcc0a`) claimed the Meno's slave-boy passage was "absent by measurement" from
  the Plato holdings. That was false. The passage is present at `plato_complete_works`,
  `mb_chunks` point id `8962288153767044892`, index 575 (byte-exact re-read), chunks 574–581.
  The error's mechanism: the prior pass scanned for a Meno chapter label and got zero hits
  because those chunks are mislabelled `chapter = LESSER HIPPIAS` (a corpus-ingestion
  metadata defect), and concluded "absent" from a null that was really a wrong-axis query on
  the wrong field. Three independent readers (Kepler, Ohm, and a Lewis re-read) confirmed the
  passage is real and verbatim. The coverage note above now states this correctly.
- A prior pass, documented only in the handoff ledger, initially grouped the
  ideo-motor case under "recognition-after-action"; P1 corrects that against the text and
  records the distinction here so it does not recur silently.

## Coverage and limits — explicit

- **Method:** read-only lexical scanning of stored corpus chunks; no ingestion, no
  downloads, no paid calls, no writes to the vector stores.
- **Coverage is partial, deliberately.** Only the sources actually retrieved during the
  Meta-Bridge passes are cited. The holdings are large but their metadata is not always a
  reliable index: the Meno's slave-boy passage *is* present in this edition of Plato
  (`plato_complete_works`, chunks 574–581 in `mb_chunks`), but those chunks carry the
  wrong chapter label (`chapter = LESSER HIPPIAS`), so an earlier pass that scanned for a
  Meno chapter hit zero and reported the passage as absent. That "absent" report was an
  error of measurement, not a fact about the text; it is corrected in the correction log
  below and the source passage is real.
- Two sources are English translations (Blofeld's Taoism; the Cusanus material in the
  Chinese-culture volume). **A translation is not the text**; that limit rides with P2 and P3.

## Open questions

1. **What is the smallest observable difference between "knowing" and "understanding"?**
   (`mbp-q1`) Each source describes the *symptom* of the gap (doubt ending, hand no longer
   deliberating); none states a test for it.
2. **Is the analogy boundary in P3 a property of the target (infinite/heterogeneous) or of
   the comparer?** The two sources imply different answers and do not meet.

## Review status — stated plainly

Entries were checked against stored passages before publication, and every quoted fragment
was matched to its source chunk. They have **not** been independently audited by a second
agent. Under this archive's legend, `internal` must not be read as a finding, and the
absence of a withdrawn claim is not a verification of what replaced it.

## Workflow for subsequent phases

1. Read the AOR note and this one before touching the site.
2. Add entries under the next free `mbp-` id; never edit or delete a published one.
3. New locators: collection + chunk index, or "no corpus locator". Never a Seth offset.
4. Superseded claims go to `corrections`; originals are never deleted.
5. Validate that `assets/data/research.json` still parses and every existing claim id and
   offset is unchanged.
6. Publish as a small reviewed change and record the commit; no un-reviewed merge.
