# ✨ Modern Developer Portfolio — Abhishek Dhiman

<div align="center">

[![Vite Version](https://img.shields.io/badge/Vite-8.0.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Version](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.2.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.4.2-F107A3?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

![Visitor Counter](https://komarev.com/ghpvc/?username=abhishekdhimanportfolio&color=blue&style=flat-square&label=VISITORS)

A premium, highly interactive, and visually stunning developer portfolio built for **Abhishek Dhiman** (MERN Stack Developer, Frontend Specialist, and UI/UX Enthusiast). Features physics-based micro-interactions, responsive modern design, automated dark mode support, and seamless contact integration.

[Live Demo](https://abhishek-dhiman-portfolio.vercel.app) • [Report Bug](https://github.com/inurdream-abhi143/portfolio/issues) • [Request Feature](https://github.com/inurdream-abhi143/portfolio/issues)

</div>

---

## 📖 Table of Contents
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development Server](#development-server)
  - [Production Build](#production-build)
- [🎨 Design Aesthetics](#-design-aesthetics)
- [👤 Author](#-author)

---

## ✨ Key Features

This portfolio is built following modern web design principles and state-of-the-art interaction guidelines:

### 🌟 3D Card Tilt Effect
Using **Framer Motion**, the profile photo frame on the landing section tilts dynamically in response to mouse cursor movement, creating a satisfying 3D depth effect.

### 🧲 Magnetic CTA Buttons
Core call-to-action buttons (like "Download Resume" and "Contact Me") utilize a magnetic effect that pulls the button slightly towards the user's cursor when hovered, improving micro-interactions.

### 🔦 Ambient Mouse Glow (MouseGlow)
An interactive ambient radial light follows the cursor coordinates smoothly across the viewport, reacting to both light and dark backgrounds.

### 🌗 Light / Dark Mode Toggle
A full, context-supported theme system with smooth background-color and text-color transitions. The app saves the user's theme preference via browser storage.

### 📧 Automated Contact Form (Web3Forms)
A contact form connected directly to Web3Forms API with live user feedback for loading, success, and error states. Securely passes keys via React environment variables.

### 🎭 Staggered & Scroll-Triggered Animations
All sections slide and fade into view dynamically as the user scrolls, creating a polished storytelling flow.

---

## 🛠️ Tech Stack

| Technology / Library | Purpose |
| :--- | :--- |
| **React 19** | Core frontend component library |
| **Vite 8** | High-performance bundler and dev server |
| **Tailwind CSS v4** | Styled using the modern utility-first CSS engine and native `@tailwindcss/vite` plugin |
| **Framer Motion 12** | Smooth spring-physics animations, magnetic effects, and transitions |
| **React Icons (Fa)** | Clean, customizable modern icon pack |
| **Web3Forms API** | Backendless form submissions directly to email |

---

## 📁 Folder Structure

```text
portfolio/
├── public/                  # Static assets (images, PDFs)
│   ├── images/              # Hero profile slideshow and project screenshots
│   └── pdf/                 # Resume/CV file
├── src/
│   ├── assets/              # Icons and general media assets
│   ├── components/          # Reusable React components
│   │   ├── animations/      # MouseGlow, MagneticButton, etc.
│   │   ├── AboutSection.jsx # Biography, stats, and focus cards
│   │   ├── ContactSection.jsx # Interactive contact form with status alerts
│   │   ├── Footer.jsx       # Branding, social handles, and visitor badge
│   │   ├── HeroSection.jsx  # 3D Tilt profile, rotating tags, and resume action
│   │   ├── Navbar.jsx       # Floating sticky navbar with mobile sidebar
│   │   ├── ProjectSection.jsx # Showcase cards for featured developer projects
│   │   ├── SkillsSection.jsx # Tech categorization with focus tags
│   │   └── ThemeToggle.jsx  # Dark/Light selector
│   ├── context/             # ThemeContext provider for dark mode management
│   ├── data/                # Static data and mock constants (constants.js)
│   ├── App.css              # Custom base app styles
│   ├── App.jsx              # Main component wrapper and background blobs
│   ├── index.css            # Tailwind import, Outfit typography, custom scrollbar
│   └── main.jsx             # DOM mounting entrypoint
├── .env                     # Local environment variables
├── vite.config.js           # Vite server and compiler configurations
├── package.json             # Core dependencies and build scripts
└── README.md                # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to get a local copy of the project up and running:

### Prerequisites
Make sure you have Node.js installed on your machine (version 18.0.0 or higher is recommended).
```bash
node -v
```

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/inurdream-abhi143/portfolio.git
   ```
2. Navigate to the project folder:
   ```bash
   cd portfolio
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Environment Variables
Create a file named `.env` in the root directory of your project and add your Web3Forms access key:
```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```
> [!NOTE]
> You can obtain a free access key from [Web3Forms](https://web3forms.com/).

### Development Server
Run the local dev server:
```bash
npm run dev
```
The application will be running locally at `http://localhost:5173`.

### Production Build
To build the application for deployment:
```bash
npm run build
```
This command compiles and optimizes the code into a `dist/` directory, ready to be served by any static hosting provider (e.g., Vercel, Netlify, Render, or GitHub Pages).

---

## 🎨 Design Aesthetics
- **Typography:** Sleek geometric design using the **Outfit** Google Font (`font-family: 'Outfit', sans-serif`).
- **Color Palette:** Smooth background gradients that shift in slate-50/slate-950 configurations with blue, purple, and emerald color accents.
- **Scrollbar:** Custom styling with rounded borders and responsive hover states tailored for both dark and light modes.
- **Backdrop Filters:** Uses glassmorphism with high-blur overlays (`backdrop-blur-xl`) on components like the Navbar, floating cards, and footer.

---

## 👤 Author

**Abhishek Dhiman**
- **Title:** MERN Stack Developer / Frontend Specialist
- **Location:** Mohali, India
- **Email:** [abhishekdhiman2001@gmail.com](mailto:abhishekdhiman2001@gmail.com)
- **LinkedIn:** [Abhishek Dhiman](https://linkedin.com)
- **GitHub:** [@inurdream-abhi143](https://github.com)
