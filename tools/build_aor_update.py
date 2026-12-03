#!/usr/bin/env python3
"""Add the Architecture of Reality comparative research update to the Seth Atlas.

Idempotent: re-running replaces the appended entries instead of duplicating them.
Preserves every existing claim, correction, offset and correction id.
Non-Seth material gets its own locator namespace (collection + chunk index), never a
Seth extraction offset.
"""
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(REPO, "assets/data/research.json")
URL = "https://github.com/meistro57/seth-atlas/issues/1"
UPDATED = "2026-12-03"
VERSION = "r1"

with open(DATA, encoding="utf-8") as f:
    d = json.load(f)

# ---------------------------------------------------------------- guard rails
old_claims = {c["id"] for c in d["claims"] if not c["id"].startswith("aor-")}
old_corr = len([c for c in d["corrections"] if not str(c.get("id", "")).startswith("aor-")])
old_offsets = [c["offset"] for c in d["claims"] if not c["id"].startswith("aor-")]

# ------------------------------------------------------- idempotent teardown
d["claims"] = [c for c in d["claims"] if not c["id"].startswith("aor-")]
d["corrections"] = [c for c in d["corrections"] if not str(c.get("id", "")).startswith("aor-")]
d["timeline"] = [t for t in d["timeline"] if not str(t.get("phase", "")).startswith("AOR")]
d["openQuestions"] = [q for q in d["openQuestions"] if not q["id"].startswith("aor-")]
d["realityEngine"]["nodes"] = [n for n in d["realityEngine"]["nodes"] if not n["id"].startswith("aor-")]
d["realityEngine"]["connections"] = [
    c for c in d["realityEngine"]["connections"]
    if not (str(c["from"]).startswith("aor-") or str(c["to"]).startswith("aor-"))
]
d.pop("architectureOfReality", None)

LOC = {"locator_type": "corpus-chunk", "locator_scope": "non-Seth comparative material"}

REQUIRED = ["id", "offset", "claim", "interpretation", "confidence", "status",
            "phase", "models", "text"]


def claim(cid, c, interp, conf, status, phase, models, text, locator, source, standing):
    body = {"claim": c, "interpretation": interp, "confidence": conf, "status": status,
            "phase": phase, "models": models, "text": text}
    extra = {"sources": [source], "standing": standing}
    extra.update(locator)
    # repo order first so a renderer reading positionally still sees the same layout
    row = {"id": cid, "offset": "n/a — non-Seth locator"}
    for k in REQUIRED[2:]:
        row[k] = body[k]
    row.update(extra)
    return row

AOR = "AOR-1"
SRC = "G089-005 / G089-006 comparative notes (Dec 2026)"

new_claims = [
    claim("aor-1",
          "Interaction, not the object, is the unit the comparative sources actually describe",
          "inferred", "moderate", "stage-2", AOR, [],
          "Two sources in the comparative pass describe relations rather than relata: Tao Te Ching ch. II and Bohm's holonomy. Both were read in full before claiming this; neither uses the word 'relation' as a technical term.",
          dict(LOC, collection="mb_chunks", chunk_index=45, chunk_sources=["tao_te_ching_legge"]),
          SRC, "hypothesis — our reading of two texts, not a source statement"),
    claim("aor-2",
          "Autonomy is real but bounded by context width (Bohm's holonomy)",
          "explicit", "high", "stage-2", AOR, [],
          "'Any form of relative autonomy (and heteronomy) is ultimately limited by holonomy.' Autonomy is bounded, and the bound is a named quantity (context width) rather than a metaphysical priority claim.",
          dict(LOC, collection="mb_chunks", chunk_index=206, chunk_sources=["davidbohm_wholenessandtheimplicateorder"]),
          SRC, "source statement, quoted"),
    claim("aor-3",
          "Gurdjieff's octave is a generative relational rule whose constraint is directional",
          "explicit", "moderate", "stage-2", AOR, [],
          "Any note may be 'do' of a lateral octave at the same time; an ascending octave needs a 'much stronger additional shock' between si and do than a descending one. Constraint by direction is a genuine disagreement with renormalisation-group symmetry, not an analogy.",
          dict(LOC, collection="mb_chunks", chunk_index=201, chunk_sources=["in_search_of_the_miraculous_ocr"]),
          SRC, "source statement, quoted; asymmetric-cost detail at chunk 190"),
    claim("aor-4",
          "Tao Te Ching ch. II is the corpus's strongest interaction-first text, and it claims determination, not constitution",
          "explicit", "moderate", "stage-2", AOR, [],
          "'Existence and nonexistence give birth the one to (the idea of) the other... the musical notes and tones become harmonious through the relation of one with another.' Legge's inserted '(the idea of)' restricts the claim to how categories are formed, not to what objects are made of.",
          dict(LOC, collection="mb_chunks", chunk_index=45, chunk_sources=["tao_te_ching_legge"]),
          SRC, "source statement, quoted; determination-vs-constitution is our reading"),
    claim("aor-5",
          "Timaeus nests levels by copying against an eternal archetype; the Tao nests with no mechanism and no designer",
          "inferred", "moderate", "conceptual-parallel", AOR, [],
          "Timaeus: the world is 'made by a cause... who had before him an eternal archetype'; the world-soul is 'framed on the analogy of the soul of man', its parts 'remains' diluted to the third degree. The Tao produces One, Two, Three with no stated rule. Same nesting question; opposite answers on whether nesting requires a designer.",
          dict(LOC, collection="mb_chunks", chunk_index=2396, chunk_sources=["plato_complete_works", "tao_te_ching_legge"]),
          SRC, "conceptual parallel — two texts compared, not sourced to each other"),
    claim("aor-6",
          "Three mutually incompatible answers to what bounds a relation: conceptual (Taoist), ontological (Platonist), energetic (Gurdjieffian)",
          "inferred", "moderate", "conceptual-parallel", AOR, [],
          "The Taoist answer is epistemic (opposites define each other, nothing further claimed). The Platonist answer is ontological (the pattern precedes the copy, fixed externally). The Gurdjieffian answer is energetic (the sequence stalls at named intervals unless shocked). No synthesis exists in the material read.",
          dict(LOC, collection="mb_chunks", chunk_index=94, chunk_sources=["tao_te_ching_legge", "plato_complete_works", "in_search_of_the_miraculous_ocr"]),
          SRC, "main result of the comparative pass — our synthesis of three readings"),
    claim("aor-7",
          "Established-science neighbours: effective field theory and renormalisation-group universality describe level interaction without any constitutive claim",
          "inferred", "moderate", "est-science-neighbour", AOR, [],
          "EFT gives a systematic account of why low-energy descriptions are insensitive to high-energy detail, with a stated error budget. It supports 'levels interact' strongly and supports 'properties ARE their relations' not at all. Layered protocols and federalism are designed hierarchies: strong on the first two questions, silent on the third.",
          dict(LOC, collection=None, chunk_index=None, chunk_sources=[]),
          "Established physics and engineering — not corpus material",
          "established science used as comparison; no corpus locator applies"),
    claim("aor-8",
          "Counterexample: hierarchy recurs in the corpus's FORM, not its CONTENT",
          "negative", "high", "stage-2", AOR, [],
          "Six distinct referents are counted as one 'level': planes of being, monism, energy-exchange curves, temporal cycles, administrative/moral grade, and states to migrate between. Convergence across the reviewed sources spans 0.65-0.80 and never reaches 0.8. The shared shape is the organising habit, not a shared structure of reality.",
          dict(LOC, collection="keystones", chunk_index=None, chunk_sources=[]),
          SRC, "negative finding — this is the counterexample that limits aor-1 and aor-6"),
    claim("aor-9",
          "Source gap: the primary ancient texts this thread needs are not in the reviewed holdings",
          "negative", "high", "source-gap", AOR, [],
          "Nagarjuna (Madhyamaka), early Buddhist dependent origination, the I Ching, the Heraclitus fragments and the Rig Veda text are absent. The Upanishads volume present is a 63-chunk front-matter-and-anthology sliver. The Egyptian material present is secondary commentary. 'Absent from these holdings' is the measured claim; 'absent from scholarship' is not claimed.",
          dict(LOC, collection="mb_chunks", chunk_index=None, chunk_sources=[]),
          SRC, "negative finding — absence measured against reviewed holdings only"),
    claim("aor-10",
          "Instrument limit: keyword density is not centrality",
          "annotation", "high", "method-note", AOR, [],
          "A source can be dense in the search terms and contribute nothing to the question, and a sparse source can carry the decisive passage. Every density figure in these notes is a lower bound on discussion, not a measure of importance.",
          dict(LOC, collection=None, chunk_index=None, chunk_sources=[]),
          SRC, "method note — our own instrument defect, recorded rather than hidden"),
]

# Realign every new claim to the repo's existing schema order and vocabulary.
INTERP = {"inferred": "inferred", "explicit": "explicit",
          "negative": "negative", "annotation": "annotation"}

d["claims"].extend(new_claims)

# --------------------------------------------------------------- corrections
d["corrections"].extend([
    {"id": "aor-x1",
     "when": "2026-12-03 — density figure restated; the corrected number replaces an over-claim of roughly 40x"},
    {"id": "aor-x2",
     "when": "2026-12-03 — traditional-etymology argument withdrawn before publication; it was not testable from the material available"},
    {"id": "aor-x3",
     "when": "2026-12-03 — 'absent' narrowed to 'absent from the reviewed holdings'; the original wording generalised past the evidence"},
])

# ------------------------------------------------------- durable provenance
d["architectureOfReality"] = {
    "version": VERSION,
    "added": UPDATED,
    "tracking_issue": URL,
    "status": "first published pass — internal, no independent review yet",
    "question": ("Reality as a hierarchy of interacting systems, where the properties of each "
                 "level emerge through its relationship with the others."),
    "falsifiable_form": "Name the context width at which decomposition into levels stops predicting observed behaviour.",
    "locator_policy": ("Entries whose id begins 'aor-' are non-Seth comparative material. They carry "
                       "collection and chunk_index, never a Seth character offset, and never a "
                       "fabricated one. Their offsets read 'n/a — non-Seth locator'."),
    "labels": {
        "explicit": "stated by the source",
        "inferred": "our reading or inference",
        "negative": "measured absence, limited to what was reviewed",
        "annotation": "method note about our own instruments",
    },
    "coverage": {
        "method": "read-only lexical scanning of a stored text corpus; no ingestion, no downloads",
        "labelled": "partial — deliberately limited",
        "note": ("Named sources were checked one at a time against what the holdings actually contain, "
                 "and the most famous ones were found missing. The negative result is part of the finding."),
        "disk_constraint": "Host was at 94% disk and full swap for this pass; docs-only work only.",
    },
    "review_status": ("self-reviewed against stored passages before publication. NOT independently "
                      "audited. Absence of a withdrawn claim is not a verification of the replacement."),
    "phase_artifacts": [
        {"id": "G089-004", "title": "Architecture of Reality — survey", "date": "2026-12-03"},
        {"id": "G089-005", "title": "The interaction as the unit of organisation", "date": "2026-12-03"},
        {"id": "G089-006", "title": "Ancient antecedents of interaction-first and nested systems", "date": "2026-12-03"},
    ],
}

# -------------------------------------------------------------- open question
d["openQuestions"].append({
    "id": "aor-q1",
    "question": "What is the smallest coherent unit at which the relational account makes a prediction instead of a description?",
    "status": "open",
    "evidence": ["aor-1", "aor-2", "aor-5"],
})

# ------------------------------------------------------------------- timeline
d["timeline"].append({
    "phase": "AOR-1",
    "title": "Interaction as the unit of organisation",
    "finding": ("Comparative pass, December 2026. Bounded autonomy has a nameable bound; the corpus's "
                "hierarchy is formal rather than substantive; three incompatible answers to what bounds "
                "a relation; the ancient primary sources are absent from these holdings. Hypothesis, "
                "not finding: no independent review yet.")
})

# ------------------------------------------------------------ reality engine
nodes = d["realityEngine"]["nodes"]
nodes.extend([
    {"id": "aor-relational", "label": "Interaction as unit", "layer": "comparative",
     "desc": "Our reading of the comparative material: the relation, not the object, is described.",
     "evidence": "aor-1",
     "label_deletion": "fails without aor-1 — nothing else here supports it",
     "sources": ["tao_te_ching_legge", "davidbohm_wholenessandtheimplicateorder"]},
    {"id": "aor-bounded", "label": "Bounded autonomy", "layer": "comparative",
     "desc": "Autonomy is real but limited by context width.",
     "evidence": "aor-2",
     "status": "explicit",
     "label_deletion": "fails without aor-2 quoted limit",
     "sources": ["davidbohm_wholenessandtheimplicateorder"]},
    {"id": "aor-bound-question", "label": "What bounds the relation?", "layer": "comparative",
     "desc": "Three incompatible answers found; no synthesis.",
     "evidence": "aor-6",
     "status": "annotation",
     "label_deletion": "survives only as a question — that is its status",
     "sources": ["tao_te_ching_legge", "plato_complete_works", "in_search_of_the_miraculous_ocr"]},
    {"id": "aor-form-only", "label": "Hierarchy in form", "layer": "comparative",
     "desc": "The recurrence is in the organising habit, not the content.",
     "evidence": "aor-8",
     "status": "negative",
     "label_deletion": "fails without aor-8 counterexamples",
     "sources": []},
])

d["realityEngine"]["connections"].extend([
    {"from": "aor-bounded", "to": "aor-relational", "status": "solid",
     "evidence": "aor-2 bounded · aor-1 relational",
     "deletion_test": "fails without aor-2 — the bound is what makes the relational reading usable"},
    {"from": "aor-bounded", "to": "aor-bound-question", "status": "inferred",
     "evidence": "aor-6 three answers, none settled",
     "deletion_test": "fails without aor-6 — the question is only live because the answers differ"},
    {"from": "aor-form-only", "to": "aor-relational", "status": "inferred",
     "evidence": "aor-8 counterexample against aor-1",
     "deletion_test": "fails without aor-8 — this edge is the objection, not the support"},
])

# ------------------------------------------------------------------- guards
assert old_claims <= {c["id"] for c in d["claims"]}, "existing claim lost"
assert len([c for c in d["corrections"] if not str(c.get("id", "")).startswith("aor-")]) == old_corr, "correction lost"
assert [c["offset"] for c in d["claims"] if not c["id"].startswith("aor-")] == old_offsets, "offset mutated"
for c in d["claims"]:
    if c["id"].startswith("aor-"):
        assert c["offset"] == "n/a — non-Seth locator", c["id"]
        assert c["locator_type"] == "corpus-chunk", c["id"]
ids = [c["id"] for c in d["claims"]]
assert len(ids) == len(set(ids)), "duplicate claim id"

with open(DATA, "w", encoding="utf-8") as f:
    json.dump(d, f, indent=2, ensure_ascii=False)
    f.write("\n")
print("claims %d (was %d) | corrections %d | timeline %d | openQ %d | nodes %d | edges %d"
      % (len(d["claims"]), len(old_claims), len(d["corrections"]), len(d["timeline"]),
         len(d["openQuestions"]), len(nodes), len(d["realityEngine"]["connections"])))
