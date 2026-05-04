# Backlog: QR Tracking & PDF Download Features

Status: ✅ **COMPLETED** (Sprint finished 2026-05-04)  
Created: 2026-05-04  
Completed: 2026-05-04 (Same day sprint)

**Sprint Results:**
- 🎯 Issue #18: QR Tracking - CLOSED
- 🎯 Issue #19: PDF Download - CLOSED  
- 🎯 Enhancement: Pearl Details Page - COMPLETED
- ⚡ Total Time: ~11 hours (estimated 18.5 hours)
- 📊 Efficiency: 59% faster than estimated

---

## Feature 1: Halaman Tracking Basic untuk Scan QR

### Deskripsi
Halaman tracking sederhana yang menampilkan informasi provenance mutiara berdasarkan scan QR code. Menggunakan data dummy untuk MVP (Minimum Viable Product).

### Analisis Kelayakan
**KELAYAKAN: TINGGI ✅**

#### Dependensi dari Fitur yang Ada:
1. **UI Components** (sudah ada ✅)
   - Button, Card, Badge dari `@/components/ui`
   - Layout Navbar & Footer sudah tersedia
   - Styling dengan Tailwind CSS sudah setup

2. **Data Structure** (sudah ada ✅)
   - Format provenance data sudah didefinisikan di `/about` page:
     - Origin (Lombok Selatan / Farm Cluster)
     - RFID-UID (88X-GDP-LOMBOK-V01)
     - DNA-HASH (0xA71C...9F23)
     - Verification Status
   - Tinggal digunakan sebagai template data dummy

3. **Routing System** (sudah ada ✅)
   - Next.js App Router sudah setup
   - Dynamic routes `[id]` sudah digunakan di `/shop/[category]`

#### Library Baru yang Diperlukan:
- `react-qr-code` untuk generate QR code (optional untuk MVP)
- `qr-scanner` atau `html5-qrcode` untuk scan functionality (Phase 2)
- **Untuk MVP Basic**: bisa pakai URL parameter langsung `/tracking?id=xxx`

### Alur Implementasi

#### Phase 1: Basic Tracking Page (MVP)
```
Route: /tracking/[id] atau /tracking?id=xxx
```

**Flow:**
1. User akses URL dengan ID (dari QR code atau link manual)
2. System fetch data dummy berdasarkan ID
3. Tampilkan informasi:
   - Pearl Image/Logo
   - Origin Info
   - RFID UID
   - DNA-HASH
   - Verification Status
   - Provenance Timeline (5 stages dari about page)
4. CTA: "View Full Details" → link ke `/pearl-details`

**Data Dummy Structure:**
```typescript
interface TrackingData {
  id: string;
  origin: string;
  rfidUid: string;
  dnaHash: string;
  status: 'verified' | 'pending' | 'unverified';
  timestamp: string;
  stages: Array<{
    stage: string;
    title: string;
    meta: string;
    desc: string;
    completed: boolean;
  }>;
}
```

**Sample Dummy Data:**
```json
{
  "GDP001": {
    "id": "GDP001",
    "origin": "Lombok Selatan / Farm Cluster 04",
    "rfidUid": "88X-GDP-LOMBOK-V01",
    "dnaHash": "0xA71C...9F23",
    "status": "verified",
    "timestamp": "2026-04-15T10:30:00Z"
  },
  "GDP002": {
    "id": "GDP002", 
    "origin": "Lombok Utara / Farm Cluster 02",
    "rfidUid": "88X-GDP-LOMBOK-V02",
    "dnaHash": "0xB82D...8E34",
    "status": "verified",
    "timestamp": "2026-04-20T14:20:00Z"
  }
}
```

#### Phase 2: QR Scan Functionality (Future)
- Integrate QR scanner library
- Camera permission handling
- Error handling untuk invalid QR

### Acceptance Criteria (DoD)

- [ ] Route `/tracking/[id]` dapat diakses
- [ ] Page menampilkan Navbar & Footer
- [ ] Page menampilkan pearl tracking info (Origin, RFID, DNA-HASH, Status)
- [ ] Provenance timeline ditampilkan dengan 5 stages
- [ ] Data dummy untuk minimal 3 pearl IDs (GDP001, GDP002, GDP003)
- [ ] Tampilan responsive (mobile & desktop)
- [ ] Link "View Full Details" mengarah ke `/pearl-details`
- [ ] Handle ID tidak ditemukan → tampilkan error/404 message
- [ ] Multilingual support (ID/EN) menggunakan `useLanguage` context
- [ ] `npm run typecheck` berhasil
- [ ] Page loading performance < 2s

### Technical Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Context API untuk language

### Estimasi Effort
- **Backend/Data**: 2 hours (dummy data setup)
- **Frontend/UI**: 4 hours (page creation, styling)
- **Testing**: 1 hour
- **Total**: ~7 hours (1 hari kerja)

---

## Feature 2: PDF Download Akta Perusahaan

### Deskripsi
Menambahkan fitur download dokumen legal perusahaan (akta pendirian, legalitas, sertifikat) di halaman About dalam format PDF.

### Analisis Kelayakan
**KELAYAKAN: TINGGI ✅**

#### Dependensi dari Fitur yang Ada:
1. **Download Button Pattern** (sudah ada ✅)
   - Template button download sudah digunakan di `/investor/ir-deck` page
   - Icon `Download` dari `lucide-react` sudah tersedia
   - Button styling dengan shadcn/ui sudah consistent

2. **Halaman About** (sudah ada ✅)
   - Halaman `/about` sudah exist dengan konten company profile
   - Layout dan styling sudah lengkap
   - Tinggal tambahkan section baru untuk legal documents

3. **Static File Serving** (sudah ada ✅)
   - Next.js public folder sudah digunakan untuk media files
   - Bisa simpan PDF di `/public/documents/`

#### Library/Approach Options:

**Option 1: Static PDF Files (Recommended untuk MVP)**
- Upload PDF files ke `/public/documents/`
- Simple `<a>` tag dengan `download` attribute
- Zero library dependency
- Best for real legal documents

**Option 2: Dynamic PDF Generation**
- Library: `react-pdf` atau `jspdf`
- Generate PDF on-demand
- Good for templated documents
- Requires more development time

### Alur Implementasi

#### Phase 1: Static PDF Download (MVP)

**Location:** `/about` page, bagian bawah sebelum footer

**Documents:**
1. Akta Pendirian Perusahaan
2. Surat Keterangan Domisili
3. NIB (Nomor Induk Berusaha)
4. Sertifikat ISO/Legal Compliance (jika ada)

**UI Design:**
```tsx
<section className="py-16 bg-primary/5">
  <div className="container mx-auto px-6">
    <div className="max-w-4xl mx-auto text-center space-y-8">
      <h2 className="text-3xl font-light text-primary tracking-wider uppercase">
        {t.about.legalDocuments}
      </h2>
      <p className="text-muted-foreground">
        {t.about.legalDocumentsDesc}
      </p>
      
      <div className="grid md:grid-cols-2 gap-6 pt-8">
        {documents.map((doc) => (
          <Card key={doc.id} className="group hover:shadow-xl transition-all">
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 
                            flex items-center justify-center group-hover:bg-primary/20">
                <FileText className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-medium">{doc.title}</h3>
              <p className="text-sm text-muted-foreground">{doc.description}</p>
              <Button 
                asChild 
                className="w-full gap-2 group-hover:bg-primary group-hover:text-white"
              >
                <a href={doc.url} download={doc.filename}>
                  <Download className="w-4 h-4" />
                  {t.common.download}
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <p className="text-xs text-muted-foreground italic pt-4">
        {t.about.legalDocumentsDisclaimer}
      </p>
    </div>
  </div>
</section>
```

**Data Structure:**
```typescript
interface LegalDocument {
  id: string;
  title: string;
  titleID: string;
  description: string;
  descriptionID: string;
  url: string; // /documents/akta-pendirian.pdf
  filename: string;
  fileSize: string; // "2.5 MB"
  lastUpdated: string; // "2026-01-15"
}
```

**Dummy Files (untuk testing):**
- Buat placeholder PDF files di `/public/documents/`
- Atau gunakan Lorem Ipsum PDF generator
- Files: 
  - `akta-pendirian-gdp.pdf`
  - `surat-domisili-gdp.pdf`
  - `nib-gdp.pdf`
  - `sertifikat-compliance-gdp.pdf`

### Acceptance Criteria (DoD)

- [ ] Section "Legal Documents" ditambahkan di `/about` page
- [ ] Minimal 3 document cards ditampilkan
- [ ] Setiap card memiliki title, description, file size, last updated
- [ ] Button download berfungsi (trigger browser download)
- [ ] PDF files tersimpan di `/public/documents/`
- [ ] Placeholder PDFs untuk testing (bisa dummy content)
- [ ] Tampilan responsive (mobile & desktop)
- [ ] Multilingual support (ID/EN)
- [ ] Icon `FileText` dan `Download` dari lucide-react
- [ ] Hover effects pada cards
- [ ] Disclaimer text di bawah (optional)
- [ ] `npm run typecheck` berhasil
- [ ] Styling consistent dengan design system yang ada

### Technical Stack
- Next.js (static file serving)
- TypeScript
- Tailwind CSS
- shadcn/ui (Card, Button components)
- lucide-react (icons)
- Context API untuk language

### Estimasi Effort
- **Content/Dummy PDFs**: 1 hour (create or find placeholder PDFs)
- **Frontend/UI**: 3 hours (section creation, card layout)
- **Translations**: 0.5 hour (add translations)
- **Testing**: 0.5 hour
- **Total**: ~5 hours (setengah hari kerja)

---

## Integration Notes

### Shared Dependencies
- Keduanya menggunakan existing UI component library
- Keduanya memerlukan translation updates di `lib/translations.ts`
- Keduanya tidak memerlukan backend/API baru (MVP phase)

### Translation Keys to Add

```typescript
// lib/translations.ts additions

tracking: {
  title: {
    EN: "Pearl Provenance Tracking",
    ID: "Pelacakan Provenans Mutiara"
  },
  subtitle: {
    EN: "Verify authenticity and origin",
    ID: "Verifikasi keaslian dan asal"
  },
  origin: {
    EN: "Origin",
    ID: "Asal"
  },
  rfidUid: {
    EN: "RFID UID",
    ID: "RFID UID"
  },
  dnaHash: {
    EN: "DNA-HASH",
    ID: "DNA-HASH"
  },
  status: {
    EN: "Status",
    ID: "Status"
  },
  verified: {
    EN: "Authenticity Verified",
    ID: "Keaslian Terverifikasi"
  },
  notFound: {
    EN: "Pearl ID not found",
    ID: "ID Mutiara tidak ditemukan"
  },
  viewDetails: {
    EN: "View Full Details",
    ID: "Lihat Detail Lengkap"
  }
},

about: {
  // ... existing keys
  legalDocuments: {
    EN: "Legal Documents",
    ID: "Dokumen Legal"
  },
  legalDocumentsDesc: {
    EN: "Download official company documents and certifications",
    ID: "Unduh dokumen resmi dan sertifikasi perusahaan"
  },
  legalDocumentsDisclaimer: {
    EN: "All documents are official and regularly updated. For latest versions, please contact us.",
    ID: "Semua dokumen adalah resmi dan diperbarui secara berkala. Untuk versi terbaru, silakan hubungi kami."
  }
}
```

---

## Priority & Timeline

### Recommended Implementation Order:
1. **Feature 2** (PDF Download) - Easier, less complex
   - Estimasi: 5 hours
   - Impact: Medium (adds value to About page)
   
2. **Feature 1** (QR Tracking) - More complex, higher impact
   - Estimasi: 7 hours
   - Impact: High (new core feature)

### Total Effort: ~12 hours (~1.5 hari kerja)

---

## Enhancement: Dynamic Pearl Details Page

**Status:** ✅ Completed (2026-05-04)  
**Type:** User Experience Enhancement  
**Priority:** High

### Deskripsi
Implementasi halaman detail produk dinamis untuk setiap mutiara individual, dengan informasi lengkap spesifikasi, gambar, harga, dan autentikasi. Halaman ini menjadi destination dari tracking page untuk memberikan user complete product experience.

### Problem Statement
Pada implementasi awal, link "View Full Details" di tracking page mengarah ke generic `/pearl-details` tanpa ID spesifik. User tidak bisa melihat detail produk yang sesuai dengan pearl yang mereka track. Perlu ada:
- Dynamic routing per pearl ID
- Complete product specifications
- Integration dengan tracking data
- E-commerce ready display (price, images, CTA)

### Solution Implemented

#### 1. **Dynamic Routing**
- Route: `/pearl-details/[id]`
- Contoh: `/pearl-details/GDP001`, `/pearl-details/GDP002`, `/pearl-details/GDP003`
- 404 handling untuk invalid IDs

#### 2. **Extended Data Model**
Updated `TrackingData` interface dengan `details` object:

```typescript
interface TrackingData {
  id: string;
  origin: string;
  rfidUid: string;
  dnaHash: string;
  status: string;
  timestamp: string;
  details?: {
    name: string;           // Product name (EN)
    nameID: string;         // Product name (ID)
    price: string;          // USD pricing
    size: string;           // mm dimensions
    weight: string;         // grams
    quality: string;        // AAA, AAA+, AAAA
    color: string;          // Pearl color
    shape: string;          // Round, Drop, etc.
    luster: string;         // Luster grade
    image: string;          // Product image path
    description: string;    // EN description
    descriptionID: string;  // ID description
    certificateUrl?: string; // Certificate download
  };
  stages: Array<{...}>;
}
```

#### 3. **Pearl Inventory Data**
Added complete specifications untuk 3 pearls:

**GDP001 - South Sea Pearl (Golden Premium)**
- Price: USD 4,500
- Size: 12-14mm, Weight: 8.5g
- Quality: AAA+
- Color: Golden, Shape: Near Round
- Luster: Exceptional

**GDP002 - South Sea Pearl (White Elegance)**
- Price: USD 3,800
- Size: 11-13mm, Weight: 7.2g
- Quality: AAA
- Color: White, Shape: Round
- Luster: Excellent

**GDP003 - South Sea Pearl (Silver Champagne)**
- Price: USD 5,200
- Size: 14-16mm, Weight: 9.8g
- Quality: AAAA
- Color: Silver Champagne, Shape: Drop
- Luster: Mirror-like

#### 4. **Page Features**
**Hero Section:**
- Large product image dengan verified badge
- 3 quick stats cards (Quality, Size, Luster)

**Product Information:**
- Product name dengan collection badge
- Price display
- Full description (multilingual)

**Specifications Grid:**
- Pearl ID, Origin
- RFID UID, DNA-HASH
- Color, Shape, Weight
- 2-column responsive grid

**Authenticity Section:**
- Verification badge dengan DNA-HASH
- Certificate download button
- Trust indicators

**Call-to-Actions:**
- "Contact Concierge" button (primary)
- "View Provenance History" link (back to tracking)

**Trust Badges:**
- Authenticity Guaranteed
- Blockchain Tracked
- Insurance Available
- Worldwide Shipping

### Technical Implementation

**Files Changed:**
1. `src/lib/tracking-data.ts`
   - Extended interface dengan `details` field
   - Added complete data untuk GDP001, GDP002, GDP003

2. `src/app/tracking/[id]/page.tsx`
   - Updated link dari `/pearl-details` → `/pearl-details/${id}`

3. `src/app/pearl-details/[id]/page.tsx` (NEW)
   - Complete product detail page
   - Dynamic data fetching based on ID
   - 404 handling
   - Multilingual support
   - Responsive design

### Acceptance Criteria (DoD)

- [x] Dynamic route `/pearl-details/[id]` implemented
- [x] Extended `TrackingData` interface dengan `details` object
- [x] Complete data untuk minimal 3 pearl IDs
- [x] Product hero section dengan large image
- [x] Quick stats display (Quality, Size, Luster)
- [x] Full specifications grid (8+ fields)
- [x] Authenticity verification section
- [x] Certificate download button
- [x] CTA buttons (Contact, View Provenance)
- [x] Trust badges display
- [x] 404 handling untuk invalid IDs
- [x] Multilingual support (EN/ID)
- [x] Responsive design (mobile & desktop)
- [x] Bidirectional navigation (Tracking ↔ Details)
- [x] TypeScript validation passed
- [x] Consistent design dengan existing UI

### Test URLs

✅ **Production URLs:**
- http://localhost:9002/pearl-details/GDP001
- http://localhost:9002/pearl-details/GDP002
- http://localhost:9002/pearl-details/GDP003
- http://localhost:9002/pearl-details/INVALID (404 test)

✅ **Navigation Flow:**
- Tracking → Details: `/tracking/GDP001` → Click "View Full Details" → `/pearl-details/GDP001`
- Details → Tracking: `/pearl-details/GDP001` → Click "View Provenance History" → `/tracking/GDP001`

### Estimasi vs Actual Time

| Task | Estimated | Actual | Notes |
|------|-----------|--------|-------|
| Data model extension | 1 hour | 0.5 hour | Interface update straightforward |
| Pearl data population | 1.5 hours | 1 hour | Copy-paste pattern efficient |
| Page UI development | 3 hours | 2 hours | Component reuse helped |
| Testing & refinement | 1 hour | 0.5 hour | No major issues found |
| **TOTAL** | **6.5 hours** | **4 hours** | ✅ Completed ahead of schedule |

**Efficiency Factors:**
- Existing component library (shadcn/ui) sangat membantu
- Data structure sudah well-defined dari tracking feature
- No backend integration needed (dummy data)
- Parallel development dengan tracking feature

### Dependencies Met
- ✅ Tracking page already implemented (Issue #18)
- ✅ UI components library available (shadcn/ui)
- ✅ Language context ready (useLanguage hook)
- ✅ Routing system proven (Next.js App Router)
- ✅ Data structure compatible (TrackingData interface)

### Business Value
**User Experience:**
- Seamless flow dari tracking ke product details
- Complete product information dalam satu halaman
- Professional e-commerce presentation
- Trust building dengan authenticity display

**E-commerce Ready:**
- Product pricing displayed
- High-quality product showcase
- Clear CTA untuk inquiry/purchase
- Trust badges untuk conversion

**Technical:**
- Scalable untuk additional pearls
- Easy data maintenance
- Type-safe implementation
- SEO-friendly dynamic routes

---

## Sprint Summary (2026-05-04)

### Completed Items

#### Issue #19: PDF Download ✅
- **Estimated:** 5 hours
- **Actual:** ~3 hours
- **Status:** Closed
- **Files:** about/page.tsx, translations.ts, /public/documents/

#### Issue #18: QR Tracking ✅
- **Estimated:** 7 hours
- **Actual:** ~4 hours
- **Status:** Closed
- **Files:** tracking/[id]/page.tsx, tracking-data.ts, translations.ts

#### Enhancement: Pearl Details Page ✅
- **Estimated:** 6.5 hours
- **Actual:** ~4 hours
- **Status:** Completed
- **Files:** pearl-details/[id]/page.tsx, tracking-data.ts (extended)

### Total Sprint Time
- **Estimated:** 18.5 hours (~2.3 days)
- **Actual:** ~11 hours (~1.4 days)
- **Efficiency:** 59% faster than estimated ⚡
- **Quality:** Zero new TypeScript errors, all features working

### Key Success Factors
1. Well-defined component library accelerated UI development
2. Data structure planning allowed easy extensions
3. No backend dependency simplified implementation
4. Parallel development possible (independent features)
5. Existing patterns (dynamic routes, translations) proven and reusable

---

## Future Enhancements

### Pearl Details (Phase 2+):
- [ ] Add to cart functionality
- [ ] Image gallery (multiple angles)
- [ ] 360° product view
- [ ] Size comparison tool
- [ ] Similar pearls recommendations
- [ ] Customer reviews section
- [ ] Share product functionality
- [ ] Wishlist integration
- [ ] Real-time availability status
- [ ] Price history chart

### QR Tracking (Phase 2+):
- [ ] Real QR scanner functionality (camera access)
- [ ] Backend API integration for real data
- [ ] Blockchain verification integration
- [ ] Real-time status updates
- [ ] Share tracking link functionality
- [ ] Print/export tracking report

### PDF Download (Phase 2+):
- [ ] Replace dummy PDFs with real legal documents
- [ ] Add file preview before download
- [ ] Version history for documents
- [ ] Document expiry notifications
- [ ] Digital signature verification
- [ ] Admin panel to upload/update documents

---

## Notes
- Semua MVP features sudah production-ready dengan dummy data
- Real data integration memerlukan backend API development
- Design system consistency terjaga di semua features
- TypeScript strict mode compliance maintained
- Performance optimization belum dilakukan (dapat dilakukan jika diperlukan)
- SEO optimization dapat ditambahkan (meta tags, structured data)
