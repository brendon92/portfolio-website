import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Github, Linkedin, Mail, Terminal, Cpu } from "lucide-react"

export function VirtualCard({ isExpanded, onClick }) {
    const ref = useRef(null)

    // Mouse position values
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    // Smooth spring animation for tilt
    const mouseX = useSpring(x, { stiffness: 500, damping: 50 })
    const mouseY = useSpring(y, { stiffness: 500, damping: 50 })

    // Transform mouse position to rotation degrees
    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"])

    function handleMouseMove(event) {
        if (isExpanded) return // Disable tilt when expanded

        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseXPos = event.clientX - rect.left
        const mouseYPos = event.clientY - rect.top

        const xPct = mouseXPos / width - 0.5
        const yPct = mouseYPos / height - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    function handleMouseLeave() {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            layout
            layoutId="card-container"
            onClick={!isExpanded ? onClick : undefined}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: isExpanded ? 0 : rotateX,
                rotateY: isExpanded ? 0 : rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`
        relative z-10 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl
        transition-colors duration-500 hover:border-white/20
        ${isExpanded ? "w-full h-full cursor-default" : "w-[340px] h-[500px]"}
      `}
        >
            {/* Dynamic Lighting Effect */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.06), transparent 40%)`
                }}
            />

            <div className="relative flex h-full flex-col justify-between p-8">
                {/* Header / Avatar */}
                <div className="flex items-start justify-between">
                    <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-white/10 bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5">
                        {/* Placeholder for Avatar */}
                        <div className="h-full w-full rounded-full bg-black/80 flex items-center justify-center">
                            <Terminal size={24} className="text-white" />
                        </div>
                    </div>
                    <motion.div layoutId="status-badge" className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400 backdrop-blur-sm">
                        Available for work
                    </motion.div>
                </div>

                {/* Main Info */}
                <div className="space-y-4">
                    <motion.h1 layoutId="name" className="text-3xl font-bold text-white tracking-tight">
                        Brendon
                    </motion.h1>
                    <motion.p layoutId="title" className="text-lg font-medium text-white/80">
                        Software Engineer
                        <span className="block text-sm text-white/50 font-normal mt-1">
                            Building AI-Driven Products
                        </span>
                    </motion.p>

                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-cyan-300">AI Agents</span>
                        <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-purple-300">Clean Arch</span>
                        <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-pink-300">React/Native</span>
                    </div>
                </div>

                {/* Footer info (only visible when collapsed or always?) */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <a href="https://github.com/brendon92" target="_blank" rel="noreferrer" className="text-white/60 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://linkedin.com/in/brendon92" target="_blank" rel="noreferrer" className="text-white/60 hover:text-white transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:contact@brendon.dev" className="text-white/60 hover:text-white transition-colors ml-auto">
                        <Mail size={20} />
                    </a>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />
            </div>
        </motion.div>
    )
}
