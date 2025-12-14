import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Folder, Code, Server, Database, Terminal, Smartphone } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const icons = {
    python: Code,
    reactjs: Code, // Or a React specific icon if available, reusing Code for generic dev
    flutter: Smartphone,
    nodejs: Server,
    db: Database,
    bash: Terminal
};

const colors = {
    python: "from-blue-500/20 to-yellow-500/20 border-blue-500/30 shadow-blue-500/20",
    reactjs: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 shadow-cyan-500/20",
    flutter: "from-blue-400/20 to-cyan-400/20 border-blue-400/30 shadow-blue-400/20",
    nodejs: "from-green-500/20 to-emerald-500/20 border-green-500/30 shadow-green-500/20",
    db: "from-amber-500/20 to-orange-500/20 border-amber-500/30 shadow-amber-500/20",
    bash: "from-gray-500/20 to-slate-500/20 border-gray-500/30 shadow-gray-500/20"
};

const TiltCard = ({ id, index, onClick, children }) => {
    const ref = useRef(null);

    // Motion values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation
    const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

    // Transform to rotation
    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    // Gloss/Lighting movement
    const glossX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
    const glossY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        // Calculate mouse position relative to card center
        const xPct = (e.clientX - rect.left) / width - 0.5;
        const yPct = (e.clientY - rect.top) / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const colorClass = colors[id] || "from-white/10 to-white/5 border-white/10";

    return (
        <motion.div
            ref={ref}
            onClick={() => onClick(id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`
        relative aspect-square rounded-2xl border bg-gradient-to-br backdrop-blur-md 
        cursor-pointer group flex flex-col items-center justify-center gap-4
        ${colorClass} shadow-xl hover:shadow-2xl transition-all duration-300
      `}
        >
            {/* 3D Content Container */}
            <div
                style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
                className="flex flex-col items-center justify-center gap-4"
            >
                {children}
            </div>

            {/* Gloss Effect Overlay */}
            <motion.div
                style={{
                    background: `radial-gradient(circle at ${glossX} ${glossY}, rgba(255,255,255,0.3) 0%, transparent 60%)`,
                    opacity: useTransform(mouseX, [-0.5, 0.5], [0, 0.4]) // Subtle visibility on tilt
                }}
                className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-overlay"
            />
        </motion.div>
    );
};

const CategoryGrid = ({ onSelectCategory }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-6 h-full content-center max-w-5xl mx-auto perspective-1000">
            {Object.keys(portfolioData).map((key, index) => {
                const Icon = icons[key] || Folder;

                return (
                    <TiltCard key={key} id={key} index={index} onClick={onSelectCategory}>
                        <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors shadow-inner">
                            <Icon size={32} className="text-white/80 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-mono font-bold text-white/70 group-hover:text-white uppercase tracking-wider">
                            {key}
                        </h3>
                        <p className="text-xs text-white/30 font-mono">
                            {portfolioData[key].length} Projects
                        </p>
                    </TiltCard>
                );
            })}
        </div>
    );
};

export default CategoryGrid;
