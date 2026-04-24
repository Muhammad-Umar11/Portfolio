# Deployment Guide: Vercel

## Step 1: Push to GitHub

```bash
cd "c:\Users\saqiu\OneDrive\Desktop\Web Development\Portfolio"

# Add GitHub remote
git remote add origin https://github.com/MuhammadUmar11/portfolio.git

# Push to GitHub
git push -u origin main
```

**Expected output:**
```
Enumerating objects: ...
Counting objects: ...
Compressing objects: ...
Writing objects: 100% ...
Total ... (delta ...), reused ... (delta ...)
To https://github.com/MuhammadUmar11/portfolio.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

## Step 2: Deploy to Vercel

### Option A: Deploy via GitHub (Easy - Recommended)

1. **Go to https://vercel.com**
2. **Sign up / Sign in** with GitHub
3. Click **"Add New..." → "Project"**
4. **Select Repository:** `MuhammadUmar11/portfolio`
5. Vercel auto-detects:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**
7. Wait 2-3 minutes for deployment to complete ✅

**Your site will be live at:** `https://portfolio-[random].vercel.app`

### Option B: Deploy via Vercel CLI

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Navigate to project
cd "c:\Users\saqiu\OneDrive\Desktop\Web Development\Portfolio"

# 3. Deploy
vercel

# Answer prompts:
# - Set up project? Yes
# - Which scope? Personal Account
# - Link existing project? No
# - Project name? portfolio
# - Detected framework? Vite
# - Root directory? ./
# - Build command? npm run build
# - Output directory? dist
```

## Step 3: Custom Domain (Optional)

1. Go to your **Vercel Project Settings**
2. Go to **Domains**
3. Add your custom domain
4. Update DNS records at your registrar

## Step 4: Environment Variables (If Needed)

If you add EmailJS or other APIs:

1. In **Vercel → Project Settings → Environment Variables**
2. Add your keys:
   ```
   VITE_EMAILJS_SERVICE_ID = your_service_id
   VITE_EMAILJS_TEMPLATE_ID = your_template_id
   VITE_EMAILJS_PUBLIC_KEY = your_public_key
   ```

## Troubleshooting

### Build fails?
- Check logs in Vercel dashboard
- Common issues:
  - Missing Node version (set to 18+)
  - TypeScript errors
  - Missing dependencies

### Want to redeploy?
```bash
# Push to main branch
git push origin main

# Vercel auto-redeploys on push
```

### Want to switch to different branch?
In Vercel dashboard:
1. Project Settings → Git
2. Change "Production Branch" to your branch

## After Deployment

✅ Share your live portfolio link:
- `MuhammadUmar11` on GitHub
- `portfolio-[random].vercel.app` on Vercel

✅ Update your README with live link

✅ Add to portfolio, LinkedIn, resume

## Monitoring

Always check:
- **Vercel Analytics:** Real-time user metrics
- **Performance:** Check Page Speed Insights
- **Logs:** Monitor any errors in Vercel dashboard
