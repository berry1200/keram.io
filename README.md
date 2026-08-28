# keram.io — Rooted in Kerala. Built for the World.

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

A high-performance digital presence and product showcase for **keram.io** — a technology studio creating sovereign, human-scale, decentralized digital systems inspired by Kerala’s maritime heritage, egalitarian ethos, and modern cybernetic infrastructure.

---

## 🌐 Live Application Links

- 🚀 **Live Production / Shared URL**: [https://ais-pre-o352lzj3kz6mijwyhc3zem-850337190747.europe-west2.run.app](https://ais-pre-o352lzj3kz6mijwyhc3zem-850337190747.europe-west2.run.app)
- 🛠️ **Live Dev Preview URL**: [https://ais-dev-o352lzj3kz6mijwyhc3zem-850337190747.europe-west2.run.app](https://ais-dev-o352lzj3kz6mijwyhc3zem-850337190747.europe-west2.run.app)

---

## 🚀 Step-by-Step Vercel Deployment Guide

This project is completely production-ready and optimized for zero-config deployment on **Vercel**.

### Method 1: Deploy via Vercel Web Dashboard (Recommended)

1. **Push your code to GitHub / GitLab / Bitbucket**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of keram.io"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Navigate to [https://vercel.com/new](https://vercel.com/new).
   - Sign in with your GitHub account.
   - Click **Import** next to your `keram.io` repository.

3. **Configure Project Settings**:
   Vercel will auto-detect Vite. The recommended configuration is:

   | Setting | Value |
   | :--- | :--- |
   | **Framework Preset** | `Vite` |
   | **Root Directory** | `./` (default) |
   | **Build Command** | `npm run build` |
   | **Output Directory** | `dist` |
   | **Install Command** | `npm install` |

4. **Click "Deploy"**:
   - Vercel will build the bundle, generate the optimized static assets in `dist/`, and provision your custom `.vercel.app` domain with SSL.

---

### Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI globally**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy to preview**:
   ```bash
   vercel
   ```

3. **Deploy to production**:
   ```bash
   vercel --prod
   ```

> **SPA Routing Guarantee**: The repository includes `vercel.json` with client-side rewrite rules (`/(.*)` -> `/index.html`) so all routes and modals will resolve without 404 errors.

---

## ✨ Features & Architecture

### 1. Bold Typography & High-Contrast Visual System
- **Display Typeface**: *Syne* for massive, authoritative headlines and manifesto quotes.
- **Telemetry & Technical Monospace**: *JetBrains Mono* for coordinates, node statuses, and frequencies.
- **Body Font**: *Plus Jakarta Sans* for readable, balanced copy.
- **Aesthetic**: Matte `#0A0A0A` obsidian background paired with energized `#CBFB45` Cyber Lime accents and subtle `#27272A` borders.

### 2. Interactive Product Ecosystem & Sandboxes
- **Fishers Radio**:
  - Live marine transceiver simulator.
  - Switchable radio channels (Emergency 2182 kHz, Coastal Mesh 156.8 MHz, Weather Telemetry 8414.5 kHz).
  - Testable SOS Distress Beacon with emergency audio broadcast tone.
- **Habit Pulse**:
  - Interactive daily streak manager and task checklist.
- **Gyanam LMS**:
  - Real-time bilingual pedagogical switcher (Malayalam മലയാളം / English).
- **Kalyan Sovereign AI**:
  - Interactive on-device localized inference prompt simulator.
- **WhiteLabel Enterprise Suite**:
  - Dynamic live theme switcher (Cyber Lime, Malabar Gold, Monochrome).

### 3. Cultural Vector Pixel Art & Motifs
- **Biocybernetic Leaf & Circuit Roots**: Kerala coconut palm & banana leaf geometry fused with cybernetic circuit traces.
- **Kathakali Mask Pixel Art**: Traditional storytelling discipline and expression.
- **Vallam Kali Snake Boat Art**: 36-rower synchronized chundan vallam representing collective human endeavor.

### 4. Low-Latency Web Audio API Synthesizer
- Built-in sound engine generating procedural sine, triangle, and sawtooth tones for clicks, modal opens, frequency changes, and SOS alarms.
- Includes a global mute / unmute toggle in the top navigation bar.

---

## 🛠️ Local Development & Commands

### Prerequisites
- Node.js `18.x` or higher
- npm or bun

### Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the local development server (runs on http://localhost:3000)
npm run dev

# 3. Lint and type-check
npm run lint

# 4. Create production build
npm run build
```

---

## 📂 Project Directory Structure

```
├── .env.example               # Environment variables specification
├── index.html                 # Main HTML entry point & web font link declarations
├── metadata.json              # Platform capabilities & metadata configuration
├── package.json               # Dependencies, scripts, and engine specifications
├── vercel.json                # Vercel SPA rewrite routing rules
├── MEMORY.md                  # System architecture, design tokens, and domain memory
├── README.md                  # Project overview, live links, and Vercel guide
├── src/
│   ├── main.tsx               # React application root DOM mount
│   ├── App.tsx                # Master container, state manager, & active modals
│   ├── index.css              # Global styles, fonts, and Tailwind CSS imports
│   ├── types.ts               # Shared TypeScript models & interfaces
│   ├── utils/
│   │   ├── sound.ts           # Web Audio API sound synthesis engine
│   │   └── productData.ts     # Product registry, metrics, & value definitions
│   └── components/
│       ├── Navigation.tsx     # Fixed top bar with audio toggle & navigation pills
│       ├── HeroSection.tsx    # Impactful hero with live telemetry & CTA buttons
│       ├── ProductsSection.tsx# Grid/detailed matrix product viewer with category filters
│       ├── PhilosophySection.tsx # Manifesto & animated biocybernetic leaf circuit
│       ├── FishersRadioShowcase.tsx # Deep-dive maritime showcase & live SOS transceiver
│       ├── ValuesSection.tsx  # Core ethical pillars & Kathakali cultural artwork
│       ├── ProductDetailModal.tsx # Interactive sandbox modal for product exploration
│       ├── LetsBuildModal.tsx # Enterprise partnership & co-creation intake form
│       ├── Footer.tsx         # Vallam Kali snake boat motif & legal directory
│       └── PixelIcons.tsx     # Custom vector pixel icons & graphics
└── tsconfig.json              # TypeScript compilation rules
```

---

## 📄 License & Attribution

© 2024 keram.io. All rights reserved.  
**Rooted in Kerala. Built for the World.**
