# SasaFlex Website - Deployment Guide

## Quick Start

The SasaFlex website is now ready for deployment! Follow these steps to launch your site.

## ✅ Pre-Deployment Checklist

Before deploying, update these files with your actual business information:

### 1. Update Contact Information
**File**: `data/locations.ts`

```typescript
export const location: Location = {
  name: "SasaFlex Electronics Repair",
  address: "Kenyatta University, KM Market, Transformer, at Frankey's Cyber",
  phone: "+254 XXX XXX XXX",  // ← UPDATE THIS
  email: "info@sasaflex.com",  // ← UPDATE THIS
  hours: "Mon-Sat: 8:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM",
  // Update coordinates for accurate map location
  coordinates: {
    lat: -1.1718,
    lng: 36.9344,
  },
};

export const socialMedia = {
  facebook: "https://facebook.com/sasaflex",    // ← UPDATE THIS
  instagram: "https://instagram.com/sasaflex",  // ← UPDATE THIS
  twitter: "https://twitter.com/sasaflex",      // ← UPDATE THIS
};
```

### 2. Update Domain in Sitemap
**File**: `app/sitemap.ts`

Change line 4:
```typescript
const baseUrl = 'https://yourdomain.com'; // Replace with your actual domain
```

### 3. Add Your Logo
Place your logo file in the `public/` directory and update references in:
- `components/Header.tsx`
- `components/Footer.tsx`

### 4. Replace Placeholder Images
Add your business images to `public/images/` and update image references in pages.

## 🚀 Deploying to Netlify

### Option 1: Deploy with Git (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial SasaFlex website"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and select your repository
   - Configure build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `.next`
   - Click "Deploy site"

3. **Configure Contact Form**
   - After deployment, go to Site settings → Forms
   - Your contact form will be automatically detected
   - Set up form notifications in the Netlify dashboard

### Option 2: Deploy with Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the site**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## 🔧 Environment Setup

### Required Environment Variables (if any)
Currently, no environment variables are required for basic functionality.

If you add features like:
- Google Analytics: Add `NEXT_PUBLIC_GA_ID`
- Custom API integrations: Add respective API keys

Create a `.env.local` file:
```env
NEXT_PUBLIC_GA_ID=your-ga-id
```

And configure the same in Netlify Dashboard → Site settings → Environment variables

## 📧 Contact Form Setup

The contact form uses Netlify Forms (included free with Netlify hosting).

**After deployment:**
1. Navigate to your Netlify site dashboard
2. Go to Forms → Form notifications
3. Set up email notifications to receive form submissions
4. Optionally integrate with Slack, Discord, or webhook

**Form spam protection:**
- Honeypot field already included in the form
- Consider enabling Netlify's spam filters in settings

## 🌐 Custom Domain Setup

1. In Netlify Dashboard, go to Site settings → Domain management
2. Click "Add custom domain"
3. Add your domain (e.g., `www.sasaflex.com`)
4. Follow Netlify's DNS configuration instructions
5. SSL certificate will be automatically provisioned

## 📊 Analytics & Monitoring

### Add Google Analytics (Optional)

1. **Install package**
   ```bash
   npm install @next/third-parties
   ```

2. **Update `app/layout.tsx`**
   ```typescript
   import { GoogleAnalytics } from '@next/third-parties/google'
   
   // In your layout:
   <GoogleAnalytics gaId="G-XXXXXXXXXX" />
   ```

### Netlify Analytics
Enable Netlify Analytics in your site dashboard for:
- Page views
- Visitor statistics
- Performance metrics

## 🔍 SEO Checklist Post-Deployment

- ✅ Submit sitemap to Google Search Console: `https://yourdomain.com/sitemap.xml`
- ✅ Submit sitemap to Bing Webmaster Tools
- ✅ Set up Google My Business for local SEO
- ✅ Verify all meta tags are correctly displayed
- ✅ Test Open Graph tags with [opengraph.xyz](https://www.opengraph.xyz/)
- ✅ Run Lighthouse audit in Chrome DevTools
- ✅ Test mobile responsiveness on real devices

## 🧪 Testing Checklist

Before going live, test:
- [ ] All navigation links work correctly
- [ ] Contact form submits successfully
- [ ] Mobile menu opens and closes properly
- [ ] All pages are responsive (mobile, tablet, desktop)
- [ ] Images load correctly
- [ ] Google Maps embed displays your location
- [ ] Social media links work
- [ ] Phone and email links are clickable on mobile
- [ ] Page load speed is optimal (use Lighthouse)

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (requires 20+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npm run build`

### Contact Form Not Working
- Ensure form has `data-netlify="true"` attribute (already included)
- Redeploy the site if form was added after initial deployment
- Check Netlify Forms dashboard for submissions

### Images Not Loading
- Ensure images are in `/public` directory
- Use correct paths (e.g., `/images/photo.jpg`)
- Check image file sizes and optimize if needed

### Styling Issues
- Clear browser cache
- Check Tailwind CSS classes are valid
- Verify CSS variables in `globals.css`

## 📱 Post-Launch

1. **Monitor Performance**
   - Use Netlify Analytics
   - Set up Google Search Console
   - Monitor form submissions

2. **Update Content**
   - Add real customer testimonials (Phase 2)
   - Create blog posts about electronics tips
   - Update services as offerings expand

3. **Marketing**
   - Share on social media
   - Print business cards with QR code to website
   - Add website URL to all marketing materials
   - Set up Google My Business listing

## 🔄 Making Updates

To update your site after deployment:

1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub
4. Netlify will automatically rebuild and deploy

Or use the Netlify CLI:
```bash
npm run build
netlify deploy --prod
```

## 📞 Support

For technical issues with:
- **Website code**: Check GitHub Issues or README.md
- **Netlify deployment**: [Netlify Support](https://www.netlify.com/support/)
- **Next.js questions**: [Next.js Documentation](https://nextjs.org/docs)

## 🎉 You're Ready!

Your SasaFlex website is now ready to launch. Follow the steps above and your professional electronics repair website will be live in minutes!

**Estimated deployment time**: 5-10 minutes

Good luck with your business! 🚀
