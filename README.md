# CodeYug - Full-Stack Development Company Website

A modern, professional, and fully responsive website for CodeYug, built with React, Vite, Framer Motion, and cutting-edge web technologies.

## 🚀 Features

### **Modern Design**
- Dark gradient theme with glassmorphism effects
- Smooth animations throughout the site powered by Framer Motion
- Fully responsive design (mobile, tablet, desktop)
- Soft shadows, rounded corners, and gradient effects

### **Website Sections**

1. **Navbar**
   - Sticky navigation with smooth scroll to sections
   - Mobile hamburger menu for responsive design
   - Smooth background transition on scroll
   - Logo with gradient design

2. **Hero Section**
   - Animated gradient background with floating blobs
   - Compelling headline: "Building the Future with Full-Stack Solutions"
   - Call-to-action buttons with pulse animations
   - Floating icon with continuous animation

3. **Services Section**
   - 6 service cards with hover animations:
     - Frontend Development
     - Backend Development
     - Full-Stack Web Apps
     - API Development
     - Database Design
     - Deployment & Maintenance
   - Cards fade and slide in on scroll

4. **Projects Section**
   - 6 project portfolio cards
   - Image zoom on hover
   - Technology tags for each project
   - Shadow and lift animations

5. **About Section**
   - Company mission and introduction
   - Company statistics (50+ projects, 20+ team members)
   - Founder profile: Shlok Lokhande
   - Social media links with animations

6. **Contact Section**
   - Contact form with validation
   - Animated input focus effects
   - Direct contact information:
     - Email: shloklokhande07@gmail.com
     - WhatsApp: +91 9987527499
     - Portfolio: codeyug.vercel.app
   - Success message on form submission

7. **Footer**
   - Company branding
   - Quick links to services and pages
   - Social media links
   - Copyright information

## 🛠️ Tech Stack

- **Frontend:** React 19.2
- **Build Tool:** Vite 7.3
- **Animations:** Framer Motion
- **Scroll Animations:** React Intersection Observer
- **Styling:** CSS3 with custom properties
- **Language:** JavaScript (ES6+)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Clone & Install

```bash
# Navigate to the project directory
cd codeyug

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5175`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Build for Production:**
```bash
npm run build
```

The optimized build will be in the `dist` folder.

## 📁 Project Structure

```
codeyug/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx & Navbar.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── Services.jsx & Services.css
│   │   ├── Projects.jsx & Projects.css
│   │   ├── About.jsx & About.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx & App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
└── index.html
```

## 🎨 Customization

### Colors & Theme
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
  --bg-dark: #0f172a;
  /* ... more variables */
}
```

### Content
Update content in individual component files:
- `src/components/Hero.jsx` - Hero text
- `src/components/Services.jsx` - Services cards
- `src/components/Projects.jsx` - Project portfolio
- `src/components/About.jsx` - Company info
- `src/components/Contact.jsx` - Contact details

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px

## ✨ Animation Features

- Page load fade-in animations
- Scroll-triggered section animations
- Hover effects on buttons and cards
- Smooth transitions throughout
- Floating elements with continuous animations
- Form input focus animations with glow effects

## 👨‍💼 Contact Information

- **Name:** Shlok Lokhande
- **Email:** shloklokhande07@gmail.com
- **WhatsApp:** +91 9987527499
- **GitHub:** [github.com/shloklokhande](https://github.com/shloklokhande)
- **LinkedIn:** [linkedin.com/in/shloklokhande](https://linkedin.com/in/shloklokhande)

## 🔗 Related Projects

- **Student Dropout Prediction:** [matrix-gules-three.vercel.app](https://matrix-gules-three.vercel.app/)
- **Fuel Ordering App:** [fuels-zeta.vercel.app](https://fuels-zeta.vercel.app/)

## 📄 License

© 2026 CodeYug. All rights reserved.

## 🤝 Contributing

We welcome contributions! Feel free to submit pull requests or open issues.

---

**Built with ❤️ by CodeYug**
