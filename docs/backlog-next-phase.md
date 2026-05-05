# Backlog: Branding & Investor Website Priorities

**Source of truth:** GitHub Project 9 `Branding & Investor Website Priorities`  
**Project URL:** https://github.com/users/Apinkgo/projects/9  
**Local snapshot updated:** 2026-05-05  
**Board updated:** 2026-05-05T03:00:30Z

---

## Summary

Backlog lokal ini merangkum isi board GitHub Project 9. Dokumen ini dipakai sebagai snapshot kerja agar status backlog di repo mengikuti board, bukan backlog sprint lama.

Ringkasan status saat snapshot ini dibuat:
- Branding and investor foundation `#5` sampai `#17`: **Done**
- QR, PDF, dan dynamic pearl-details sprint `#18` sampai `#20`: **Done**
- Simulation flow foundation `#31` sampai `#41`: **Done**
- Active follow-up saat ini: `#21` **In Progress**
- Open Todo backlog: `#22` sampai `#30`, `#42` sampai `#46`, dan `#52`

---

## Completed On Board

### Branding & Investor Foundation
- [x] `#5` Define brand message and investor narrative
- [x] `#6` Approve sitemap priority for branding and investor pages
- [x] `#7` Prepare core company profile content
- [x] `#8` Prepare investor content pack
- [x] `#9` Revise homepage for branding focus
- [x] `#10` Strengthen about page with company profile content
- [x] `#11` Revise investor landing page
- [x] `#12` Revise investor financials page
- [x] `#13` Revise IR deck and roadmap pages
- [x] `#14` Strengthen legal and governance pages
- [x] `#15` Align navigation and CTA flow to investor journey
- [x] `#16` Review multilingual content for priority pages
- [x] `#17` Internal review and client presentation check

### QR / PDF / Product Detail Sprint
- [x] `#18` Feature: Halaman Tracking Basic untuk Scan QR
- [x] `#19` Feature: PDF Download Akta Perusahaan di Halaman About
- [x] `#20` Enhancement: Dynamic Pearl Details Page

### Simulation Flow Foundation
- [x] `#31` Feature: Simulated Buy Flow on Product Page
- [x] `#32` Feature: Local Purchase State for Simulation Flow
- [x] `#33` Feature: Profile Page Extension for Simulated Ownership
- [x] `#34` Feature: Membership Tier Logic for Simulation Flow
- [x] `#35` Feature: QR Entry to Product Navigation
- [x] `#36` Feature: Product Detail CTA Integration for Buy Journey
- [x] `#37` Feature: Certificate Simulation for Purchased Product
- [x] `#38` Feature: Shop Page Click Flow Coverage
- [x] `#39` Feature: Basic Form Validation for Buy Simulation
- [x] `#40` Feature: UI Feedback After Simulated Purchase
- [x] `#41` Feature: Purchase Persistence Check for Reload Consistency

---

## Current Active Item

- [ ] `#21` QA: Comprehensive Testing & Verification Sprint
  - Board status: `In Progress`
  - Workflow: `Doing`

---

## Current Todo Backlog

### Near-Term Follow-Up
- [ ] `#22` Bug: Fix TypeScript Errors in Checkout Page
- [ ] `#23` Production: Replace Placeholder Assets & Deploy Readiness
- [ ] `#24` Feature: Real QR Scanner with Camera Access
- [ ] `#25` Feature: Backend API Integration for Tracking Data
- [ ] `#26` Feature: Shopping Cart Implementation
- [ ] `#27` Feature: Expand Pearl Inventory (GDP004-GDP020+)
- [ ] `#28` Feature: Pearl Comparison Tool
- [ ] `#29` Feature: Search & Filter for Pearl Catalog
- [ ] `#30` QA: Audit locale multibahasa untuk scope backlog aktif

### Explicit Hold Items
- [ ] `#42` Feature: HOLD - Backend API Integration for Purchase Sync
- [ ] `#43` Feature: HOLD - Real Shopping Cart System
- [ ] `#44` Feature: HOLD - Authentication System for Ownership Access
- [ ] `#45` Feature: HOLD - Payment or Wallet System
- [ ] `#46` Feature: HOLD - RFID or Hardware Integration

### Content Backlog
- [ ] `#52` Content: Generate Project Page Narratives

---

## Notes

- Status di dokumen ini mengikuti field `Status` pada board, bukan interpretasi lokal dari code state.
- Ada kemungkinan sebagian issue sudah berubah di code tetapi belum dipindahkan statusnya di board; jika terjadi konflik, board tetap dianggap sumber kebenaran sampai status board diperbarui.
- Helper query repo untuk backlog sekarang diarahkan ke GitHub Project 9 melalui `docs/query-backlog.graphql`.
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
