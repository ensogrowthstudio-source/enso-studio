import React, { useState, useRef } from "react";
import { m as motion, useMotionValue, useSpring } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";

interface GiftBoxEntranceProps {
    onOpen: () => void;
}

export default function GiftBoxEntrance({ onOpen }: GiftBoxEntranceProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isOpening, setIsOpening] = useState(false);

    // Magnetic Button Logic
    const buttonRef = useRef<HTMLButtonElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Spring config for smooth magnetic feel
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const magneticX = useSpring(mouseX, springConfig);
    const magneticY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current || isOpening) return;
        const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - (left + width / 2);
        const y = e.clientY - (top + height / 2);
        mouseX.set(x * 0.3); // Magnetic pull strength
        mouseY.set(y * 0.3);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setIsHovered(false);
    };

    const handleOpen = () => {
        if (isOpening) return;
        setIsOpening(true);
        // Un-magnetize immediately
        mouseX.set(0);
        mouseY.set(0);
    };

    // Text Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.8, // Wait for background to fade in
            }
        }
    };

    const wordVariants = {
        hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
        }
    };

    const text = "Felicitări. Tocmai ai găsit sistemul perfect de Social Marketing.".split(" ");

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
                opacity: 0,
                scale: 1.5,
                filter: "blur(20px)",
                transition: { duration: 1, ease: [0.23, 1, 0.32, 1] }
            }}
            style={{ willChange: "opacity, transform, filter" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040D09] overflow-hidden text-white font-sans"
        >
            {/* 2026 UX: Dark Mode Aurora Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Core glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#059669]/20 via-[#040D09]/80 to-[#040D09] z-0" />

                {/* Animated Aurora Orbs */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    style={{ willChange: "transform" }}
                    className="absolute -top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-[#059669]/30 blur-[80px] md:blur-[130px] mix-blend-screen opacity-50"
                />
                <motion.div
                    animate={{
                        rotate: -360,
                        scale: [1, 1.3, 1],
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ willChange: "transform" }}
                    className="absolute -bottom-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-[#D97A5E]/20 blur-[80px] md:blur-[150px] mix-blend-screen opacity-40"
                />

                {/* subtle noise texture for premium dark mode feel */}
                <div className="absolute inset-0 bg-black/40 opacity-20 mix-blend-overlay z-0" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }}></div>
            </div>

            <div className="relative z-10 flex flex-col items-center max-w-3xl px-4 md:px-6 text-center w-full">

                {/* Staggered Text Reveal */}
                <div className="mb-10 md:mb-16 lg:mb-20 min-h-[100px] md:min-h-[140px] flex flex-col items-center justify-center pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 mb-6 md:mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
                    >
                        <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#059669]" />
                        <span className="text-[10px] md:text-xs font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-white/80">
                            Acces exclusiv
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={containerVariants}
                        initial="hidden"
                        animate={isOpening ? "hidden" : "visible"} // Fade out text when opening
                        className="text-xl md:text-2xl lg:text-4xl font-serif font-light leading-relaxed tracking-wide text-balance text-white/90 flex flex-wrap justify-center gap-x-1.5 md:gap-x-2 lg:gap-x-3 pointer-events-none"
                    >
                        {text.map((word, i) => (
                            <motion.span key={i} variants={wordVariants} className="inline-block">
                                {word}
                            </motion.span>
                        ))}
                    </motion.h1>
                </div>

                {/* Magnetic Glassmorphism Gift Box Container */}
                <div className="relative perspective-1000">
                    {/* Intense glow ray when opening */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isOpening ? {
                            opacity: [0, 1, 0],
                            scale: [0.5, 3, 5],
                        } : { opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full blur-[60px] pointer-events-none z-0"
                    />

                    <motion.button
                        ref={buttonRef}
                        onClick={handleOpen}
                        onMouseMove={handleMouseMove}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={handleMouseLeave}
                        style={{ x: magneticX, y: magneticY, willChange: "transform, opacity, filter" }}
                        animate={isOpening ? {
                            rotateZ: [0, -15, 15, -20, 20, -10, 10, 0],
                            scale: [1, 1.1, 1.1, 1.2, 1.2, 1.3, 0.5, 5],
                            opacity: [1, 1, 1, 1, 1, 1, 0.8, 0],
                            filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(2px)", "blur(0px)", "blur(20px)", "blur(40px)"]
                        } : {
                            y: [0, -8, 0]
                        }}
                        transition={isOpening ? {
                            duration: 1.4,
                            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1],
                            ease: "easeInOut"
                        } : {
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        onAnimationComplete={() => {
                            if (isOpening) {
                                onOpen();
                            }
                        }}
                        disabled={isOpening}
                        className={`relative group p-8 md:p-10 lg:p-12 rounded-[2rem] md:rounded-[2.5rem] flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-700 bg-white/5 backdrop-blur-2xl border active:scale-[0.98] ${isHovered ? 'border-white/30 shadow-[0_0_80px_-20px_rgba(5,150,105,0.6)]' : 'border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]'}`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br from-[#059669]/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 ease-out ${isHovered ? 'opacity-100' : ''}`} />

                        <div className={`absolute inset-0 rounded-[2.5rem] border border-[#059669]/50 opacity-0 scale-95 transition-all duration-500 ease-out ${isHovered && !isOpening ? 'opacity-100 scale-100' : ''}`} />

                        <Gift
                            className={`w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 relative z-10 transition-all duration-700 ease-out ${isHovered ? 'scale-110 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'text-white/70'}`}
                            strokeWidth={1}
                        />
                    </motion.button>
                </div>

                {/* Minimalist interactive hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isOpening ? 0 : (isHovered ? 1 : 0.5) }}
                    transition={{ duration: 0.5 }}
                    className="mt-8 md:mt-12 lg:mt-16 text-white/40 text-[9px] md:text-[10px] lg:text-xs font-mono tracking-[0.2em] md:tracking-[0.3em] uppercase pointer-events-none"
                >
                    [ Deschide cadoul ]
                </motion.div>

            </div>
        </motion.div>
    );
}
