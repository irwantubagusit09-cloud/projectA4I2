# Issue #30 Locale Audit Findings

Status: Initial runtime audit complete
Related issue: https://github.com/Apinkgo/projectA4I/issues/30
Updated: 2026-05-04

## Scope audited

- Runtime locale selector behavior
- `/about`
- `/tracking/[id]`
- `/shop/checkout`
- Translation fallback mechanism in `src/context/language-context.tsx` and `src/lib/translations.ts`

## Baseline

- Active locales available in runtime: 22
- Language provider merges selected locale over `EN`
- `src/lib/translations.ts` also precomputes an English fallback for every locale
- Structural fallback is working

## Summary

- EN baseline is functional
- ID switch works for major About content
- Non-priority locale switching works at navbar/footer level
- Main risk is not missing structure, but hardcoded page content that bypasses translation data

## Findings

### 1. Major: tracking page content does not localize beyond global navigation

Route: `/tracking/GDP001`

Observed behavior:

- After switching to `ZH`, navbar, footer, date, and top-level UI changed language
- Main tracking body remained English

Impact:

- Locale system appears active, but page body is not actually localized
- Non-EN users receive mixed-language experience

Likely root cause:

- Tracking page uses hardcoded English strings instead of translation-driven keys

Suggested routing:

- Fix now

### 2. Minor-Major: About page Indonesian content is only partially localized in the technical diagram

Route: `/about`

Observed behavior in `ID`:

- Core about copy translated correctly
- Technical diagram still contains English technical labels such as:
  - `Origin Ref`
  - `Event Log`
  - `Hash Anchor`
  - `Proof Screen`
  - `proof artifact`
  - `Authenticity Verified`

Impact:

- Meaning is still understandable, but locale quality is inconsistent
- This is visible in a trust-critical section

Likely root cause:

- New diagram content is defined directly in page component and not fully localized

Suggested routing:

- Fix now

### 3. Major: checkout page contains mixed hardcoded content in non-EN locales

Route: `/shop/checkout`

Observed behavior in `ZH`:

- High-level section titles from translation keys are localized
- Several labels and content strings remain hardcoded in English or Indonesian, including:
  - `Product Details`
  - `Authenticated by GDP Protocol`
  - `View Detail`
  - `Official Issue Status`
  - `Technical DNA Signature`
  - `Pilih Jalur Akuisisi Sertifikat:`
  - `Premium South Sea Gem`
  - `FREE`
  - `Certificate`
  - `Authenticity Certificate Included`
  - `Encrypted Acquisition`

Impact:

- Checkout is structurally safe, but locale quality is inconsistent and partially broken
- This affects a conversion-critical flow

Likely root cause:

- Route mixes translation keys with inline hardcoded strings

Suggested routing:

- Fix now

### 4. Major: checkout route has missing media asset at runtime

Route: `/shop/checkout`

Observed behavior:

- Video asset request returns `404`
- Failed request: `/asset%20foto/WhatsApp%20Video%202026-02-10%20at%2017.25.21.mp4`

Impact:

- Visual degradation on checkout route
- Noise in console during QA

Suggested routing:

- Fix now if replacement path is clear
- Confirm first if asset source needs product/content decision

### 5. Minor: About and tracking pages show image performance warnings

Routes:

- `/about`
- `/tracking/GDP001`

Observed behavior:

- `next/image` warning for `fill` image missing `sizes`
- About page also warns that above-the-fold image should likely use `priority`

Impact:

- No functional break
- Performance hygiene issue only

Suggested routing:

- Fix now

## Code anchors

- Fallback provider: `src/context/language-context.tsx`
- Global fallback build: `src/lib/translations.ts`
- Hardcoded technical diagram copy: `src/app/about/page.tsx`
- Hardcoded checkout strings: `src/app/shop/checkout/page.tsx`
- Tracking route likely hardcoded body copy: `src/app/tracking/[id]/page.tsx`

## Routing recommendation

### Fix now

- Localize hardcoded strings in `src/app/about/page.tsx`
- Localize hardcoded strings in `src/app/shop/checkout/page.tsx`
- Localize tracking page body strings in `src/app/tracking/[id]/page.tsx`
- Add `sizes` and `priority` where appropriate for above-the-fold images

### Confirm first

- Decide whether checkout missing video should be restored, replaced with image fallback, or removed entirely
- Decide whether technical labels such as `RFID UID` and `DNA-HASH` should remain English globally as domain terms, or receive localized display labels per locale

### Later backlog

- Full linguistic QA across all 22 locales beyond current priority routes
- Terminology glossary for technical provenance vocabulary