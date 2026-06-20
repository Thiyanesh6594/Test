# Equity Advisor — S Thiyanesh
### Daily buy recommendations · ₹3 Cr goal planner · No-sell strategy

---

## Deploy to Vercel in 5 minutes

### Step 1 — Push to GitHub
1. Go to [github.com](https://github.com) → click **New repository**
2. Name it `equity-advisor` → **Create repository**
3. On your computer (or use GitHub's web upload):
   - Upload all these files maintaining the folder structure

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → **Sign up with GitHub** (free)
2. Click **Add New Project** → **Import** your `equity-advisor` repo
3. Framework: **Vite** (auto-detected)
4. Click **Deploy** — done in ~60 seconds

You get a URL like: `https://equity-advisor-thiyanesh.vercel.app`

### Step 3 — Add to phone home screen
**iPhone:** Open the URL in Safari → Share button → **Add to Home Screen**  
**Android:** Open in Chrome → 3-dot menu → **Add to Home screen**

It works like a native app with the blue icon. Opens full screen, no browser bar.

---

## Update prices
The CMPs in `src/App.jsx` are as of 20 Jun 2026. To update:
1. Open `src/App.jsx` → find the `STOCKS` object at the top
2. Update the `cmp:` value for any stock
3. Push to GitHub → Vercel auto-redeploys in ~30 seconds

---

## Features
- **Today tab** — Daily buy recommendations filtered by valuation gate (PE/PB/DCF)
- **Goal tab** — ₹3 Cr planner for Thiyanesh & Madhavi with interactive sliders
- **Rebalance tab** — 6-month buying plan, equal-weight target evolution
- **Stocks tab** — Full watchlist with AI analysis on tap

## Strategy rules baked in
- No selling — positions in JYOTHYLAB, WIPRO, MHRIL are held
- Valuation gate: overvalued stocks blocked even if underweight
- Equal-weight target grows as portfolio grows (₹24K → ₹40K → ₹79K → ₹1.3L over 5yr)
- Budget: ₹1,000–1,200 regular, up to ₹1,500 on off-days

---

## Folder structure
```
equity-advisor/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── public/
│   └── icon.svg
└── src/
    ├── main.jsx
    ├── App.jsx        ← All portfolio data & logic here
    └── index.css
```

## Local development
```bash
npm install
npm run dev
# Opens at http://localhost:5173
```
