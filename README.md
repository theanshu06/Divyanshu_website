# Shree Kuber Gayatri Green Energy - Website

A modern, responsive React + Vite + Material-UI website for Shree Kuber Gayatri Green Energy Pvt. Ltd., a biomass pellets and briquettes producer.

## 🚀 Features

- **Modern UI**: Built with Material-UI for a professional look
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Multi-Page Application**: Complete navigation with 8 main pages
- **Fast Performance**: Vite for lightning-fast development and optimized builds
- **React Router**: Client-side routing for smooth page transitions
- **Professional Styling**: Green and gold color scheme matching the brand

## 📁 Project Structure

```
gayatri-green-energy/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Navigation header with logo and menu
│   │   └── Footer.jsx      # Footer with links and contact info
│   ├── pages/
│   │   ├── Home.jsx        # Homepage with hero section and features
│   │   ├── About.jsx       # About company and values
│   │   ├── Products.jsx    # Product overview page
│   │   ├── Pellets.jsx     # Biomass pellets specifications
│   │   ├── Briquettes.jsx  # Biomass briquettes specifications
│   │   ├── Gallery.jsx     # Photo gallery
│   │   ├── FAQs.jsx        # Frequently asked questions
│   │   └── Contact.jsx     # Contact form and information
│   ├── App.jsx             # Main app component with routing
│   ├── App.css             # App styles
│   ├── index.css           # Global styles
│   └── main.jsx            # React entry point
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── index.html              # HTML template
└── README.md               # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Install Dependencies

```bash
cd gayatri-green-energy
npm install
```

### Run Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## 📦 Dependencies

- **react**: UI library
- **react-router-dom**: Client-side routing
- **@mui/material**: Material Design components
- **@emotion/react** & **@emotion/styled**: CSS-in-JS styling
- **@mui/icons-material**: Material Design icons

## 🎨 Design

The website follows the original design at [https://gayatrigreenenegy.netlify.app/](https://gayatrigreenenegy.netlify.app/) with:

- **Primary Color**: #2d5016 (Green)
- **Secondary Color**: #d4af37 (Gold)
- **Typography**: Inter font family
- **Responsive Breakpoints**: xs (mobile), sm (tablet), md (desktop)

## 📄 Pages

1. **Home** (`/`) - Landing page with hero section, features, and CTA
2. **About** (`/about`) - Company story and core values
3. **Products** (`/products`) - Overview of pellets and briquettes
4. **Pellets** (`/pellets`) - Detailed specifications for biomass pellets
5. **Briquettes** (`/briquettes`) - Detailed specifications for biomass briquettes
6. **Gallery** (`/gallery`) - Photo gallery of operations
7. **FAQs** (`/faqs`) - Frequently asked questions
8. **Contact** (`/contact`) - Contact form and company details

## 🔧 Customization

### Update Company Information

Update the following files with your company details:
- Logo and company name in [Header.jsx](src/components/Header.jsx)
- Contact details in [Footer.jsx](src/components/Footer.jsx) and [Contact.jsx](src/pages/Contact.jsx)
- Phone number in [Header.jsx](src/components/Header.jsx) and [Contact.jsx](src/pages/Contact.jsx)

### Change Colors

Edit the theme in [App.jsx](src/App.jsx):

```jsx
const theme = createTheme({
  palette: {
    primary: {
      main: '#2d5016', // Change this
    },
    secondary: {
      main: '#d4af37', // Change this
    },
  },
})
```

### Add Content

Edit the page files in the `src/pages/` directory to update content.

## 📱 Responsive Design

All pages are fully responsive:
- **Mobile** (xs): Full-width, stacked layout
- **Tablet** (sm, md): 2-column layouts where appropriate
- **Desktop** (lg, xl): Full multi-column layouts with more spacing

## 🚀 Deployment

You can deploy this website to:

- **Netlify**: Connect your GitHub repository and deploy automatically
- **Vercel**: Similar to Netlify, with zero-config deployment
- **Traditional Hosting**: Run `npm run build` and upload the `dist/` folder

### Environment Setup

No environment variables are required for the basic website. The dev server runs on port 5173.

## 📝 Notes

- The website uses emoji icons as placeholders in galleries and feature cards
- Contact form data is not currently connected to a backend (you can add your own API integration)
- The website is fully functional and ready for customization

## 📞 Support

For any issues or questions about the React setup, refer to:
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)

---

Built with ❤️ using React + Vite + Material-UI
