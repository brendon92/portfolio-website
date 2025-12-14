# 🔮 AI-Native Virtual Portfolio

> A high-performance, interactive virtual identity card that expands into a full-featured portfolio dashboard. Built with React, Framer Motion, and Tailwind CSS.

![Project Preview](../docs/preview.png)

## ✨ Features

- **3D Virtual Card**: Physics-based tilt effect using Framer Motion.
- **Bento Grid Layout**: Seamless transition from card to an expanded dashboard.
- **Dynamic Content**:
  - **Typewriter Bio**: Kinetic text animation for personal introduction.
  - **Tech Ticker**: Infinite scrolling marquee of core technologies.
  - **Live Status**: Real-time location and time widget.
- **Interactive Showcases**: Project cards with hover effects and glow animations.
- **Glassmorphism UI**: Premium dark mode aesthetic with noise textures and blur effects.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: `clsx`, `tailwind-merge`

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository (if you haven't already)
git clone https://github.com/brendon92/portfolio.git

# Navigate to the project directory
cd portfolio/reactjs/virtual-portfolio

# Install dependencies
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

### Build

Build for production:

```bash
npm run build
```

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── VirtualCard.jsx
│   ├── Typewriter.jsx
│   ├── TechTicker.jsx
│   └── StatusWidget.jsx
├── lib/             # Utility functions (cn, etc.)
├── App.jsx          # Main application layout & logic
└── index.css        # Global styles & Tailwind directives
```

## 📄 License

MIT © [Brendon](https://github.com/brendon92)
