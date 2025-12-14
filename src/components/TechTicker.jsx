import { motion } from "framer-motion";

const TechTicker = ({ items }) => {
    return (
        <div className="flex overflow-hidden relative w-full mask-linear-gradient">
            {/* Container for the sliding track */}
            <motion.div
                className="flex gap-8 py-2 min-w-full"
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 20,
                        ease: "linear",
                    },
                }}
            >
                {/* Duplicate items to create infinite loop illusion */}
                {[...items, ...items].map((item, idx) => (
                    <div key={`${item}-${idx}`} className="flex items-center justify-center shrink-0">
                        <span className="text-white/60 font-mono text-sm px-3 py-1 border border-white/10 rounded-full bg-white/5 whitespace-nowrap">
                            {item}
                        </span>
                    </div>
                ))}
            </motion.div>

            {/* Gradient masks for smooth fade in/out edges */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />
        </div>
    );
};

export default TechTicker;
