# SOURCE LOCATORS — what an @number means, and what it does not

This site carries two unrelated kinds of source locator. Confusing them would silently
attach a verification claim to the wrong text, so they are kept apart by design.

## 1. Seth extraction offsets — character positions

Used by every claim with an id from `c1` to `c15` and `mb-*`.

- An offset is a **character position** (UTF-8 decoded) into one verified extraction,
  SHA-256 `a96cae0e…`, 1,123,310 bytes on disk, 1,114,605 characters after decoding.
- They are **OCR-derived** and do **not** correspond to printed page numbers.
- Correction of record (2026-11-02, correction #13): offsets were previously described as
  byte positions. The verified convention is character offsets, confirmed by the
  490895-boundary test.
- These offsets are the only place a Seth claim can point. Nothing else in this repository
  may be given one, and no offset is ever estimated or interpolated.

## 2. Corpus chunk locators — collection + chunk index

Used by every entry with an id beginning `aor-`.

- A locator is `collection` + `chunk_index`, e.g. a collection of stored text passages and
  the index of the passage within it. Some entries are collection-level (no single chunk).
- Chunk indices are **positions in a different, unrelated numbering**. They cannot be
  converted to character offsets and must not be treated as if they could.
- Where an entry rests on more than one source, every contributing chunk source is listed.
- Where an entry rests on established science rather than on stored text, the entry says
  **"no corpus locator"** and names the scope. That is a statement that nothing was
  retrieved, not a missing value.

## The rules these exist to enforce

1. **Never invent an offset.** If a passage has not been read at a known position, the
   entry carries no offset. An empty locator is honest; a plausible-looking number is
   fabrication.
2. **Never mix namespaces.** A `aor-` entry with a Seth offset would assert a verification
   that was never performed.
3. **Never present a translation as the original.** Where a text was read only in English
   translation, the entry says so; the limit travels with the finding.
4. **Absence is scoped.** "Absent from the holdings reviewed" is a measured claim about a
   library. It is not a claim about scholarship, and the two are never written as one.
