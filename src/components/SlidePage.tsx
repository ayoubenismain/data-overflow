import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SlidePageProps {
    children: ReactNode;
    index: number;
    activeIndex: number;
    onDragEnd: (event: any, info: any) => void;
}

export default function SlidePage({ children, index, activeIndex, onDragEnd }: SlidePageProps) {
    const isCurrent = index === activeIndex;
    const isPast = index < activeIndex;
    const isUpcoming = index > activeIndex;

    return (
        <motion.div
            drag={isCurrent ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            onDragEnd={onDragEnd}
            initial={false}
            animate={{
                y: isPast ? "-5vh" : isUpcoming ? "100%" : "0%",
                rotateX: isUpcoming ? 10 : 0,
                filter: isPast ? "brightness(0.9)" : "brightness(1)",
                pointerEvents: isCurrent ? "auto" : "none",
                zIndex: 50 + index,
            }}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 25,
                mass: 1
            }}
            style={{
                transformStyle: "preserve-3d",
            }}
            className="fixed inset-0 w-screen h-[100dvh] paper-texture paper-noise notebook-shadow origin-top flex flex-col items-center justify-center overflow-hidden border-t border-slate-200/50"
        >
            {/* Notebook Binding Ring Effect */}
            <div className="absolute top-0 left-0 w-full h-12 flex justify-around items-start pt-2 z-20 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-4 h-8 bg-gradient-to-b from-slate-400 to-slate-200 rounded-full shadow-inner border border-slate-300/50" />
                ))}
            </div>

            {/* Red Margin Line */}
            <div className="absolute left-10 md:left-24 top-0 w-px h-full bg-red-200/50 z-10" />

            {/* Main Page Content */}
            <div className="w-full h-full flex flex-col items-center justify-center p-6 md:p-20 text-slate-900 relative z-0">
                <div className="w-full max-w-4xl flex flex-col justify-center min-h-[70vh]">
                    {children}
                </div>
            </div>

            {/* The Animated "Slide Up" Indicator */}
            {isCurrent && index < 4 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 flex flex-col items-center text-blue-600 font-bold"
                >
                    <span className="text-sm uppercase tracking-widest mb-2">Next Section</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </motion.div>
            )}
        </motion.div>
    );
}