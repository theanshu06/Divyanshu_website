# Gayatri Green Energy Website - Commands Reference

## 📦 Installation & Setup

```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name
```

## 🚀 Development

```bash
# Start development server (runs on http://localhost:5173/)
npm run dev

# Stop the server: Press Ctrl+C in terminal
```

## 🔨 Building

```bash
# Build for production (creates dist/ folder)
npm run build

# Preview production build locally
npm run preview
```

## 📋 Project Scripts (from package.json)

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run linter (if configured)
```

## 🗂️ File Locations

### Pages (Add/Edit Content Here)
- Home: `src/pages/Home.jsx`
- About: `src/pages/About.jsx`
- Products: `src/pages/Products.jsx`
- Pellets: `src/pages/Pellets.jsx`
- Briquettes: `src/pages/Briquettes.jsx`
- Gallery: `src/pages/Gallery.jsx`
- FAQs: `src/pages/FAQs.jsx`
- Contact: `src/pages/Contact.jsx`

### Components (Reusable Parts)
- Header: `src/components/Header.jsx`
- Footer: `src/components/Footer.jsx`

### Configuration
- Main App: `src/App.jsx`
- Vite Config: `vite.config.js`
- HTML Template: `index.html`

## 🎨 Styling

### Global Styles
- `src/index.css` - Global CSS

### Component Styles
- Inline styles in JSX using MUI's `sx` prop

### Theme Colors
Edit in `src/App.jsx`:
```jsx
const theme = createTheme({
  palette: {
    primary: { main: '#2d5016' },      // Green
    secondary: { main: '#d4af37' },    // Gold
  },
})
```

## 📦 Key Dependencies

```bash
# Already installed:
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
npm install react-router-dom
npm install react react-dom
```

## 🌐 Routing (in src/App.jsx)

Currently routes to:
- `/` → Home
- `/about` → About
- `/products` → Products
- `/pellets` → Pellets
- `/briquettes` → Briquettes
- `/gallery` → Gallery
- `/faqs` → FAQs
- `/contact` → Contact

Add new routes:
```jsx
<Route path="/new-page" element={<NewPage />} />
```

## 🚀 Deployment

### Netlify
```bash
npm run build
# Then drag and drop the dist/ folder to Netlify
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Traditional Hosting
```bash
npm run build
# Upload contents of dist/ folder to your web server
```

## 🐛 Troubleshooting

### Port 5173 is already in use
```bash
# Either close the other process, or use different port
npm run dev -- --port 3000
```

### Missing node_modules
```bash
npm install
```

### Module not found error
```bash
# Reinstall packages
rm -r node_modules package-lock.json
npm install
```

### Clear cache
```bash
# Delete .vite cache
rm -r .vite
npm run dev
```

## 📱 Testing Responsiveness

In browser DevTools:
- Press `F12` to open Developer Tools
- Press `Ctrl+Shift+M` (or `Cmd+Shift+M` on Mac) to toggle device toolbar
- Test on different screen sizes

## ✅ Checklist Before Deployment

- [ ] Update company information
- [ ] Add real images (replace emoji placeholders)
- [ ] Connect contact form to backend
- [ ] Test all pages and links
- [ ] Test on mobile devices
- [ ] Check SEO meta tags
- [ ] Run `npm run build` successfully
- [ ] Review dist/ folder contents

---

**Need help?** See README.md for more information!
