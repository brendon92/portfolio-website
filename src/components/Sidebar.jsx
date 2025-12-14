import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { Typewriter } from "./Typewriter";
import StatusWidget from "./StatusWidget";

const Sidebar = () => {
    return (
        <aside className="h-full flex flex-col gap-6 p-6 border-r border-white/10 bg-black/40 backdrop-blur-xl overflow-y-auto w-full md:w-[320px] shrink-0 z-20">
            {/* Header Profile */}
            <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-1 border border-white/10 relative overflow-hidden group">
                    <img
                        src="https://github.com/brendon92.png"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        onError={(e) => e.target.style.display = 'none'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent pointer-events-none" />
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Brendon</h1>
                    <p className="text-sm text-white/50 font-mono mt-1">Software Engineer</p>
                </div>
            </div>

            {/* Bio */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <h2 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2">About</h2>
                <div className="text-sm text-white/80 leading-relaxed min-h-[80px]">
                    <Typewriter
                        text="Building AI-Driven Products. Specializing in Agentic Architectures, RAG Systems, and High-Performance Backends."
                        speed={0.01}
                    />
                </div>
            </div>

            {/* Status Widget */}
            <div className="h-auto">
                <StatusWidget />
            </div>

            {/* Social Actions */}
            <div className="mt-auto grid grid-cols-4 gap-2">
                <a href="https://github.com/brendon92" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-colors border border-white/5">
                    <Github size={20} />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-colors border border-white/5">
                    <Linkedin size={20} />
                </a>
                <a href="mailto:contact@brendon.dev" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-colors border border-white/5">
                    <Mail size={20} />
                </a>
                <a href="#" className="p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center text-purple-300 hover:text-purple-200 transition-colors border border-purple-500/20" title="Download CV">
                    <FileText size={20} />
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
