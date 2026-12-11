# FarmSure — Assured Contract Farming & Land Access System

**Official Problem Statement ID:** 1640  
**Problem Statement Title:** Assured Contract Farming System for Stable Market Access  
**Tagline:** Growing Trust. Securing Markets.  

---

## 🌾 Overview

**FarmSure** is a modern agricultural technology SaaS platform engineered to protect farmers from mandi price volatility and distress sales while assuring corporate agricultural buyers of consistent, high-grade produce volumes. 

FarmSure provides transparent, version-controlled price negotiations, legally structured farming contracts, verifiable 6-to-8 stage milestone tracking, and simulated escrow payment records. In addition, FarmSure features a dedicated **Farmland Access Module** connecting landowners of underutilized cultivable parcels with industrious farmers for structured lease and crop-sharing arrangements.

---

## 👥 Core Multi-Role Ecosystem

FarmSure provides distinct, tailored workspaces for all four agricultural stakeholders:

1. **Farmer / Cultivator (e.g. Ramesh Patel, Nashik)**
   - List upcoming crop batches with expected prices, harvest dates, and quality grades.
   - Run AI compatibility matches against active corporate sourcing demands.
   - Propose, counteroffer, and accept contract terms with automatic version incrementing.
   - Update and sign off on crop readiness and transport milestones.
   - Track advance escrow deposits and final weighbridge settlement receipts.
   - Discover cultivable farmland and submit land lease proposals.

2. **Corporate Agri Buyer (e.g. Sunita Sharma, AgriFresh Retail Logistics Ltd.)**
   - Publish detailed sourcing requirements (grades, delivery windows, target price brackets).
   - Discover verified farmers and initiate assured purchase contracts.
   - Negotiate commercial terms, propose counteroffers, and agree upon versioned terms.
   - Audit field inspections, track logistics slips, and verify dockside weighbridge QC.
   - Log milestone payment releases into the financial escrow ledger.

3. **Agricultural Landowner (e.g. Krishnan Ramasamy, Salem)**
   - List idle agricultural acreage with soil classification, borewell/canal irrigation, and road connectivity.
   - Review incoming farmer lease and crop-sharing proposals.
   - Approve or decline farming arrangements with verified cultivators.

4. **Platform Operations & Governance Admin**
   - Audit ecosystem participants, review KYC documents (7/12 extracts, GSTIN, Patta records).
   - Oversee active contracts, total contract value, and milestone progression.
   - Inspect and mediate contract disputes (transit force majeure, grade tolerances).
   - Review system-wide audit logs.

---

## 🚀 Technology Stack

- **Framework:** React 18 + Vite (TypeScript)
- **Styling:** Tailwind CSS with brand color system
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Data Visualizations:** Recharts (responsive revenue and procurement charts)
- **State & Persistence:** React Context API + Browser LocalStorage persistence
- **Formatting:** Indian numbering system & currency formatting (`₹ INR`, Quintals, Tons, Kg)

---

## 🎨 Curated Agricultural Design System

FarmSure implements an enterprise-grade palette tailored to agricultural trust and fintech rigor:

- **Deep Forest Green:** `#163D2B` — Primary header branding & structural anchors
- **Primary Green:** `#24734B` — Major CTA actions & verified badges
- **Fresh Green:** `#5BA66B` — Accents & highlights
- **Soft Sage:** `#E8F0E8` — Subtle cards & background sections
- **Warm Off-White:** `#F8F8F3` — Clean app canvas background
- **Charcoal Text:** `#202820` — High-contrast readable typography
- **Secondary Text:** `#68736A` — Metadata & timestamps
- **Border Color:** `#E3E8E1` — Fine dividers & card edges
- **Muted Amber:** `#D99A35` — Pending negotiations & in-progress milestones
- **Soft Red:** `#C94C4C` — Overdue items & disputes

---

## 🛠️ Getting Started

### 1. Prerequisites
Ensure you have Node.js (v18+) and npm installed on your system.

### 2. Installation
```bash
# Navigate to the project root
cd d:/Farmsure

# Install dependencies
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or the port indicated in the terminal).

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🌟 Interactive Demonstration Sandbox

FarmSure includes a prominent **Interactive Demo Banner** fixed at the top of the screen:
- **Instant Role Switcher:** Switch between Farmer, Buyer, Landowner, and Admin personas in one click without needing to log in again.
- **One-Click Demo Login:** Dedicated buttons on the Sign-In page to immediately access any role.
- **Reset Demo Data:** Restores all sample contracts, negotiations, listings, and notifications back to their initial state at any time.
- **Local Persistence:** All newly created crops, requirements, counteroffers, milestone confirmations, and payments persist in your browser across page refreshes.

---

## 📁 Project Architecture

```
d:/Farmsure/
├── public/
├── src/
│   ├── components/
│   │   ├── navigation/        # DemoBanner, Navbars
│   │   └── ui/                # Badge, Button, Card, Modal, Input, Select, StatCard, Toast
│   ├── context/
│   │   └── AppContext.tsx     # Central state management & local persistence
│   ├── data/
│   │   └── mockData.ts        # Realistic Indian agricultural dataset
│   ├── layouts/
│   │   ├── AppLayout.tsx      # Authenticated shell with role-specific sidebars
│   │   └── PublicLayout.tsx   # Public marketing layout with header & footer
│   ├── pages/
│   │   ├── auth/              # LoginPage, RegisterPage with role tabs
│   │   ├── contracts/         # ContractsListPage, ContractDetailPage (flagship negotiation)
│   │   ├── crops/             # MarketplacePage, CropDetailPage, MyCropsPage, PostCropModal
│   │   ├── dashboard/         # FarmerDashboard, BuyerDashboard, LandownerDashboard, AdminDashboard
│   │   ├── farmland/          # FarmlandPage, LandDetailPage, LandRequestsPage, LandListingsPage
│   │   ├── matching/          # MatchingPage (algorithmic compatibility engine)
│   │   ├── notifications/     # NotificationsPage
│   │   ├── payments/          # PaymentsPage (escrow tracking & mock disbursements)
│   │   ├── profile/           # ProfilePage
│   │   └── public/            # LandingPage
│   ├── types/
│   │   └── index.ts           # Comprehensive TypeScript interfaces
│   ├── utils/
│   │   ├── formatters.ts      # INR currency, number & date helpers
│   │   └── matchingEngine.ts  # Rule-based matching simulation
│   ├── App.tsx                # Master route definition
│   ├── index.css              # Custom design tokens & Tailwind directives
│   └── main.tsx               # React DOM entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🔒 Demonstration Note
This is a **Frontend-Only Prototype** designed for evaluation of UI/UX, workflow coherence, and state handling. All transactions, negotiations, and KYC verifications are simulated within browser local storage. No live backend, payment gateway, or legal e-signatures are connected.
