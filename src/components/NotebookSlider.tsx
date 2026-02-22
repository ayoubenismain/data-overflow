import { useState } from "react";
import SlidePage from "./SlidePage";

export default function NotebookSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalPages = 5;

    const handleDragEnd = (info: any) => {
        const swipeThreshold = 80;

        // Detect if user dragged UP (negative Y offset)
        if (info.offset.y < -swipeThreshold) {
            if (activeIndex < totalPages - 1) setActiveIndex(activeIndex + 1);
        }
        // Detect if user dragged DOWN (positive Y offset)
        else if (info.offset.y > swipeThreshold) {
            if (activeIndex > 0) setActiveIndex(activeIndex - 1);
        }
    };

    return (
        // Perspective is required for the rotateX tilt to look "3D"
        <div className="bg-slate-950 w-full h-[100dvh] overflow-hidden fixed inset-0" style={{ perspective: "2500px" }}>
            <div className="relative w-full h-full">
                {[...Array(totalPages)].map((_, i) => (
                    <SlidePage
                        key={i}
                        index={i}
                        activeIndex={activeIndex}
                        onDragEnd={(_, info) => handleDragEnd(info)}
                    >
                        <div className="flex flex-col items-start text-left space-y-12 w-full">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-1 bg-blue-600 rounded-full" />
                                <div className="uppercase tracking-[0.4em] text-blue-600 font-black text-xs">
                                    SECTION — 0{i + 1}
                                </div>
                            </div>

                            <div className="w-full">
                                {i === 0 && (
                                    <div className="space-y-8">
                                        <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] text-slate-900">
                                            DATA<br />
                                            <span className="text-blue-600 italic">OVERFLOW</span>
                                        </h1>
                                        <div className="max-w-xl space-y-4">
                                            <p className="text-xl text-slate-600 font-medium font-serif italic">Step into the future of insurance.</p>
                                            <p className="text-slate-500 line-clamp-3">A vertical-flip notebook experience powered by Framer Motion. Drag up to begin your journey through our data-driven ecosystem.</p>
                                        </div>
                                    </div>
                                )}
                                {i === 1 && (
                                    <div className="space-y-8">
                                        <h2 className="text-6xl font-black text-slate-900 uppercase">Profile</h2>
                                        <p className="text-xl text-slate-600">Enter your personal details to get started with the smart advisor.</p>
                                    </div>
                                )}
                                {i === 2 && (
                                    <div className="space-y-8">
                                        <h2 className="text-6xl font-black text-slate-900 uppercase">Coverage</h2>
                                        <p className="text-xl text-slate-600">Analyze your current risk profile and suggested insurance plans.</p>
                                    </div>
                                )}
                                {i === 3 && (
                                    <div className="space-y-8">
                                        <h2 className="text-6xl font-black text-slate-900 uppercase">Documents</h2>
                                        <p className="text-xl text-slate-600">Securely upload and manage your policy documents.</p>
                                    </div>
                                )}
                                {i === 4 && (
                                    <div className="space-y-8">
                                        <h2 className="text-6xl font-black text-slate-900 uppercase">Finish</h2>
                                        <p className="text-xl text-slate-600">You're all set. Welcome to the future of insurance management.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SlidePage>
                ))}
            </div>
        </div>
    );
}