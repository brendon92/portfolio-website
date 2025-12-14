import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Folder, Code, Server, Database, Terminal, Smartphone } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const icons = {
    python: Code,
    reactjs: Code,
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

const Card = ({
    id,
    index,
    activeIndex,
    total,
    onClick,
    children,
    // Props passed down
    visibleCount,
    xOffset,
    scaleFactor,
    cardWidth,
    cardHeight,
    rotationIntensity
}) => {
    // Calculate relative position in the circle
    let offset = (index - activeIndex) % total;
    if (offset < 0) offset += total;
    if (offset > total / 2) offset -= total;

    // Determine visibility based on visibleCount
    // e.g. if visibleCount is 3, visible offsets are -1, 0, 1.
    const isVisible = Math.abs(offset) <= Math.floor(visibleCount / 2);
    const isActive = offset === 0;

    // 3D Transforms logic
    // x calculation: if xOffset is a number (like 200), treat as px? Or just string interpolation?
    // User requested flexibility. Let's assume input string like "20vw" or use calc if mixed.
    // If it's a number, we multiply. If it's a string with units, we use calc().
    // Simplest is to assume standard CSS calc capability: `calc(${offset} * ${xOffset})`
    const x = `calc(${offset} * ${xOffset})`;

    const scale = Math.pow(scaleFactor, Math.abs(offset));
    const z = isActive ? 0 : -100 * Math.abs(offset); // Push back side cards
    const opacity = isActive ? 1 : Math.max(0, 1 - (Math.abs(offset) * 0.2));
    const zIndex = 10 - Math.abs(offset);

    // Rotate Y based on offset direction
    const baseRotateY = offset === 0 ? 0 : offset > 0 ? -25 : 25;

    // Glossy tilt effect for active card
    const motionX = useMotionValue(0);
    const motionY = useMotionValue(0);
    const springX = useSpring(motionX, { stiffness: 300, damping: 30 });
    const springY = useSpring(motionY, { stiffness: 300, damping: 30 });

    // Use rotationIntensity for the tilt range
    const tiltX = useTransform(springY, [-0.5, 0.5], [`${rotationIntensity}deg`, `-${rotationIntensity}deg`]);
    const tiltY = useTransform(springX, [-0.5, 0.5], [`-${rotationIntensity}deg`, `${rotationIntensity}deg`]);

    const glossX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
    const glossY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);

    const handleMouseMove = (e) => {
        if (!isActive) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const xPct = (e.clientX - rect.left) / width - 0.5;
        const yPct = (e.clientY - rect.top) / height - 0.5;
        motionX.set(xPct);
        motionY.set(yPct);
    };

    const handleMouseLeave = () => {
        motionX.set(0);
        motionY.set(0);
    };

    const colorClass = colors[id] || "from-white/10 to-white/5 border-white/10";

    if (!isVisible) return null;

    return (
        <motion.div
            layout
            onClick={() => onClick(offset)}
            initial={false}
            animate={{
                x,
                z,
                rotateY: baseRotateY, // Base rotation from carousel position
                scale,
                opacity,
                zIndex
            }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 25
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: 1000,
                rotateX: isActive ? tiltX : 0,
                rotateY: isActive ? tiltY : baseRotateY, // Apply tilt ON TOP of base rotation if needed, or replace?
                // Actually `animate` handles `rotateY` for position. `style.rotateY` overrides it?
                // Framer Motion mixes them if using motion values vs animate prop.
                // If we want detailed tilt on top of the base rotation (0 for active), we should bind `rotateY` in style to a composed value or just use tiltY for active since base is 0.
                // For non-active cards, baseRotateY is non-zero, but they aren't interactive so no tilt.
                // So: if active, use tiltY. If not, use baseRotateY (which is handled by `animate` above, but we need to be careful not to conflict).
                // Issue: `animate` controls `rotateY`. `style` controls `rotateY`. `style` usually wins or conflicts.
                // Solution: Let `animate` handle the structural rotation. Apply tilt via `rotateX` and `rotateY` ONLY if active.
                // Since active base rotation is 0, we can safely use `style={{ rotateY: tiltY }}` for active.
                // But we must NOT pass `rotateY` in `style` for non-active if we want `animate` to handle it.
                // OR: simply use a TransformTemplate to add them up, but that's complex.
                // Simple approach: Only apply style.rotateY if active.

                ...(isActive ? { rotateX: tiltX, rotateY: tiltY } : {}),

                position: 'absolute',
                width: cardWidth,
                height: cardHeight,
            }}
            className={`
                rounded-2xl border bg-gradient-to-br backdrop-blur-md 
                cursor-pointer flex flex-col items-center justify-center gap-4
                ${colorClass} shadow-xl transition-shadow duration-300
                ${isActive ? 'hover:shadow-2xl shadow-cyan-500/20' : ''}
            `}
        >
            {/* Content */}
            <div className="flex flex-col items-center justify-center gap-4 transform preserve-3d">
                {children}
            </div>

            {/* Gloss Overlay */}
            {isActive && (
                <motion.div
                    style={{
                        background: `radial-gradient(circle at ${glossX} ${glossY}, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                    }}
                    className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-overlay opacity-50"
                />
            )}
        </motion.div>
    );
};

const TechCarousel = ({
    onSelectCategory,
    visibleCount = 3,
    xOffset = "20vw",
    scaleFactor = 0.8,
    cardWidth = "16rem", // w-64
    cardHeight = "20rem", // h-80
    rotationIntensity = 10
}) => {
    const categories = Object.keys(portfolioData);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleCardClick = (offset) => {
        if (offset === 0) {
            onSelectCategory(categories[activeIndex]);
        } else {
            const nextIndex = (activeIndex + offset + categories.length) % categories.length;
            setActiveIndex(nextIndex);
        }
    };

    const next = () => {
        setActiveIndex((prev) => (prev + 1) % categories.length);
    };

    const prev = () => {
        setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length);
    };

    // Handle keyboard nav
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "Enter") onSelectCategory(categories[activeIndex]);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeIndex, categories]);

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
            <h2 className="text-2xl font-mono text-cyan-400 mt-12 mb-4 tracking-widest uppercase opacity-80">
                Select Technology
            </h2>

            <div className="relative w-full flex-grow flex items-center justify-center perspective-[1000px] transform-style-3d">
                <AnimatePresence mode='popLayout'>
                    {categories.map((key, index) => {
                        const Icon = icons[key] || Folder;
                        return (
                            <Card
                                key={key}
                                id={key}
                                index={index}
                                activeIndex={activeIndex}
                                total={categories.length}
                                onClick={handleCardClick}
                                // Pass configuration props
                                visibleCount={visibleCount}
                                xOffset={xOffset}
                                scaleFactor={scaleFactor}
                                cardWidth={cardWidth}
                                cardHeight={cardHeight}
                                rotationIntensity={rotationIntensity}
                            >
                                <div className="p-5 rounded-full bg-white/5 border border-white/10 shadow-inner">
                                    <Icon size={48} className="text-white/90" />
                                </div>
                                <h3 className="text-xl font-mono font-bold text-white tracking-widest uppercase">
                                    {key}
                                </h3>
                                <p className="text-xs text-cyan-200/60 font-mono">
                                    {portfolioData[key].length} Projects
                                </p>
                            </Card>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Navigation Hints */}
            <div className="absolute bottom-10 flex gap-4 text-white/20 font-mono text-sm">
                <span>← / → to navigate</span>
                <span>•</span>
                <span>Click / Enter to select</span>
            </div>
        </div>
    );
};

export default TechCarousel;
