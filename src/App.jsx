import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Sidebar from "./components/Sidebar"

import TechCarousel from "./components/TechCarousel"
import ProjectGrid from "./components/ProjectGrid"

function App() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div className="flex h-screen bg-black text-white selection:bg-cyan-500/30 font-sans overflow-hidden">

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div
              key="categories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-full w-full"
            >
              <TechCarousel
                onSelectCategory={setActiveCategory}
                visibleCount={5}
                xOffset="20vw"
                rotationIntensity={15}
              />
            </motion.div>
          ) : (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="h-full w-full"
            >
              <ProjectGrid
                category={activeCategory}
                onBack={() => setActiveCategory(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
