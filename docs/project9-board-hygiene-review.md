# Project 9 Board Hygiene Review

Updated: 2026-05-05
Board: GitHub Project 9 `Branding & Investor Website Priorities`

## Purpose

Dokumen ini merangkum rekomendasi hygiene untuk backlog aktif di Project 9 berdasarkan tiga sumber:

- status item pada board GitHub
- isi issue GitHub yang masih open
- kondisi repo dan deployment preview yang sudah diverifikasi

Board tetap menjadi source of truth untuk status. Dokumen ini hanya memberi routing recommendation agar board lebih akurat terhadap kondisi implementasi saat ini.

## Rule For HOLD Items

Item dengan prefix atau intent `HOLD` tidak diperlakukan sebagai issue aktif sprint.

- tetap boleh `open`
- tidak dianggap blocker untuk flow simulasi saat ini
- tidak perlu dipindah ke `Done`
- tidak boleh dipakai untuk membenarkan perluasan scope backend, auth, payment, cart real, atau hardware pada phase simulasi

## Recommended Board Actions

### Close Or Re-scope

#### `#22` Close as stale or rewrite before work resumes

Current board status: `Todo`

Reason:

- Problem statement issue ini sudah tidak cocok dengan repo saat ini.
- Translation keys checkout yang disebut di issue sudah ada di `src/lib/translations.ts`.
- Diagnostics untuk `src/app/shop/checkout/page.tsx` bersih.

Recommended board action:

- opsi terbaik: close issue `#22` sebagai resolved/stale
- opsi kedua: rewrite issue agar fokus ke checkout locale polish atau runtime copy consistency, bukan TypeScript error yang sudah hilang

#### `#52` Rewrite if still needed

Current board status: `Todo`

Reason:

- Project page narratives sudah ada di `src/lib/translations.ts` dan sudah dipakai oleh route project detail.
- Masalah yang lebih nyata sekarang adalah refinement copy final dan placeholder imagery, bukan generate narrative from zero.

Recommended board action:

- jangan kerjakan issue ini dengan wording sekarang
- ubah scope menjadi salah satu dari dua arah berikut:
  - `Content: Refine project page narratives`
  - `Content: Replace placeholder project imagery and polish narrative clarity`

### Keep Open As Active

#### `#21` Keep open, but treat as close-out QA

Current board status: `In Progress`

Reason:

- QA baseline sudah berjalan: typecheck, e2e baseline, dan smoke checks sudah terdokumentasi.
- Preview deployment juga sudah diverifikasi ulang setelah `#23` push untuk `/about`, `/pearl-details/GDP001`, `/shop`, `/shop/checkout?product=GDP001`, dan `/investor`.
- Remaining value issue ini sekarang adalah close-out verification note dan board status cleanup, bukan lagi menunggu fix asset/download.

Recommended board action:

- tetap `In Progress` hanya jika issue masih dipakai untuk final documentation close-out
- kalau board ingin lebih ketat, issue ini sudah dekat ke `Done` setelah issue comment merangkum hasil preview verification terbaru

#### `#23` Keep open and move to top priority

Current board status: `Todo`

Reason:

- Slice broken asset/download yang dulu membuat issue ini prioritas sekarang sudah tertutup di repo dan preview deployment.
- Legal docs di `/about` sudah menaut ke `.pdf`.
- Static pearl certificate PDFs sudah ada dan merespons `200` di preview.
- Active pearl/shop/checkout imagery untuk ids prioritas juga sudah diganti dari repeated generic asset ke image yang lebih spesifik.

Recommended board action:

- pindahkan ke `Done` atau setidaknya `In Review` bila board membutuhkan satu langkah manual sebelum close
- anggap dependency ke `#22` obsolete
- jadikan hasil issue ini sebagai evidence final close-out untuk `#21`

#### `#30` Keep open, but mark partial progress

Current board status: `Todo`

Reason:

- Audit runtime awal sudah ada di `docs/issue-30-locale-audit-findings.md`.
- Issue ini belum selesai penuh, tetapi juga bukan untouched backlog.

Recommended board action:

- ubah status dari `Todo` ke `In Progress` jika board memang merefleksikan audit yang sudah berjalan
- jika ingin tetap `Todo`, setidaknya tambahkan note bahwa initial audit sudah complete dan remaining work adalah follow-up fixes plus all-locale sanity pass

### Keep Open, But Not Next

#### `#24` Real QR Scanner

Dependency quality: valid

Assessment:

- tracking flow dasar sudah ada, jadi dependency issue ini sehat
- bukan blocker production readiness
- layak dikerjakan setelah active QA and asset gaps selesai

Recommended board action:

- keep `Todo`
- do not prioritize ahead of `#23`

#### `#27` Expand Pearl Inventory

Dependency quality: mostly valid

Assessment:

- struktur data katalog ada
- inventory expansion akan lebih masuk akal setelah asset strategy lebih stabil
- cocok sebagai enabler untuk search/filter and comparison

Recommended board action:

- keep `Todo`
- if started, split into smaller first slice `GDP004-GDP008` instead of full `GDP004-GDP020+`

#### `#29` Search & Filter for Pearl Catalog

Dependency quality: valid

Assessment:

- issue ini baru memberi nilai nyata setelah inventory bertambah
- lebih berguna daripada comparison begitu katalog tidak lagi hanya 3 items

Recommended board action:

- keep `Todo`
- place after first inventory expansion slice

#### `#28` Pearl Comparison Tool

Dependency quality: partially valid

Assessment:

- dependency ke inventory expansion benar
- tetapi issue ini juga cenderung mengasumsikan UX cart/comparison maturity yang belum perlu sekarang

Recommended board action:

- keep `Todo`
- sequence after `#27` and likely after `#29`

### Defer Explicitly

#### `#25` Backend API Integration

Reason:

- valid as future architecture
- not aligned with current no-backend simulation constraints

Recommended board action:

- keep open only as future backlog
- do not schedule into current active sprint

#### `#26` Shopping Cart Implementation

Reason:

- current repo already has a minimal simulated buy flow without requiring cart complexity
- overlaps with future hold intent around real cart behavior

Recommended board action:

- keep open only if product direction explicitly shifts toward multi-item commerce
- otherwise push behind current simulation/production-readiness work

### Keep Open As HOLD

These issues are healthy as open backlog references and should not be treated as stale just because they are not being executed now:

- `#42` HOLD - Backend API Integration for Purchase Sync
- `#43` HOLD - Real Shopping Cart System
- `#44` HOLD - Authentication System for Ownership Access
- `#45` HOLD - Payment or Wallet System
- `#46` HOLD - RFID or Hardware Integration

Recommended board action:

- keep `Todo` or move to a dedicated hold lane if the board supports it
- do not close
- do not pull into active implementation unless project scope changes explicitly

## Suggested Execution Order

If Project 9 is cleaned up today, the most defensible next order is:

1. `#23` Production readiness and broken asset/download cleanup
2. `#21` QA close-out pass after `#23`
3. `#30` locale follow-up pass on the active backlog surface
4. `#27` first inventory expansion slice
5. `#29` search and filter
6. `#28` comparison

Not recommended for the next active slice:

- `#24` before `#23`
- `#25` in current simulation phase
- `#26` unless product scope changes
- `#42` to `#46` because they are explicitly HOLD

## Short Board Update Checklist

- Close or rewrite `#22`
- Add progress note to `#21`
- Move `#23` to the top active queue
- Mark `#30` as partial progress if board hygiene allows it
- Rewrite `#52` if content refinement is still wanted
- Leave `#42` to `#46` open as HOLD references