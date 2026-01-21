'use client';

import { motion } from 'framer-motion';

export default function LayoutDoric({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden bg-marble-white">
            {/* Left Column */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-0 hidden md:flex flex-col items-center justify-between py-4 bg-gray-100/30 border-r border-gray-200">
                <DoricColumnSVG className="h-full w-full text-gray-300" />
            </div>

            {/* Right Column */}
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-0 hidden md:flex flex-col items-center justify-between py-4 bg-gray-100/30 border-l border-gray-200">
                <DoricColumnSVG className="h-full w-full text-gray-300" />
            </div>

            {/* Main Content */}
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1 w-full max-w-4xl mx-auto z-10 p-6 md:px-12"
            >
                {children}
            </motion.main>
        </div>
    );
}

function DoricColumnSVG({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 800" preserveAspectRatio="none" className={className}>
            {/* Capital */}
            <rect x="10" y="0" width="80" height="20" rx="2" fill="currentColor" />
            <rect x="20" y="20" width="60" height="10" rx="1" fill="currentColor" opacity="0.8" />

            {/* Shaft (Fluted) */}
            <rect x="25" y="30" width="50" height="740" fill="currentColor" opacity="0.4" />
            <line x1="35" y1="30" x2="35" y2="770" stroke="white" strokeWidth="2" opacity="0.5" />
            <line x1="45" y1="30" x2="45" y2="770" stroke="white" strokeWidth="2" opacity="0.5" />
            <line x1="55" y1="30" x2="55" y2="770" stroke="white" strokeWidth="2" opacity="0.5" />
            <line x1="65" y1="30" x2="65" y2="770" stroke="white" strokeWidth="2" opacity="0.5" />

            {/* Base */}
            <rect x="20" y="770" width="60" height="15" rx="1" fill="currentColor" opacity="0.8" />
            <rect x="10" y="785" width="80" height="15" rx="2" fill="currentColor" />
        </svg>
    );
}
