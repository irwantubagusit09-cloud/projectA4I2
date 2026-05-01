# Provenance Technical Diagram

## Tujuan

Diagram ini menjelaskan alur teknis layanan pelacakan provenans Genesis Digital Pearl dari tagging RFID sampai pembuktian aset di sisi user.

## Mermaid Diagram

```mermaid
flowchart LR
    A[Perairan Lombok\nSumber Budidaya] --> B[Tagging RFID\nMicro RFID UID dibuat]
    B --> C[Asset Record\nOrigin, batch, species, farm]
    C --> D[Lifecycle Event Logging\nCultivation, quality check, transfer]
    D --> E[Provenance Database\nRiwayat touchpoint tersimpan]
    E --> F[Hashing and Digital Signature\nDNA hash / asset signature]
    F --> G[Blockchain Anchor\nHash dicatat ke blockchain]
    G --> H[Verification Layer\nAuthenticity check]
    H --> I[Checkout / Proof Screen\nOrigin, RFID-UID, DNA-HASH]
    I --> J[Authenticity Verified\nMint Digital Twin / Certificate]
```

## Penjelasan Singkat Per Node

1. `Perairan Lombok`
   Titik asal aset fisik dan konteks budidaya.

2. `Tagging RFID`
   Setiap mutiara atau unit aset diberi identitas unik sejak awal lifecycle.

3. `Asset Record`
   Data dasar aset dibentuk: origin, batch, species, farm, dan referensi proses awal.

4. `Lifecycle Event Logging`
   Setiap touchpoint penting dicatat, misalnya budidaya, inspeksi kualitas, perpindahan, atau kesiapan perdagangan.

5. `Provenance Database`
   Riwayat operasional dan provenans disusun sebagai jejak yang konsisten.

6. `Hashing and Digital Signature`
   Ringkasan data penting dibuat sebagai hash atau signature agar integritas record dapat diperiksa.

7. `Blockchain Anchor`
   Hash dicatat ke blockchain sebagai lapisan validasi dan anti-manipulasi.

8. `Verification Layer`
   Sistem memeriksa kecocokan antara data fisik, data operasional, dan anchor digital.

9. `Checkout / Proof Screen`
   User melihat bukti teknis seperti `Origin`, `RFID-UID`, `DNA-HASH`, dan status verifikasi.

10. `Authenticity Verified`
    Aset dinyatakan lolos verifikasi dan dapat diteruskan ke sertifikat digital atau `Mint Digital Twin`.

## Versi Presenter

Kalimat singkat untuk menjelaskan diagram:

"Secara teknis, alurnya dimulai dari sumber budidaya di Lombok, lalu aset diberi RFID UID, setiap touchpoint dicatat sebagai provenans, data penting di-hash dan di-anchor ke blockchain, lalu user melihat hasil verifikasinya dalam bentuk proof screen yang menampilkan origin, RFID-UID, DNA-HASH, dan status authenticity."