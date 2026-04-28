# Project 7 Backlog DoD

Status terakhir diverifikasi pada 2026-04-27.

## Level User (PLATINUM, PREMIUM, SILVER)

- [x] Aplikasi memiliki tipe level `SILVER`, `PREMIUM`, dan `PLATINUM`.
- [x] Level user dihitung dari data akun dan nilai investasi.
- [x] Admin mendapat level `PLATINUM`.
- [x] User baru mendapat default level `SILVER`.
- [x] Level tampil di halaman profile.

## Rekapitulasi di Halaman Profile

- [x] Profile menampilkan valuasi portfolio.
- [x] Profile menampilkan jumlah aset.
- [x] Profile menampilkan saldo tersedia.
- [x] Profile menampilkan level akun dan limit SWAP.
- [x] Profile menampilkan daftar aset jika ada.

## Tombol SWAP di Halaman Profile

- [x] Tombol SWAP tampil di kartu saldo profile.
- [x] SWAP terkunci jika user belum approved atau saldo nol.
- [x] Dialog SWAP memiliki input amount.
- [x] SWAP memvalidasi login, approval, saldo, dan limit level.
- [x] SWAP menyimpan hasil simulasi ke data user lokal.

## Integrasi dengan Halaman Utama

- [x] Halaman utama membaca status login user dari `localStorage`.
- [x] Rare Pearl Exchange menampilkan level, saldo, dan status SWAP untuk user login.
- [x] CTA user login diarahkan ke `/profile`.
- [x] CTA guest tetap diarahkan ke `/register`.

## Verification

- [x] `npm run typecheck` berhasil.
- [x] `npm run test:e2e` berhasil.
- [x] Dev server berhasil merespons di `http://localhost:9003`.

## Production Gaps

- [ ] Data user masih tersimpan di `localStorage`.
- [ ] SWAP masih simulasi frontend, belum terhubung ke backend/payment/blockchain.
