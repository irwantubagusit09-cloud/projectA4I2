# Backlog: Next Phase Development

**Status:** 📋 TODO  
**Created:** 2026-05-04  
**Updated:** 2026-05-04

---

## Overview

Backlog ini berisi roadmap pengembangan berikutnya setelah completion Sprint 1 (Issues #18, #19, #20). Focus pada quality assurance, bug fixes, production readiness, dan Phase 2 features.

---

## Issue Tracking

### ✅ Completed (Sprint 1)
- [x] **#18** - Feature: QR Tracking Basic (CLOSED)
- [x] **#19** - Feature: PDF Download Akta (CLOSED)
- [x] **#20** - Enhancement: Dynamic Pearl Details Page (CLOSED)

---

## 📋 Immediate Priority (Week 1)

### 1. QA & Testing
**Issue:** [#21 - QA: Comprehensive Testing & Verification Sprint](https://github.com/Apinkgo/projectA4I/issues/21)

**Priority:** 🔴 HIGH  
**Estimated:** 8-10 hours  
**Dependencies:** None  
**Blocks:** #23 (Production Readiness)

**Objectives:**
- Test all newly implemented features (#18, #19, #20)
- Verify responsive design (mobile, tablet, desktop)
- Test language switching (EN/ID)
- Browser compatibility testing
- Performance validation
- Accessibility audit

**Test Coverage:**
- `/tracking/[id]` - GDP001, GDP002, GDP003, INVALID
- `/pearl-details/[id]` - GDP001, GDP002, GDP003, INVALID
- `/about` - Legal documents download
- Multilingual support across all pages
- Navigation flows (tracking ↔ pearl details)

**Success Criteria:**
- [ ] All URLs accessible and functional
- [ ] Responsive design verified on 3+ devices
- [ ] Language switching working correctly
- [ ] No console errors in browser
- [ ] Page load times < 2s
- [ ] All links working correctly

---

### 2. Bug Fixes
**Issue:** [#22 - Bug: Fix TypeScript Errors in Checkout Page](https://github.com/Apinkgo/projectA4I/issues/22)

**Priority:** 🔴 HIGH  
**Type:** Bug Fix  
**Estimated:** 2-3 hours  
**Dependencies:** None  
**Blocks:** #23 (Production Readiness)

**Problem:**
5 TypeScript errors in `/src/app/shop/checkout/page.tsx` due to missing translation keys.

**Errors:**
```
Line 72: Property 'authRequiredTitle' does not exist
Line 73: Property 'authRequiredDesc' does not exist
Line 191: Property 'productDetailTitle' does not exist
Line 369: Property 'certificate' does not exist
Line 370: Property 'certificateValue' does not exist
```

**Solution:**
Add missing keys to `src/lib/translations.ts`:

```typescript
checkout: {
  // ... existing keys
  authRequiredTitle: {
    EN: "Authentication Required",
    ID: "Autentikasi Diperlukan"
  },
  authRequiredDesc: {
    EN: "Please log in to proceed with checkout",
    ID: "Silakan login untuk melanjutkan checkout"
  },
  productDetailTitle: {
    EN: "Product Details",
    ID: "Detail Produk"
  },
  certificate: {
    EN: "Certificate",
    ID: "Sertifikat"
  },
  certificateValue: {
    EN: "Authenticity Certificate Included",
    ID: "Sertifikat Keaslian Disertakan"
  }
}
```

**Success Criteria:**
- [ ] All 5 TypeScript errors resolved
- [ ] `npm run typecheck` passes without errors
- [ ] Checkout page functional
- [ ] Translations working in both languages

---

### 3. Production Readiness
**Issue:** [#23 - Production: Replace Placeholder Assets & Deploy Readiness](https://github.com/Apinkgo/projectA4I/issues/23)

**Priority:** 🟡 MEDIUM  
**Estimated:** 6-8 hours  
**Dependencies:** #21 (QA Testing), #22 (Bug Fixes)  
**Blocks:** Deploy to Production

**Objectives:**
Replace all placeholder assets dengan data real untuk production deployment.

**Tasks:**

**A. Replace Placeholder PDFs** (2-3 hours)
- [ ] Replace `/public/documents/*.txt` dengan PDF files real
- [ ] Documents needed:
  - Akta Pendirian GDP
  - Surat Domisili GDP
  - NIB (Nomor Induk Berusaha)
  - Sertifikat Compliance GDP
- [ ] Add certificate PDF assets for `GDP001`, `GDP002`, and `GDP003` because current pearl-details download links resolve to 404 during QA
- [ ] Verify file sizes & formats
- [ ] Test all download links

**B. Replace Pearl Images** (2-3 hours)
- [ ] Replace placeholder images di tracking-data.ts
- [ ] High-quality pearl photography (min 1200x1200px)
- [ ] Optimized for web (WebP format recommended)
- [ ] Images needed:
  - GDP001: Golden Premium
  - GDP002: White Elegance
  - GDP003: Silver Champagne

**C. Deploy Preparation** (2 hours)
- [ ] Environment variables setup
- [ ] Production build test (`npm run build`)
- [ ] Performance optimization
- [ ] SEO meta tags review
- [ ] Analytics integration (if needed)

**Success Criteria:**
- [ ] All placeholder assets replaced
- [ ] Production build successful
- [ ] No broken links or images
- [ ] Deploy checklist complete
- [ ] Ready for staging/production deployment

---

## 🚀 Phase 2 Features (Week 2-3)

### 4. Real QR Scanner
**Issue:** [#24 - Feature: Real QR Scanner with Camera Access](https://github.com/Apinkgo/projectA4I/issues/24)

**Priority:** 🟢 MEDIUM  
**Estimated:** 12-16 hours  
**Dependencies:** #18 (QR Tracking - completed)  
**Phase:** Phase 2 Enhancement

**Objectives:**
Implement real QR code scanning functionality dengan camera access.

**Technical Approach:**
- Library: `html5-qrcode` or `qr-scanner`
- Camera permission handling
- QR decode to pearl ID
- Redirect to `/tracking/[id]` after scan

**Tasks:**
- [ ] Install & configure QR scanner library
- [ ] Implement camera UI component
- [ ] Handle camera permissions
- [ ] QR decode & validation
- [ ] Error handling (invalid QR, no camera)
- [ ] Mobile-first design
- [ ] Testing on real devices

**User Flow:**
1. User clicks "Scan QR Code" button
2. Request camera permission
3. Camera opens dengan scan overlay
4. User scans QR code on pearl certificate
5. System decodes QR → Pearl ID (e.g., GDP001)
6. Redirect to `/tracking/GDP001`

**Success Criteria:**
- [ ] Camera access working on mobile & desktop
- [ ] QR decode accurate
- [ ] Permission handling graceful
- [ ] Fallback to manual ID input
- [ ] Works on iOS & Android

---

### 5. Backend API Integration
**Issue:** [#25 - Feature: Backend API Integration for Tracking Data](https://github.com/Apinkgo/projectA4I/issues/25)

**Priority:** 🟢 MEDIUM  
**Estimated:** 20-24 hours  
**Dependencies:** #18 (QR Tracking - completed), #20 (Pearl Details - completed)  
**Phase:** Phase 2 Infrastructure  
**Blocks:** Real-time data updates, Inventory management

**Objectives:**
Replace dummy data dengan real backend API untuk tracking & pearl data.

**Architecture:**

**API Endpoints Needed:**
```
GET /api/pearls              → List all pearls
GET /api/pearls/:id          → Pearl details
GET /api/tracking/:id        → Tracking/provenance data
POST /api/tracking/:id/stage → Update stage status
GET /api/documents/:type     → Legal documents metadata
```

**Data Models:**
```typescript
// Backend Schema
interface Pearl {
  id: string;
  name: string;
  nameID: string;
  origin: string;
  rfidUid: string;
  dnaHash: string;
  price: number;
  currency: string;
  specifications: {
    size: string;
    weight: number;
    quality: string;
    color: string;
    shape: string;
    luster: string;
  };
  images: string[];
  descriptions: {
    en: string;
    id: string;
  };
  certificateUrl?: string;
  status: 'available' | 'sold' | 'reserved';
  createdAt: Date;
  updatedAt: Date;
}

interface TrackingStage {
  stage: string;
  title: string;
  titleID: string;
  description: string;
  descriptionID: string;
  completed: boolean;
  timestamp?: Date;
  metadata?: Record<string, any>;
}
```

**Tasks:**

**A. Backend Setup** (8-10 hours)
- [ ] Choose backend framework (Node.js/Express, Next.js API Routes, etc.)
- [ ] Database setup (PostgreSQL, MongoDB, etc.)
- [ ] API route implementation
- [ ] Authentication & authorization
- [ ] CORS configuration

**B. Frontend Integration** (8-10 hours)
- [ ] API client setup (fetch, axios, or SWR)
- [ ] Update tracking page to use API
- [ ] Update pearl details page to use API
- [ ] Loading states & error handling
- [ ] Data caching strategy

**C. Testing** (4 hours)
- [ ] API endpoint testing
- [ ] Integration testing
- [ ] Error scenarios
- [ ] Performance testing

**Success Criteria:**
- [ ] All endpoints functional
- [ ] Frontend successfully consumes API
- [ ] Real-time data updates working
- [ ] Error handling robust
- [ ] Performance acceptable (<500ms response time)

---

## 🎨 New Features (Week 4+)

### 6. Shopping Cart
**Issue:** [#26 - Feature: Shopping Cart Implementation](https://github.com/Apinkgo/projectA4I/issues/26)

**Priority:** 🟡 MEDIUM  
**Estimated:** 16-20 hours  
**Dependencies:** #20 (Pearl Details - completed), #27 (Expand Inventory - optional)  
**Blocks:** Checkout flow, Payment integration

**Objectives:**
Implement e-commerce shopping cart functionality.

**Features:**
- Add to cart dari pearl details page
- Cart sidebar/drawer UI
- Quantity management (pearls biasanya qty=1)
- Price calculation
- Remove items
- Persistent cart (localStorage/session)
- Cart badge di navbar

**User Flow:**
1. User di `/pearl-details/GDP001`
2. Click "Add to Cart" button
3. Cart sidebar opens dengan confirmation
4. User can continue shopping or proceed to checkout
5. Cart icon badge shows item count

**Technical:**
- State management: Context API or Zustand
- LocalStorage for persistence
- Cart validation rules
- Multi-currency support (optional)

**Tasks:**
- [ ] Cart context/state management
- [ ] Cart UI component (sidebar/modal)
- [ ] Add to cart functionality
- [ ] Update navbar dengan cart badge
- [ ] Cart page implementation
- [ ] Remove/update cart items
- [ ] Price calculation logic
- [ ] Persistence (localStorage)
- [ ] Responsive design

**Success Criteria:**
- [ ] Add to cart working from pearl details
- [ ] Cart UI accessible & functional
- [ ] Cart badge updates correctly
- [ ] Persistent across page reloads
- [ ] Works on mobile & desktop

---

### 7. Expand Pearl Inventory
**Issue:** [#27 - Feature: Expand Pearl Inventory (GDP004-GDP020+)](https://github.com/Apinkgo/projectA4I/issues/27)

**Priority:** 🟢 LOW-MEDIUM  
**Estimated:** 8-12 hours  
**Dependencies:** #20 (Pearl Details - completed), #25 (Backend API - optional)  
**Enables:** #28 (Comparison), #29 (Search/Filter), #26 (Shopping Cart)

**Objectives:**
Expand pearl inventory dari 3 items (GDP001-003) ke 20+ items untuk realistic catalog.

**Approach:**

**A. Data Generation** (4-6 hours)
- [ ] Create 17+ new pearl entries in tracking-data.ts
- [ ] Varied specifications:
  - Sizes: 8-18mm range
  - Colors: Golden, White, Silver, Black, Champagne, etc.
  - Qualities: AA, AAA, AAA+, AAAA
  - Shapes: Round, Drop, Button, Baroque, etc.
  - Price range: USD 1,500 - 15,000
- [ ] Realistic descriptions (EN/ID)
- [ ] Assign origin farms (Lombok clusters)

**B. Asset Preparation** (4-6 hours)
- [ ] Source/generate pearl images (20+ images)
- [ ] Optimize for web
- [ ] Create placeholder certificates
- [ ] RFID UIDs & DNA-HASH values

**Inventory Structure:**
```
GDP001-GDP005: Golden Pearls (various sizes)
GDP006-GDP010: White Pearls (various qualities)
GDP011-GDP015: Silver/Champagne Pearls
GDP016-GDP020: Special/Rare Pearls (Black, Baroque, etc.)
```

**Success Criteria:**
- [ ] Minimum 20 pearl entries created
- [ ] All have complete specifications
- [ ] Varied & realistic data
- [ ] Images prepared
- [ ] Accessible via tracking & pearl details pages

---

### 8. Pearl Comparison Tool
**Issue:** [#28 - Feature: Pearl Comparison Tool](https://github.com/Apinkgo/projectA4I/issues/28)

**Priority:** 🟢 LOW  
**Estimated:** 12-15 hours  
**Dependencies:** #20 (Pearl Details - completed), #27 (Expand Inventory - recommended)  
**Enhances:** User decision-making, E-commerce UX

**Objectives:**
Allow users to compare 2-4 pearls side-by-side untuk informed purchase decisions.

**Features:**
- Compare up to 4 pearls simultaneously
- Side-by-side specifications table
- Visual comparison (images)
- Price comparison
- Highlight differences
- "Add to Cart" from comparison
- Share comparison link

**User Flow:**
1. User browsing pearl catalog
2. Select "Compare" checkbox on multiple pearls
3. Click "Compare Selected" button
4. Open comparison view `/compare?ids=GDP001,GDP002,GDP003`
5. See side-by-side comparison table
6. Make purchase decision

**UI Design:**
- Sticky header dengan pearl images
- Comparison table (scrollable)
- Specs rows: Size, Weight, Quality, Color, Shape, Luster, Price, Origin, etc.
- Highlight best values (e.g., highest quality, best price)
- Quick CTA buttons

**Technical:**
- Query params for pearl IDs
- Comparison state management
- Table component design
- Responsive (stack on mobile)

**Tasks:**
- [ ] Comparison page route `/compare`
- [ ] Comparison state/context
- [ ] UI component (comparison table)
- [ ] "Compare" checkbox on catalog
- [ ] Comparison badge in navbar
- [ ] Query param parsing
- [ ] Responsive design (mobile stack)
- [ ] Share comparison link
- [ ] Print comparison feature (optional)

**Success Criteria:**
- [ ] Compare 2-4 pearls side-by-side
- [ ] All specifications visible
- [ ] Clear visual comparison
- [ ] Works on mobile (stacked)
- [ ] Can add to cart from comparison

---

### 9. Search & Filter Catalog
**Issue:** [#29 - Feature: Search & Filter for Pearl Catalog](https://github.com/Apinkgo/projectA4I/issues/29)

**Priority:** 🟢 MEDIUM  
**Estimated:** 14-18 hours  
**Dependencies:** #27 (Expand Inventory - required for meaningful search)  
**Enhances:** Product discovery, User experience

**Objectives:**
Implement comprehensive search & filter functionality untuk pearl catalog.

**Features:**

**A. Search**
- Text search by pearl name, ID, description
- Search bar in navbar
- Search results page
- Autocomplete suggestions
- Recent searches

**B. Filters**
- Price range (slider)
- Size range (mm)
- Quality (AA, AAA, AAA+, AAAA)
- Color (Golden, White, Silver, Black, etc.)
- Shape (Round, Drop, Button, Baroque)
- Origin (Lombok farm clusters)
- Availability (In Stock, Reserved, Sold)

**C. Sorting**
- Price: Low to High / High to Low
- Size: Small to Large / Large to Small
- Quality: Best First
- Newest First
- Most Popular

**User Flow:**
1. User lands on `/shop` or `/catalog`
2. See search bar & filter sidebar
3. Enter search term or select filters
4. Results update in real-time
5. Apply multiple filters
6. Sort results
7. Click pearl to view details

**UI Design:**
- Search bar prominent in header
- Filter sidebar (collapsible on mobile)
- Active filters display with remove option
- Result count display
- Grid/List view toggle
- Pagination or infinite scroll

**Technical:**
- Search algorithm (client-side or API)
- Filter state management
- Query params for bookmarkable filters
- Debounced search input
- Performance optimization (large datasets)

**Tasks:**
- [ ] Search bar component
- [ ] Search results page `/search`
- [ ] Filter sidebar component
- [ ] Filter logic implementation
- [ ] Sort functionality
- [ ] Query param handling
- [ ] Autocomplete suggestions
- [ ] Active filters display
- [ ] Result count & pagination
- [ ] Responsive design
- [ ] Performance optimization

**Success Criteria:**
- [ ] Search returns relevant results
- [ ] Filters work correctly (multiple)
- [ ] Sort options functional
- [ ] Fast & responsive
- [ ] Bookmarkable URLs (query params)
- [ ] Mobile-friendly
- [ ] Clear active filters display

---

## Dependency Graph

```
Sprint 1 (Completed):
├── #18 QR Tracking ✅
├── #19 PDF Download ✅
└── #20 Pearl Details ✅

Immediate Priority:
├── #21 QA Testing
│   └── Blocks: #23 Production Readiness
├── #22 Fix Checkout Errors
│   └── Blocks: #23 Production Readiness
└── #23 Production Readiness
    └── Requires: #21, #22
    └── Blocks: Production Deploy

Phase 2:
├── #24 QR Scanner
│   └── Requires: #18 ✅
├── #25 Backend API
│   └── Requires: #18 ✅, #20 ✅
│   └── Blocks: Real-time updates, Inventory mgmt
└── #27 Expand Inventory
    └── Requires: #20 ✅
    └── Enables: #28, #29, #26

New Features:
├── #26 Shopping Cart
│   └── Requires: #20 ✅
│   └── Optionally: #27
├── #28 Pearl Comparison
│   └── Requires: #20 ✅, #27 (recommended)
└── #29 Search & Filter
    └── Requires: #27 (required)
```

---

## Priority Matrix

| Priority | Issues | Estimated Time | Dependencies |
|----------|--------|----------------|--------------|
| 🔴 **HIGH** | #21, #22, #23 | 16-21 hours | None → #21,#22 → #23 |
| 🟡 **MEDIUM** | #24, #25, #26 | 48-60 hours | #18,#20 (done) |
| 🟢 **LOW-MED** | #27, #28, #29 | 34-45 hours | #20 (done) → #27 → #28,#29 |

---

## Recommended Sprint Planning

### **Sprint 2: Quality & Production** (Week 1)
**Focus:** Testing, bug fixes, production readiness  
**Issues:** #21, #22, #23  
**Duration:** 3-4 days  
**Outcome:** Production-ready, deployable

### **Sprint 3: Phase 2 Core** (Week 2-3)
**Focus:** Real scanner & backend infrastructure  
**Issues:** #24, #25  
**Duration:** 1.5-2 weeks  
**Outcome:** Phase 2 infrastructure complete

### **Sprint 4: Inventory & Discovery** (Week 4)
**Focus:** Expand catalog & discovery features  
**Issues:** #27, #29  
**Duration:** 1 week  
**Outcome:** Rich catalog dengan search/filter

### **Sprint 5: E-commerce UX** (Week 5)
**Focus:** Shopping experience enhancement  
**Issues:** #26, #28  
**Duration:** 1 week  
**Outcome:** Complete shopping flow

---

## Total Effort Estimation

| Category | Issues | Hours | Days (8h/day) |
|----------|--------|-------|---------------|
| Immediate Priority | #21-23 | 16-21 | 2-3 |
| Phase 2 Features | #24-25 | 32-40 | 4-5 |
| New Features | #26-29 | 50-65 | 6-8 |
| **TOTAL** | **9 issues** | **98-126 hours** | **12-16 days** |

---

## Success Metrics

### Sprint 2 (QA & Production):
- ✅ Zero TypeScript errors
- ✅ All tests passing
- ✅ Production build successful
- ✅ Real assets in place
- ✅ Deploy to staging/production

### Sprint 3 (Phase 2):
- ✅ QR scanner functional on mobile
- ✅ Backend API endpoints live
- ✅ Real-time data working
- ✅ Performance benchmarks met

### Sprint 4-5 (Features):
- ✅ 20+ pearl inventory
- ✅ Search returns relevant results
- ✅ Shopping cart functional
- ✅ Comparison tool working
- ✅ E-commerce flow complete

---

## Notes

- **Parallel Work:** Issues #24, #25, #27 can be worked on in parallel (different developers)
- **Backend Dependency:** #25 (Backend API) is optional for MVP but recommended for scale
- **Inventory First:** #27 (Expand Inventory) should be prioritized to enable #28 and #29
- **Testing Critical:** #21 (QA Testing) must be completed before production deployment
- **Bug Fix Priority:** #22 (Checkout Errors) adalah pre-existing issue yang harus di-fix

---

**Last Updated:** 2026-05-04  
**Next Review:** After Sprint 2 completion
