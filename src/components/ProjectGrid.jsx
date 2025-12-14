import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const ProjectGrid = ({ category, onBack }) => {
    const projects = portfolioData[category] || [];

    return (
        <div className="h-full flex flex-col p-6 max-w-5xl mx-auto w-full">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={onBack}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="font-mono text-sm breadcrumbs text-white/40">
                    <span className="text-white/20">~/projects/</span>
                    <span className="text-cyan-400 font-bold">{category}</span>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pb-20">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all hover:border-white/20 flex flex-col min-h-[200px]"
                    >
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={project.link} className="p-2 bg-black/50 rounded-full hover:bg-black/80 text-white/70 hover:text-white">
                                <ExternalLink size={16} />
                            </a>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tags.map(tag => (
                                <span key={tag} className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/5 text-white/50">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ProjectGrid;
