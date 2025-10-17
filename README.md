# 🚀 GP Bridge Flow

A modern, responsive React website for a software development and consulting company, built with a focus on professional design and sleek visuals similar to DataArt.com.

## 🎯 Project Overview

GP Bridge Flow is a complete, production-ready website showcasing modern web development practices with a focus on design excellence and user experience. The website serves as a professional showcase for software development and consulting services.

## 🛠️ Technology Stack

- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite (configured for port 3000)
- **Styling:** Tailwind CSS v3.4.0 with custom design system
- **Animations:** Framer Motion for smooth transitions
- **Icons:** Lucide React
- **Scroll Effects:** React Intersection Observer
- **Dark Mode:** React Context API with smooth transitions

## 🎨 Design Features

- **Responsive Design:** Mobile-first approach with breakpoints
- **Dark Mode:** Toggle with animated transitions and persistent state
- **Color Scheme:** Blue-to-red gradient theme with secondary grays
- **Typography:** Inter font family for modern, clean appearance
- **Animations:** Smooth scroll animations and hover effects
- **Custom Favicon:** SVG with `<>` brackets matching navbar logo

## 📱 Website Sections

1. **Header:** Fixed navigation with logo, menu, dark mode toggle, and CTA button
2. **Hero:** Main landing section with company tagline, stats, and visual elements
3. **Services:** 6 service cards (Web Dev, Mobile, Cloud, Database, Security, DevOps)
4. **About:** Company information with values, achievements, and team highlights
5. **Contact:** Contact form and business information
6. **Footer:** Links, social media, and company details

## 🎯 Key Features

- **Smooth Scrolling:** Navigation links scroll smoothly to sections
- **Continuous Color Flow:** Seamless background transitions between sections
- **Professional Content:** Generalized, non-specific content for consulting company
- **SEO Optimized:** Meta tags, structured data, and semantic HTML
- **Accessibility:** Proper ARIA labels and keyboard navigation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gpbridgeflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx (Navigation + Dark mode toggle)
│   ├── Hero.tsx (Landing section)
│   ├── Services.tsx (Service cards)
│   ├── About.tsx (Company info)
│   ├── Contact.tsx (Contact form)
│   ├── Footer.tsx (Site footer)
│   └── ThemeToggle.tsx (Dark mode button)
├── contexts/
│   └── ThemeContext.tsx (Dark mode state management)
├── App.tsx (Main app component)
├── main.tsx (Entry point)
└── style.css (Global styles + Tailwind)
```

## 🎨 Design Philosophy

- **Professional:** Clean, modern aesthetic suitable for B2B clients
- **Trustworthy:** Consistent branding and professional imagery
- **User-Friendly:** Intuitive navigation and clear call-to-actions
- **Performance:** Optimized for fast loading and smooth interactions

## 🌙 Dark Mode

The website features a fully implemented dark mode with:
- Smooth transitions between light and dark themes
- Persistent state using localStorage
- System preference detection
- Animated toggle button with sun/moon icons

## 📱 Responsive Design

The website is fully responsive with:
- Mobile-first approach
- Breakpoints for mobile, tablet, and desktop
- Touch-friendly navigation
- Optimized layouts for all screen sizes

## 🎯 Current Status

- ✅ Fully functional website with all sections
- ✅ Dark mode implementation complete
- ✅ Responsive design across all devices
- ✅ Custom favicon matching brand identity
- ✅ Smooth animations and transitions
- ⚠️ Development server running on localhost:3000
- ⚠️ Minor CSS error with `@apply group` utility (non-blocking)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Contact

For questions or support, please contact:
- Email: hello@gpbridgeflow.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using React, Vite, and Tailwind CSS