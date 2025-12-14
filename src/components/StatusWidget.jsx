import { useState, useEffect } from "react";
import { MapPin, Clock } from "lucide-react";

const StatusWidget = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-col gap-2 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md h-full justify-between">
            <div className="flex items-center gap-2 text-white/50 text-xs uppercase tracking-wider font-mono">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Status
            </div>

            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-300">
                        <MapPin size={18} />
                    </div>
                    <div>
                        <p className="text-xs text-white/40">Location</p>
                        <p className="text-sm font-medium text-white">United States</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-300">
                        <Clock size={18} />
                    </div>
                    <div>
                        <p className="text-xs text-white/40">Local Time</p>
                        <p className="text-sm font-medium text-white">
                            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatusWidget;
