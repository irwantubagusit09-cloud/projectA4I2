# Worktree Map

Status: draft working note
Updated: 2026-05-04

Dokumen ini memetakan sisa worktree yang belum dirapikan ke commit terpisah. Tujuannya agar struktur repo tetap mudah dibaca dan perubahan yang masih lokal tidak terlihat seperti file acak.

## Prinsip Baca Cepat

- Anggap worktree saat ini terdiri dari beberapa slice kerja, bukan satu batch perubahan besar.
- Folder `docs/` menyimpan backlog, template issue, dan query operasional GitHub.
- Folder `scripts/` menyimpan utilitas CLI lokal seperti pemeriksaan project board.
- Folder `public/documents/` menyimpan placeholder dokumen legal untuk MVP.
- Folder `src/app/pearl-details/[id]/` dan `src/lib/tracking-data.ts` adalah satu paket fitur tracking detail.

## Slice 1: Tooling Reorganization

Tujuan: memindahkan file utilitas dari root ke lokasi yang lebih jelas.

Tracked lama yang hilang dari root:
- `cek-projects.js`
- `query-backlog.graphql`

Pengganti baru:
- `scripts/cek-projects.js`
- `docs/query-backlog.graphql`

Interpretasi:
- Ini adalah re-organize, bukan delete murni.
- Root repo jadi lebih bersih karena file operasional dipindah ke folder sesuai fungsi.

## Slice 2: Backlog And Issue Operations

File utama:
- `docs/backlog-next-phase.md`
- `docs/backlog-qr-tracking-pdf-download.md`
- `docs/github-issues/README.md`
- `docs/github-issues/.github-issue-*.md`

Tujuan:
- Menyimpan backlog implementasi lanjutan.
- Menyimpan template issue GitHub CLI agar issue creation konsisten.

Interpretasi:
- Ini adalah dokumen delivery dan operasional proyek.
- Cocok dibaca sebagai satu kelompok, bukan file dokumentasi terpisah-pisah.

## Slice 3: Tracking Detail Feature

File utama:
- `src/app/pearl-details/[id]/page.tsx`
- `src/lib/tracking-data.ts`

Tujuan:
- Menambahkan halaman detail pearl berbasis ID.
- Menyediakan dummy provenance data dan extended detail untuk route tracking/detail.

Interpretasi:
- Dua file ini sebaiknya dianggap satu fitur yang sama.
- Jangan dibaca sebagai data file terpisah dari UI route-nya.

## Slice 4: Legal Document Placeholders

File utama:
- `public/documents/README.md`
- `public/documents/akta-pendirian-gdp.pdf`
- `public/documents/surat-domisili-gdp.pdf`
- `public/documents/nib-gdp.pdf`
- `public/documents/sertifikat-compliance-gdp.pdf`

Tujuan:
- Menyediakan placeholder dokumen legal untuk MVP dan pengujian download.

Interpretasi:
- Ini bukan aset final production.
- Kelompok ini masuk akal bila digabung dengan slice production-readiness atau legal-download MVP.

## Slice 5: Housekeeping

File utama:
- `.gitignore`
- `.modified`
- `test-results/.last-run.json`

Tujuan:
- `/.gitignore` menambah aturan untuk artefak sementara.
- `/.modified` adalah marker sementara dan saat ini sudah hilang dari disk.
- `test-results/.last-run.json` adalah artefak hasil run lokal.

Interpretasi:
- Ini bukan fitur produk.
- Sebaiknya dipisah dari commit fitur agar histori tetap mudah dibaca.

## Rekomendasi Urutan Commit

Jika nanti worktree ini ingin dirapikan, urutan commit yang paling mudah dibaca:

1. Tooling reorganization
2. Backlog and issue operations docs
3. Tracking detail feature
4. Legal document placeholders
5. Housekeeping and ignore rules

## Ringkasan Praktis

Saat membaca worktree, pakai aturan singkat ini:

- `scripts/` dan `docs/query-backlog.graphql` = alat bantu GitHub/project board
- `docs/backlog-*` dan `docs/github-issues/` = perencanaan dan template issue
- `src/app/pearl-details/[id]/` + `src/lib/tracking-data.ts` = fitur produk
- `public/documents/` = placeholder dokumen legal
- `.gitignore`, `.modified`, `test-results/` = housekeeping lokal

Dengan pembagian ini, worktree yang masih dirty tetap bisa dibaca sebagai beberapa paket kerja yang jelas, bukan repo yang berantakan.