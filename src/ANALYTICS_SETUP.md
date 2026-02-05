# 📊 Google Analytics Setup Guide for Sweet Whirl

## ✅ What's Already Integrated

Google Analytics is **already installed** in your Sweet Whirl website! Here's what we're tracking:

### 🎯 **Events Being Tracked:**
1. **Order Now Clicks** - From 3 locations:
   - Hero section main button
   - Navigation bar (desktop & mobile)
   - Custom cake section

2. **Page Views** - Automatic tracking of all page visits

3. **User Analytics** (Automatic):
   - Number of visitors
   - Location (country, city)
   - Device type (mobile, tablet, desktop)
   - Browser used
   - Session duration
   - New vs returning visitors

---

## 🚀 **How to Activate Google Analytics**

### **Step 1: Create Google Analytics Account**

1. Go to [analytics.google.com](https://analytics.google.com)
2. Click **"Start measuring"** or **"Admin"** (gear icon)
3. Click **"Create Account"**
4. Enter account name: `Sweet Whirl Bakery`
5. Click **"Next"**

### **Step 2: Create a Property**

1. Property name: `Sweet Whirl Website`
2. Reporting time zone: Choose your timezone
3. Currency: Choose your currency
4. Click **"Next"**

### **Step 3: Set Up Data Stream**

1. Choose platform: **"Web"**
2. Enter website URL: `https://your-website-url.vercel.app` (you'll get this after deploying)
3. Stream name: `Sweet Whirl Main Site`
4. Click **"Create stream"**

### **Step 4: Get Your Measurement ID**

After creating the stream, you'll see:

```
Measurement ID: G-XXXXXXXXXX
```

**Copy this ID!** It looks like `G-ABC123DEF4`

### **Step 5: Add Measurement ID to Your Website**

1. Open `/src/config.ts` in your code
2. Find this line:
   ```typescript
   export const GA_MEASUREMENT_ID = 'YOUR_GA_MEASUREMENT_ID';
   ```

3. Replace `YOUR_GA_MEASUREMENT_ID` with your actual ID:
   ```typescript
   export const GA_MEASUREMENT_ID = 'G-ABC123DEF4';
   ```

4. Save the file
5. Deploy to Vercel again

### **Step 6: Verify It's Working**

1. Go back to Google Analytics
2. Click **"Reports"** → **"Realtime"**
3. Open your website in a new tab
4. You should see yourself as a live visitor!
5. Try clicking "Order Now" and watch the events appear in real-time

---

## 📱 **What You Can Track**

### **In Google Analytics Dashboard:**

#### **Realtime Report** (Live data)
- Current visitors on your site right now
- What pages they're viewing
- Where they're from
- What device they're using

#### **User Acquisition** (How people find you)
- Direct visits (typed URL)
- Social media (Instagram links)
- Referrals (other websites)
- Search engines

#### **Engagement**
- Most viewed pages/sections
- Average time on site
- Scroll depth
- Button clicks ("Order Now" events)

#### **Demographics**
- Visitor locations (countries, cities)
- Age ranges
- Gender
- Interests

#### **Technology**
- Devices (mobile 📱, desktop 💻, tablet)
- Browsers (Chrome, Safari, etc.)
- Operating systems (iOS, Android, Windows)

#### **Custom Events We're Tracking:**
1. **Instagram Order Clicks**
   - Location: Hero Section
   - Location: Navigation Bar
   - Location: Custom Cake Section

---

## 📊 **Understanding Your Data**

### **Key Metrics to Watch:**

1. **Users** - Total number of unique visitors
2. **Sessions** - Total number of visits (one person can have multiple sessions)
3. **Pageviews** - How many pages were viewed
4. **Bounce Rate** - % of people who left without interacting
5. **Average Session Duration** - How long people stay
6. **Conversion Rate** - % of people who clicked "Order Now"

### **Questions You Can Answer:**

✅ How many people visit daily/weekly/monthly?  
✅ Which section is most popular?  
✅ Are people using mobile or desktop?  
✅ Where are my customers located?  
✅ How many people click "Order Now"?  
✅ What time of day do I get most visitors?  
✅ Are visitors returning or first-time?

---

## 📱 **Google Analytics Mobile App**

Download the app to check stats on the go!

- **iOS**: [App Store](https://apps.apple.com/app/google-analytics/id881599038)
- **Android**: [Google Play](https://play.google.com/store/apps/details?id=com.google.android.apps.giant)

**Features:**
- Real-time visitor tracking
- Push notifications for traffic spikes
- Quick overview of key metrics
- Check stats anytime, anywhere

---

## 🎯 **Advanced Tracking (Optional)**

Want to track more? You can add:

### **Track Product Views**
When someone hovers over a product in Best Sellers:

```typescript
import { trackProductInteraction } from '../src/analytics';

// On hover
trackProductInteraction('Lotus Biscoff Cake');
```

### **Track Section Views**
When someone scrolls to a section:

```typescript
import { trackSectionView } from '../src/analytics';

trackSectionView('About Section');
```

These are already set up in `/src/analytics.ts` - just uncomment or add them where needed!

---

## 🔒 **Privacy & GDPR Compliance**

We've already configured:
- ✅ **IP Anonymization** - Visitor IPs are anonymized
- ✅ **No Personal Data** - We don't collect names, emails, or sensitive info
- ✅ **Cookie-based tracking** - Standard Google Analytics cookies

**Note:** If you operate in EU/UK, you may need a cookie consent banner. For a small bakery website, basic analytics is usually fine, but consult local regulations if needed.

---

## 🆘 **Troubleshooting**

### **Not seeing data?**
1. Check that you replaced `YOUR_GA_MEASUREMENT_ID` in `/src/config.ts`
2. Make sure you deployed the updated code to Vercel
3. Check browser console for errors (F12 → Console)
4. Wait 24-48 hours for full reporting (Realtime works immediately)

### **Events not tracking?**
1. Open browser console (F12)
2. Look for `📊 Event tracked:` messages when you click "Order Now"
3. If you see the messages, events are working!

### **Need help?**
- [Google Analytics Help Center](https://support.google.com/analytics)
- [GA4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)

---

## ✨ **Quick Reference**

### **File Locations:**
- **Analytics Functions**: `/src/analytics.ts`
- **Configuration**: `/src/config.ts`
- **Initialization**: `/src/main.tsx`
- **Tracking Implementations**:
  - `/components/Hero.tsx`
  - `/components/Navigation.tsx`
  - `/components/Customization.tsx`

### **What's Tracked:**
- ✅ All page views
- ✅ "Order Now" clicks (3 locations)
- ✅ User location & device info
- ✅ Session duration
- ✅ Traffic sources

---

## 🎉 **You're All Set!**

Once you add your Measurement ID and deploy, you'll start collecting data automatically. Check the **Realtime** report in Google Analytics to see visitors in real-time!

**Remember:** Analytics data improves over time. The more data you collect, the better insights you'll get about your customers! 📈✨

---

**Questions?** Open an issue or check the Google Analytics documentation!
