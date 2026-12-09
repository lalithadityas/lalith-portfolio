<div align="center">

<h1><strong>Lalith Aditya — Developer Portfolio</strong></h1>

<p>
  <strong>A Cinematic, High-Performance Developer Portfolio</strong><br/>
  Built with React 19 · Vite 8 · Tailwind CSS 4 · Framer Motion · Supabase
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.2.5-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-8.0.10-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.2.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Framer_Motion-12.38.0-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion"/>
  <img src="https://img.shields.io/badge/Supabase-2.106.2-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase"/>
  <a href="https://github.com/lalithadityas/lalith-portfolio/stargazers"><img src="https://img.shields.io/github/stars/lalithadityas/lalith-portfolio?style=for-the-badge&logo=github&color=yellow" alt="GitHub Stars"/></a>
</p>

<p>
  <a href="https://meetlalith.vercel.app" target="_blank"><strong>🌐 Live Demo</strong></a> ·
  <a href="https://github.com/lalithadityas/lalith-portfolio" target="_blank">📦 GitHub Repository</a>
</p>

<p>
  ⭐ <strong>If you find this project useful or inspiring, please consider starring the repository!</strong>
</p>

</div>

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Core Features](#-core-features)
3. [Featured Projects Showcase](#-featured-projects-showcase)
4. [Tech Stack](#-tech-stack)
5. [Architecture & Working Flow](#-architecture--working-flow)
6. [Project Structure](#-project-structure)
7. [Supabase Integration](#-supabase-integration)
8. [Local Setup Guide](#-local-setup-guide)
9. [Environment Variables Reference](#-environment-variables-reference)
10. [Available Scripts](#-available-scripts)
11. [Author & Credits](#-author--credits)
12. [License](#-license)

---

## 🎯 Project Overview

This repository contains the complete source code for my personal developer portfolio. Built with modern React architecture, it combines high-performance web engineering with cinematic storytelling. The aesthetic centers around an immersive "midnight" atmospheric scene world, fluid scroll physics, spatial glassmorphism, and real-time backend integrations.

### ✨ Highlights

- **Authentic Google Search Intro**: An interactive Google search simulation featuring realistic typing delays, search history, autocomplete suggestions, an AI Overview with bilingual toggles (English & Telugu), audio speech synthesis, and organic result cards that seamlessly launch the portfolio.
- **Cinematic Scene World**: The Hero and About sections share a continuous atmospheric environment powered by multi-layered, heavily blurred radial lighting and scroll-driven focal depth.
- **Data-Driven Architecture**: Cleanly separated modular domain files under `src/data/` serve as the single source of truth for personal identity, projects, skills, education, and resume assets.
- **Interactive Resume Suite**: In-browser edge-to-edge PDF preview with fullscreen controls, zoom toggling, and instant download, backed by a single canonical resume PDF source.
- **Dynamic Education Timeline**: Chronological academic milestones rendered along an illuminated central axis with an alternating left/right layout engine that automatically adapts to any number of records.
- **Horizontal Skills Slider**: A touch- and scroll-responsive horizontal deck across 7 core technical categories, featuring category-specific icon lighting and theme glow accents.
- **Physics-Driven Projects Deck**: Sticky card-stacking architecture with calibrated dwell buffers, responsive 16:9 aspect-video screenshot containers, and top-aligned previews so headers are never cropped.
- **Real-Time Dynamic Testimonials**: Direct Supabase database integration with live PostgreSQL change listeners, star-rating review submission, and unified initials avatar generation via UI-Avatars.

---

## 🚀 Core Features

### 1. Google Search Intro Sequence
Before entering the portfolio, visitors experience an authentic desktop Google search interaction. The sequence models every micro-interaction:
- Initial Google homepage with search bar focus and realistic developer search history.
- Dynamic keystroke simulation with human typing cadences.
- Authentic search suggestions with history chips and category icons.
- A fully realized search results page complete with an expandable **AI Overview** (with English/Telugu translation and text-to-speech preview), LinkedIn/GitHub discovered entity cards, and a primary organic result that transitions directly into the Hero view on click.

### 2. Atmospheric Scene World
Unlike traditional websites with jarring hard section borders, the `Hero` and `About` sections share one continuous background canvas. Massive indigo and midnight radial key lights bleed smoothly across viewports, complemented by a scroll-linked vignette and subtle SVG noise texture.

### 3. Centralized Data Layer
The entire application follows a strict data-driven model:
- `src/data/personal.js` owns all identity, contact links, brand names, and coding profile handles.
- `src/data/projects.js` owns the 6 production projects, tech stack tags, live URLs, and screenshot imports.
- `src/data/skills.js` groups technical competencies across 7 categories.
- `src/data/education.js` defines chronological academic milestones.
- `src/data/about.js` manages biographical copy and links directly to the active PDF resume asset.

### 4. Responsive 16:9 Project Cards
Project screenshots are rendered inside responsive `16 / 9` (`aspect-video`) containers with `object-fit: cover` and `object-position: top center`. This ensures navbar headers and top heroes in full-page screenshots are never clipped or stretched across mobile, tablet, and ultra-wide screens.

---

## 🏆 Featured Projects Showcase

The portfolio showcases six full-stack, microservices, and client applications:

| # | Project | Category | Key Technologies | Live Demo | Source Code |
|---|---|---|---|---|---|
| **01** | **CertifyMe** | Full Stack · Production | Java, React, Spring Boot, Hibernate, PostgreSQL, JWT, RBAC | [Live Link](https://certifymeonline.vercel.app/) | [GitHub](https://github.com/lalithadityas/certifyme-frontend) |
| **02** | **BookNGo** | Microservices Architecture | Java, Spring Boot, Microservices, Netflix Eureka, OpenFeign, API Gateway | [Live Link](https://bookngolive.vercel.app/) | [GitHub](https://github.com/lalithadityas/bookngo) |
| **03** | **SkillBridge** | SIH Hackathon Product | React, Java, Spring Boot, PostgreSQL, OpenAPI, Recommendation Algorithms | [Live Link](https://skillbridgeorg.vercel.app/) | [GitHub](https://github.com/lalithadityas/skillbridge) |
| **04** | **ManageYourProject** | Academic Management | Node.js, ReactJS, PostgreSQL, REST APIs | [Live Link](https://manageyourproject.vercel.app) | [GitHub](https://github.com/lalithadityas/FEDF-P35-PROJECT-MANAGEMENT-PORTAL) |
| **05** | **Lalith Aditya Portfolio** | Spatial UI · Portfolio | React 19, JavaScript, Framer Motion, Tailwind CSS 4, Vite 8 | [Live Link](https://meetlalith.vercel.app) | [GitHub](https://github.com/lalithadityas/lalith-portfolio) |
| **06** | **BookMyCare** | Healthcare SaaS | Spring Boot, ReactJS, PostgreSQL, Modular Monolith, REST APIs | [Live Link](https://bookmycare.vercel.app) | [GitHub](https://github.com/lalithadityas/bookmycare) |

---

## 🛠 Tech Stack

| Category | Technology | Version | Purpose |
|---|---|---|---|
| **Core Framework** | **React** | `^19.2.5` | Component-driven UI architecture and concurrent rendering |
| **Build Tool** | **Vite** | `^8.0.10` | High-speed development server and optimized rollup bundling |
| **Styling** | **Tailwind CSS** | `^4.2.4` | Modern CSS engine with `@tailwindcss/vite` integration |
| **Animation Engine** | **Framer Motion** | `^12.38.0` | Physics-based scroll triggers, layout morphing, and gesture animations |
| **Icons** | **React Icons & Lucide** | `^5.6.0` / `^1.14.0` | Feather, FontAwesome, and Lucide SVG icon libraries |
| **Backend & Database** | **Supabase** | `^2.106.2` | Real-time PostgreSQL database for testimonials and user submissions |
| **Avatar Generation** | **UI-Avatars API** | External | Dynamic deterministic initial avatars for testimonials |

---

## 🏛 Architecture & Working Flow

The application runs as a modular Single Page Application (SPA):

```mermaid
flowchart TD
    Boot([App Mount / main.jsx]) --> IntroGate{Intro Active?}
    IntroGate -- Yes --> GoogleIntro[Google Search Simulation\n• Query Auto-Typing\n• Dynamic Autocomplete\n• AI Overview / Results]
    GoogleIntro -- User Clicks Result / Finishes --> Unpin[Unlock Page Scroll\nSet introComplete = true]
    IntroGate -- No --> SceneWorld[Mount Scene World\n• Navbar & CustomCursor\n• Continuous Radial Lighting]
    Unpin --> SceneWorld
    SceneWorld --> HeroSection[Hero Section\n• Fog emergence\n• Identity & Social Magnetic Links]
    HeroSection --> AboutSection[About Section\n• Editorial Narrative\n• Interactive Resume Modal]
    AboutSection --> EducationSection[Education Timeline\n• Dynamic Alternating Layout Engine\n• Glowing Axis & Milestones]
    EducationSection --> SkillsSection[Skills Section\n• Horizontal Card Slider\n• Category UI Glow & Icons]
    SkillsSection --> ProjectsSection[Projects Section\n• Sticky N-Card Stacking Physics\n• 16:9 Screenshot Aspect Grid]
    ProjectsSection --> TestimonialsSection[Testimonials Section\n• Supabase Real-Time Subscriptions\n• Star Ratings & Review Modal]
    TestimonialsSection --> ContactSection[Contact & Footer\n• Direct Email Copy with Feedback\n• Verified Social Profiles]
```

### Application Flow Details:
1. **Interactive Intro Gate (`GoogleIntro`)**: At application boot, document scroll is locked (`overflow: hidden`). The user observes or interacts with an authentic Google Search simulation. Clicking the verified organic portfolio card triggers a smooth zoom-in transition and unlocks body scrolling.
2. **Global Atmosphere (`SceneWorld`)**: `<Hero />` and `<About />` sit inside a shared backdrop with key lights that bleed between sections without hard background cuts.
3. **Scroll-Driven Stacking & Sliders**: 
   - `Skills.jsx` translates vertical page scroll into horizontal card translation.
   - `Projects.jsx` utilizes Framer Motion `useScroll` with calibrated offsets to pin and stack cards with an exit dwell buffer.
4. **Real-Time Data Sync**: `Testimonials.jsx` initializes Supabase real-time listeners (`postgres_changes`) so newly submitted reviews instantly reflect in the dual-marquee track without requiring a page refresh.

---

## 📁 Project Structure

```text
lalith-portfolio/
├── .env                       # Supabase credentials (git-ignored)
├── .gitignore                 # Standard git ignore definitions
├── eslint.config.js           # ESLint configuration
├── index.html                 # Application HTML shell with viewport & fonts
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite 8 build configuration
├── public/                    # Static favicon and public assets
└── src/
    ├── App.jsx                # Main layout orchestrator (Intro, Scene, Sections)
    ├── main.jsx               # React 19 root mounting
    ├── index.css              # Global styling & Tailwind v4 theme configuration
    │
    ├── assets/                # Local media assets
    │   ├── images/
    │   │   ├── GoogleIntro/   # Lens and cursor graphics
    │   │   ├── Hero/          # High-resolution hero portrait
    │   │   └── Project/       # 16:9 screenshot assets across 6 project directories
    │   │       ├── BookMyCare/
    │   │       ├── BookNGo/
    │   │       ├── CertifyMe/
    │   │       ├── ManageYourProject/
    │   │       ├── Portfolio/
    │   │       └── SkillBridge/
    │   └── resume/            # Active single-source PDF resume
    │
    ├── components/
    │   ├── common/            # Reusable UI primitives
    │   │   ├── AnimatedText.jsx  # Letter-by-letter / word reveal animations
    │   │   ├── Card3D.jsx        # 3D tilt perspective card container
    │   │   ├── ContactButton.jsx # Primary call-to-action button
    │   │   ├── FadeIn.jsx        # Viewport intersection enter wrapper
    │   │   ├── IosEmoji.jsx      # Apple-style emoji renderer
    │   │   └── Magnetic.jsx      # Physics magnetic hover attraction
    │   │
    │   ├── layout/            # Layout components
    │   │   ├── CustomCursor.jsx  # Interactive cursor with pointer scaling
    │   │   └── Navbar.jsx        # Responsive navigation bar with scroll-spy
    │   │
    │   ├── sections/          # Core portfolio page sections
    │   │   ├── About.jsx         # Bio narrative & full-featured resume modal
    │   │   ├── Contact.jsx       # Direct contact CTA & social links
    │   │   ├── Education.jsx     # Dynamic alternating academic timeline
    │   │   ├── Footer.jsx        # Identity copyright and brand signature
    │   │   ├── Hero.jsx          # Cinematic hero with editorial typography
    │   │   ├── Projects.jsx      # 6-card sticky stacking layout
    │   │   ├── Skills.jsx        # Horizontal scroll-driven skill slider
    │   │   └── Testimonials.jsx  # Dual-track marquee with review submission modal
    │   │
    │   └── GoogleIntro/       # Authentic Google Search Intro experience
    │       ├── GoogleIntro.jsx       # Orchestrator handling stages & transitions
    │       ├── SearchHomePage.jsx    # Google home view with search input
    │       ├── SearchResults.jsx     # AI Overview & organic result cards
    │       ├── SearchSuggestions.jsx # Autocomplete drop-down drawer
    │       ├── AnimatedCursor.jsx    # Simulated OS cursor automation
    │       ├── animations.js         # Staggered motion variants
    │       └── constants.js          # Search constants and data bindings
    │
    ├── data/                  # Canonical portfolio domain data layer
    │   ├── about.js           # Bio narrative & resume asset reference
    │   ├── certifications.js  # Industry certification records
    │   ├── education.js       # Chronological academic milestones
    │   ├── experience.js      # Professional experience records
    │   ├── personal.js        # Personal identity, email, social & coding handles
    │   ├── projects.js        # 6 production projects with screenshots & links
    │   └── skills.js          # Categorized technical competencies
    │
    ├── lib/
    │   └── supabase.js        # Supabase client initialization
    │
    └── styles/
        └── editorial.css      # Custom typography and glassmorphism definitions
```

---

## 🗄️ Supabase Integration

The application connects to **Supabase** (PostgreSQL) for managing real-time testimonials.

### 1. Client Setup (`src/lib/supabase.js`)
```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### 2. Database Schema (`testimonials` Table)
```sql
create table testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  rating integer check (rating >= 1 and rating <= 5),
  message text not null,
  image text,
  approved boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### 3. Real-Time Subscription
Whenever a review is submitted via the modal in `Testimonials.jsx`, a dynamic avatar URL (`https://ui-avatars.com/api/?name=...&background=random&size=256`) is stored alongside the feedback. Supabase broadcast events instantly trigger a state update across all connected clients.

---

## ⚙️ Local Setup Guide

Follow these steps to run the portfolio locally on your machine:

### Prerequisites
- **Node.js** (v18.x or higher recommended)
- **npm** or **pnpm**

### Step 1: Clone the Repository
```bash
git clone https://github.com/lalithadityas/lalith-portfolio.git
cd lalith-portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the project root directory and add your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Step 4: Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## 🔑 Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | ✅ Yes | Your Supabase Project REST API URL |
| `VITE_SUPABASE_ANON_KEY` | ✅ Yes | Your Supabase Publishable (Anon) API Key |

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Launches the local Vite development server with Hot Module Replacement |
| `npm run build` | Compiles and optimizes assets into the production-ready `dist/` directory |
| `npm run preview` | Serves the local production build to verify bundles before deployment |
| `npm run lint` | Runs ESLint to check for code quality and syntax standards |

---

## 👨‍💻 Author & Credits

<div align="center">

| | |
|:---:|:---|
| <img src="https://avatars.githubusercontent.com/lalithadityas" width="85" style="border-radius:50%"/> | **Lalith Aditya Singuparapu** *(LalithDev)*<br/>Full-Stack Developer · Systems Engineer · Designer<br/>📍 Andhra Pradesh, India |

</div>

<br/>

| Platform | Link |
|---|---|
| 🌐 **Live Portfolio** | [meetlalith.vercel.app](https://meetlalith.vercel.app) |
| 💼 **LinkedIn** | [linkedin.com/in/lalith-aditya-singuparapu](https://www.linkedin.com/in/lalith-aditya-singuparapu) |
| 🐙 **GitHub** | [github.com/lalithadityas](https://github.com/lalithadityas) |
| 📧 **Email** | [lalithadityasinguparapu@gmail.com](mailto:lalithadityasinguparapu@gmail.com) |
| 💻 **LeetCode** | [leetcode.com/lalithadityas](https://leetcode.com/lalithadityas) |
| ⚡ **HackerRank** | [hackerrank.com/lalithadityas](https://hackerrank.com/lalithadityas) |
| 🎯 **CodeChef** | [codechef.com/users/lalithadityas](https://codechef.com/users/lalithadityas) |

---

## 📄 License

This project is licensed under the **MIT License**.

```text
MIT License

Copyright (c) 2026 Lalith Aditya Singuparapu (LalithDev)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">
  <p>Crafted with precision &amp; care by <a href="https://meetlalith.vercel.app" target="_blank"><strong>Lalith Aditya</strong></a></p>
  <p>
    <a href="https://github.com/lalithadityas/lalith-portfolio" target="_blank">📦 GitHub Repo</a> ·
    <a href="https://www.linkedin.com/in/lalith-aditya-singuparapu" target="_blank">💼 LinkedIn</a> ·
    <a href="https://meetlalith.vercel.app" target="_blank">🌐 Live Portfolio</a>
  </p>
</div>
