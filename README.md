# Canara Bank Loan Eligibility App
### React Native (Expo) | Android + Web | FY 2026-27

---

## What's included

| File | Purpose |
|------|---------|
| `App.js` | Navigation setup (Stack + Bottom Tabs) |
| `src/context/LoanContext.js` | Global state — all customer data in one place |
| `src/utils/calculations.js` | **All loan policy logic** (POLICY/85/2026) |
| `src/components/index.js` | Reusable UI components (forms, cards, verdict banners) |
| `src/theme/index.js` | Canara Bank brand colors & typography |
| `src/screens/HomeScreen.js` | Dashboard / home |
| `src/screens/InputScreen.js` | Customer data entry (4 tabs) |
| `src/screens/HousingLoanScreen.js` | Housing Loan assessment |
| `src/screens/OtherScreens.js` | Vehicle, Personal, Education, Summary screens |

---

## Loan products covered

| Product | Code | Key rules |
|---------|------|-----------|
| Housing Loan | 619 | 72x/84x/96x salary, LTV slabs, NTH 25%, property age, RERA |
| Vehicle Loan | 603/3036 | New/pre-owned margin, 84/60mo tenure, pensioner NTH 50% |
| Personal Loan (Canara Budget) | 626 | 6x-15x salary, 84mo max, co-obligant, salary a/c |
| Education Loan (IBA Model) | — | ₹10L/₹20L limits, margin slabs, CGFSEL, NIL fee |

---

## Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ → https://nodejs.org
- Expo Go app on your Android phone → Play Store

### Step 1 — Install
```bash
# Extract this zip, then:
cd CanaraLoanApp
npm install
```

### Step 2 — Run on Android (physical device)
```bash
npx expo start
# Scan the QR code in Expo Go app
```

### Step 3 — Run as Website
```bash
npx expo start --web
# Opens in browser automatically
```

---

## Build a proper Android APK

### One-time setup
```bash
npm install -g eas-cli
eas login          # Create free account at expo.dev
eas build:configure
```

### Build APK (for direct install / testing)
```bash
eas build --platform android --profile preview
# Takes ~10 minutes; downloads APK link when done
```

### Build AAB (for Google Play Store)
```bash
eas build --platform android
# Produces .aab file for Play Store upload
```

---

## Deploy as Website (free)

### Option A — Vercel (recommended, free)
```bash
npm install -g vercel
npx expo export --platform web
vercel deploy dist/
```

### Option B — Netlify (free)
```bash
npx expo export --platform web
# Drag the 'dist/' folder to netlify.com/drop
```

### Option C — GitHub Pages (free)
```bash
npx expo export --platform web --output-dir docs
# Push to GitHub; enable Pages in repo settings
```

---

## Customize for your branch

### 1. Add your branch name in `app.json`
```json
{
  "expo": {
    "name": "CB Loan Tool — Circle Name Branch",
    ...
  }
}
```

### 2. Update interest rates in `src/utils/calculations.js`
```js
// Line ~50: change 0.085 to current RLLR
const emi = calcEMI(loanAmt, 0.085, tenure);
```

### 3. Add more loan products
Follow the pattern in `calculations.js` — add a new `assessXxxLoan(d)` function,
then add a screen in `OtherScreens.js` and a route in `App.js`.

---

## Policy Reference

All logic based on:
- **Canara Bank Retail Lending Policy FY 2026-27**
- Policy No.: POLICY/85/2026
- Date: 31/03/2026
- Retail Products & Policy Section, Head Office, Bengaluru

For policy clarifications, contact Circle Office before taking up with HO.

---

## Screens at a glance

```
Home ──▶ Input (4 tabs: Personal / Income / Loan / Credit)
         │
         ├──▶ Housing Loan Assessment (15 checks)
         ├──▶ Vehicle Loan Assessment (12 checks)
         ├──▶ Personal Loan Assessment (12 checks)
         ├──▶ Education Loan Assessment (11 checks)
         └──▶ Full Summary (all 4 + DOP table + Deviation Register)
```

Each assessment screen shows:
- ✅ Green = Eligible / meets norm
- ⚠️ Yellow = Deviation — needs higher authority
- 🔴 Red = Reject — policy non-compliance
- Final VERDICT banner with total deviations count

---

*For internal use only. Canara Bank Retail Assets Vertical.*
