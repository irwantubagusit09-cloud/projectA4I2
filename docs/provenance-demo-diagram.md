# Provenance Demo Diagram

## Tujuan

Versi ini dibuat untuk kebutuhan presentasi client, partner, atau penjelasan singkat di halaman About.

Fokusnya bukan detail sistem backend, tetapi alur yang mudah dipahami:

- aset berasal dari Lombok
- diberi identitas RFID
- perjalanannya dicatat
- catatannya diamankan lewat blockchain
- user melihat bukti verifikasi

## Mermaid Diagram

```mermaid
flowchart LR
    A[Lombok Origin] --> B[RFID Identity]
    B --> C[Provenance Record]
    C --> D[Blockchain Verification]
    D --> E[Proof Screen]
    E --> F[Authenticity Verified]
```

## Versi Narasi Singkat

"Setiap mutiara dimulai dari sumber yang jelas di Lombok, lalu diberi identitas RFID. Sepanjang lifecycle-nya, setiap touchpoint penting dicatat sebagai provenans. Catatan ini kemudian diverifikasi melalui blockchain, lalu ditampilkan kepada user dalam bentuk proof screen yang menunjukkan bahwa aset tersebut telah terverifikasi."

## Versi Sangat Ringkas Untuk Presenter

"Origin yang jelas, identitas RFID, jejak provenans, verifikasi blockchain, lalu bukti autentikasi di tangan user."

## Mapping Ke Layar Website

1. `Lombok Origin`
   Ditunjukkan melalui narasi asal budidaya dan sumber aset.

2. `RFID Identity`
   Dijelaskan di About page pada bagian RFID integration.

3. `Provenance Record`
   Dijelaskan sebagai lifecycle tracking dan touchpoint logging.

4. `Blockchain Verification`
   Dijelaskan sebagai lapisan validasi integritas data.

5. `Proof Screen`
   Ditunjukkan pada layar checkout / proof artifact.

6. `Authenticity Verified`
   Ditunjukkan melalui status verifikasi dan opsi digital twin.

## Jika Ingin Dipakai Di Slide

Judul slide yang cocok:

- `How Provenance Works`
- `RFID to Blockchain Verification`
- `From Lombok Waters to Verified Ownership`

## Kalimat Penutup Yang Kuat

"Bagi user, yang terlihat bukan kompleksitas teknologinya, tetapi hasil akhirnya: asal-usul yang jelas, jejak yang bisa dibuktikan, dan rasa percaya yang lebih tinggi."