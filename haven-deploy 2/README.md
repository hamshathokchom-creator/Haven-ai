# 🛡 Haven — Deploy Guide

Get your app live at **your own domain** in under 10 minutes.

---

## Option A — Deploy to Vercel (Recommended, Free)

### Step 1 — Upload to GitHub
1. Go to https://github.com and create a free account (if you don't have one)
2. Click **"New repository"** → name it `haven-ai` → click **Create**
3. Upload all these files by dragging them into the GitHub page

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click **"Add New Project"**
3. Select your `haven-ai` repo
4. Under **Environment Variables**, add:
   - Key: `VITE_ANTHROPIC_API_KEY`
   - Value: your API key from https://console.anthropic.com
5. Click **Deploy** → your site goes live instantly!

**Your free URL:** `haven-ai.vercel.app`

---

## Option B — Deploy to Netlify (Also Free)

1. Go to https://netlify.com → sign up
2. Drag and drop the entire `haven-deploy` folder onto the Netlify dashboard
3. Done! You get a URL like `haven-ai.netlify.app`

---

## Option C — Add Your Own Domain ($10-15/year)

Great domain options:
- `havenai.app`
- `tryhavenai.com`
- `haven.ai` (premium)
- `usehaven.co`

**Where to buy:**
- https://namecheap.com (~$10/year)
- https://godaddy.com
- https://porkbun.com (cheapest)

**Connect to Vercel:**
1. Buy domain on Namecheap
2. In Vercel → your project → Settings → Domains
3. Add your domain → follow the DNS instructions
4. Done in ~5 minutes ✅

---

## Local Development

```bash
# Install dependencies
npm install

# Start local server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build
```

---

## File Structure

```
haven-deploy/
├── index.html          ← Entry HTML
├── vite.config.js      ← Build config
├── package.json        ← Dependencies
├── vercel.json         ← Vercel routing
├── netlify.toml        ← Netlify routing
├── .env.example        ← API key template
├── public/
│   └── favicon.svg     ← Haven shield icon
└── src/
    ├── main.jsx        ← React entry
    └── App.jsx         ← Full Haven app
```

---

## Get Your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up / log in
3. Click **API Keys** → **Create Key**
4. Copy the key → paste it as `VITE_ANTHROPIC_API_KEY` in Vercel

---

Built with ❤️ — Haven AI
