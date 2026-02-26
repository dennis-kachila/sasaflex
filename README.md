# SasaFlex Electronics Repair Website

A modern, responsive website for SasaFlex - your trusted electronics repair service provider in Kenyatta University, Kenya.

## 🚀 Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **SEO Optimized**: Built-in SEO with metadata, Open Graph tags, and semantic HTML
- **Fast Performance**: Built with Next.js 14 for optimal speed and performance
- **Modern UI**: Clean, professional design with SasaFlex brand colors
- **Contact Form**: Integrated contact/quote request form ready for Netlify Forms
- **Service Showcase**: Comprehensive display of all repair services
- **Interactive Navigation**: Smooth navigation with mobile-friendly menu

## 🎨 Brand Colors

- Primary (Neon Green): `#00ee71`
- Secondary (Red): `#ff3131`
- Background: `#ffffff`
- Gradient: `linear-gradient(180deg, #cdffd8, #f694ff)`

## 📦 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Deployment**: Optimized for Netlify
- **Forms**: Netlify Forms (serverless)

## 🏗️ Project Structure

```
sasaflex/
├── app/                      # Next.js App Router pages
│   ├── about/               # About Us page
│   ├── services/            # Services page
│   ├── how-it-works/        # How It Works page
│   ├── contact/             # Contact/Quote page
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles with brand tokens
├── components/              # Reusable React components
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── ContactForm.tsx     # Quote request form
│   └── ServiceCard.tsx     # Service display card
├── data/                    # Content data files
│   ├── services.ts         # Repair services data
│   ├── benefits.ts         # Unique selling points
│   └── locations.ts        # Contact & location info
└── public/                  # Static assets
```

## 🛠️ Development

### Prerequisites

- Node.js 20+ and npm
- Git

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd sasaflex
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 Pages

- **Home** (`/`) - Hero section, benefits, services overview, process
- **About** (`/about`) - Company story, mission, values, expertise
- **Services** (`/services`) - Detailed breakdown of all repair services
- **How It Works** (`/how-it-works`) - 4-step repair process explanation
- **Contact** (`/contact`) - Contact form, location, map, contact info

## 🌐 Deployment

### Netlify Deployment

1. Connect your Git repository to Netlify
2. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
3. Add environment variables (if needed)
4. Deploy!

### Contact Form Setup

The contact form is configured for Netlify Forms. To enable:

1. Ensure `data-netlify="true"` is in the form element (already included)
2. After deployment, Netlify will automatically detect and enable the form
3. View submissions in Netlify dashboard under Forms

## 📍 Business Information

- **Location**: Kenyatta University, KM Market, Transformer, at Frankey's Cyber
- **Phone**: +254758314508
- **Email**: sasaflexrepairs@gmail.com
- **Hours**: Mon-Sat: 8:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM

## 🎯 Services Offered

1. **Mobile Phone Repair** - Screen replacement, battery, water damage, charging port, software, camera, buttons
2. **Laptop & Computer Repair** - Screen, battery, keyboard, virus removal, hardware, data recovery, upgrades
3. **Other Electronics** - Game consoles, TVs, smartwatches, cameras, home appliances
4. **Diagnostic Services** - Free diagnostics and expert consultation

## ✨ Unique Selling Points

- ⚡ 24-Hour Turnaround
- 🛡️ 6-Month Warranty
- 👨‍🔧 Expert Engineers & Technicians
- 🌱 Eco-Friendly Parts
- 🔍 Free Diagnostics
- 🚚 Pickup & Delivery
- 🎓 Student Discounts
- 💼 Bulk Repair Discounts

## 📝 Customization

### Update Contact Information

Edit `data/locations.ts` to update:
- Business address
- Phone number
- Email
- Operating hours
- Map coordinates

### Update Services

Edit `data/services.ts` to:
- Add/remove services
- Update service descriptions
- Modify service items

### Update Benefits

Edit `data/benefits.ts` to customize unique selling points

### Brand Colors

Modify `app/globals.css` CSS variables to change brand colors

## 🔍 SEO Features

- Meta tags for all pages
- Open Graph tags for social sharing
- Structured data (Schema.org)
- Semantic HTML
- Optimized images
- Sitemap (to be generated)
- Fast loading times

## 📱 Mobile Optimization

- Responsive navigation with hamburger menu
- Touch-friendly buttons and forms
- Optimized images for mobile
- Fast mobile performance

## 🤝 Contributing

This is a custom business website. For changes or updates, contact the development team.

## 📄 License

© 2026 SasaFlex. All rights reserved.

## 🆘 Support

For technical issues or questions:
- Email: sasaflexrepairs@gmail.com
- Phone: +254758314508

---

Built with ❤️ using Next.js and Tailwind CSS

