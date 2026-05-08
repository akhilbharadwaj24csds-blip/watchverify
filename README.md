# DialTruth — Watch Authenticity Verifier

AI-powered watch authentication: photo upload + adaptive questioning + full report.

## Files

```
watchverify/
├── index.html        ← the entire frontend
├── api/
│   └── analyze.js    ← serverless API proxy (keeps your key secret)
└── vercel.json       ← Vercel deployment config
```

## Deploy to Vercel (free, ~5 minutes)

### Step 1 — Get your Anthropic API key
1. Go to https://console.anthropic.com
2. Sign up / log in
3. Click **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

### Step 2 — Put the code on GitHub
1. Go to https://github.com → **New repository** → name it `watchverify`
2. Upload all 3 files maintaining the folder structure:
   - `index.html` (root)
   - `api/analyze.js`
   - `vercel.json` (root)
3. Commit

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → **Sign up with GitHub** (free)
2. Click **Add New Project** → Import your `watchverify` repo
3. Click **Deploy** (Vercel auto-detects the config)

### Step 4 — Add your API key (critical!)
1. In your Vercel project → **Settings** → **Environment Variables**
2. Add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your key from Step 1
3. Click **Save**
4. Go to **Deployments** → **Redeploy** (so the key takes effect)

### Done!
Vercel gives you a free URL like `https://watchverify-xyz.vercel.app` — share it with friends.

## How it works

1. User uploads a watch photo
2. AI analyzes the image and asks up to 6 targeted follow-up questions
3. Questions adapt based on what the AI sees and previous answers
4. Final report includes: authenticity score, brand/model, positive indicators, red flags, and in-person checks to do

## Cost

- Vercel hosting: **free**
- Anthropic API: ~$0.01–0.03 per verification (very cheap)
- You can set spend limits at console.anthropic.com

## Customization tips

- Change `MAX_QUESTIONS` in index.html (line ~200) to ask more/fewer questions
- Edit the hero text in index.html to rebrand it
- The color palette uses CSS variables at the top of the `<style>` block — easy to retheme
