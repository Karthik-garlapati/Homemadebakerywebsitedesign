# 🍰 Sweet Whirl Bakery Website

A beautiful, modern bakery website for Sweet Whirl - handcrafted with love using React, Tailwind CSS, and Motion.

## ✨ Features

- **Smooth Loading Animation** - Welcoming brand animation on first visit
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Interactive Elements** - Floating emoji animations on hover
- **Instagram Integration** - Direct ordering through Instagram DM
- **Product Showcase** - Beautiful best sellers gallery with Bento grid layout
- **Custom Cake Services** - Highlight personalized cake offerings
- **Social Proof** - Instagram gallery preview

## 🚀 Deploy to Vercel

### **IMPORTANT: Files You Need**

All required files are now included! ✅
- `index.html` - Entry point
- `vite.config.ts` - Vite configuration  
- `tsconfig.json` - TypeScript config
- `package.json` - Dependencies
- `vercel.json` - Deployment config
- `/src/main.tsx` - React entry point

### Option 1: Deploy from GitHub (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Sweet Whirl website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sweet-whirl.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel auto-detects settings (Vite framework)
   - Click "Deploy"
   - Done! 🎉

### Option 2: Deploy with Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow prompts:**
   - Login to Vercel
   - Confirm project settings
   - Deploy!

### Option 3: Drag & Drop

1. **Build your project:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Drag the `dist` folder to Vercel dashboard
   - Done!

## 📦 What Files Are Deployed?

Vercel needs these files (all included in this project):

### Required:
- ✅ `package.json` - Dependencies and build scripts
- ✅ `App.tsx` - Main application
- ✅ `/components/*` - All React components
- ✅ `/styles/globals.css` - Styles
- ✅ `vercel.json` - Vercel configuration

### Auto-Generated (Don't upload these):
- ❌ `node_modules/` - Vercel installs these automatically
- ❌ `dist/` - Built automatically during deployment

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🌐 Custom Domain

After deploying to Vercel:

1. Go to your project settings
2. Click "Domains"
3. Add your custom domain (e.g., `sweetwhirl.com`)
4. Follow DNS configuration instructions
5. SSL certificate is automatic!

## 📊 Add Analytics (Optional)

**Google Analytics is already integrated!** 🎉

To activate visitor tracking:
1. See **[ANALYTICS_SETUP.md](./ANALYTICS_SETUP.md)** for complete instructions
2. Get your free Google Analytics Measurement ID
3. Add it to `/src/config.ts`
4. Deploy and start tracking!

**What you'll track:**
- Number of visitors (daily, weekly, monthly)
- "Order Now" button clicks
- User locations and devices
- Session duration and page views
- Traffic sources

**Alternative options:**
- Vercel Analytics (one-click in dashboard)
- Plausible Analytics (privacy-focused)

## 🎨 Technology Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Motion (Framer Motion)** - Animations
- **Vite** - Build tool
- **Lucide React** - Icons

## 📱 Instagram Integration

All "Order Now" buttons link to: `https://ig.me/m/sweet_whirl_`

Update this in the following files if needed:
- `/components/Hero.tsx`
- `/components/Navigation.tsx`
- `/components/Customization.tsx`

## 🍰 Made with love for Sweet Whirl

**Tagline:** Crave. Create. Celebrate.

**Instagram:** [@sweet_whirl_](https://instagram.com/sweet_whirl_)

---

**Questions?** Feel free to reach out or check the Vercel documentation at [vercel.com/docs](https://vercel.com/docs)