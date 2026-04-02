'use client';

import { motion, useInView, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { useRef, MouseEvent } from 'react';

function RoleTag({ label, color }: { label: string; color: 'purple' | 'cyan' | 'pink' }) {
    const colors = {
        purple: 'border-purple-500/40 text-purple-300 bg-purple-500/10',
        cyan: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
        pink: 'border-pink-500/40 text-pink-300 bg-pink-500/10',
    };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-md border text-xs font-medium tracking-widest uppercase ${colors[color]} transition-all duration-300`}>
            {label}
        </span>
    );
}

function StatCard({ number, label, delay }: { number: string; label: string; delay: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay }}
            className="flex flex-col gap-1 group"
        >
            <span className="text-4xl md:text-5xl font-bold text-white tabular-nums leading-none tracking-tight group-hover:text-purple-300 transition-colors duration-300">
                {number}
            </span>
            <span className="text-xs text-white/40 tracking-widest uppercase">{label}</span>
        </motion.div>
    );
}

export default function InfoSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
    };

    const gradient = useMotionTemplate`radial-gradient(700px circle at ${springX}px ${springY}px, rgba(168,85,247,0.06), transparent 50%)`;

    return (
        <section
            ref={sectionRef}
            className="relative py-32 md:py-40 px-6 bg-[#080B0F] overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Background texture */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNNjAgMEgwdjYwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIHN0cm9rZS13aWR0aD0iLjUiLz48L2c+PC9zdmc+')] opacity-40" />

            {/* Mouse follow spotlight */}
            <motion.div className="absolute inset-0 pointer-events-none z-0" style={{ background: gradient }} />

            {/* Accent line top */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.5, ease: 'easeOut' }}
            />

            <div className="relative z-10 max-w-6xl mx-auto">

                {/* Section label */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 mb-16"
                >
                    <div className="w-8 h-px bg-purple-500/60" />
                    <span className="text-xs text-purple-400/80 tracking-[0.3em] uppercase font-medium">About</span>
                </motion.div>

                {/* Main grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* Left: Name + roles */}
                    <div className="space-y-10">
                        <div className="space-y-6">
                            <motion.h2
                                className="text-6xl sm:text-7xl md:text-8xl font-bold text-white tracking-[-0.03em] leading-[0.9]"
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                Bishal<br />
                                <span className="text-white/20">Rawal</span>
                            </motion.h2>

                            {/* Expanding underline */}
                            <motion.div
                                className="h-[1px] bg-gradient-to-r from-purple-500/60 via-pink-500/40 to-transparent"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: '80%' } : {}}
                                transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
                            />
                        </div>

                        {/* Current roles */}
                        <motion.div
                            className="space-y-4"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <p className="text-white/40 text-xs tracking-widest uppercase mb-4">Current</p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 group">
                                    <RoleTag label="COO" color="purple" />
                                    <span className="text-white/70 text-sm group-hover:text-white transition-colors duration-200">Chief Operations Officer</span>
                                    <span className="text-white/20 text-sm">@ Nexon Inc</span>
                                </div>
                                <div className="flex items-center gap-3 group">
                                    <RoleTag label="Lead" color="cyan" />
                                    <span className="text-white/70 text-sm group-hover:text-white transition-colors duration-200">Operations Lead</span>
                                    <span className="text-white/20 text-sm">@ Tavo Sports</span>
                                </div>
                                <div className="flex items-center gap-3 group">
                                    <RoleTag label="IT" color="pink" />
                                    <span className="text-white/70 text-sm group-hover:text-white transition-colors duration-200">IT Manager</span>
                                    <span className="text-white/20 text-sm">@ Bidhi Media</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/[0.06]">
                                <p className="text-white/30 text-xs tracking-widest uppercase mb-3">Previously</p>
                                <p className="text-white/40 text-sm leading-relaxed">
                                    Operations Manager @ Elfbar & Lost Mary<br />
                                    Marketing Lead @ Karu Learning
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Bio + stats */}
                    <div className="space-y-12 lg:pt-6">
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <p className="text-white/60 text-lg md:text-xl leading-[1.75] font-light">
                                Through these roles, I&apos;ve gained hands-on experience in{' '}
                                <span className="text-white/90">operations, branding, design,</span> and{' '}
                                <span className="text-white/90">coding</span>—allowing me to approach digital projects from both a creative and strategic perspective.
                            </p>
                            <p className="text-white/40 text-base leading-[1.8]">
                                I enjoy building systems that work smoothly while also creating brands that connect with people. Always open to learning new tools, adapting to challenges, and exploring emerging platforms.
                            </p>
                        </motion.div>

                        {/* Stats row */}
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.06]">
                            <StatCard number="3+" label="Years" delay={0.5} />
                            <StatCard number="4" label="Roles" delay={0.6} />
                            <StatCard number="∞" label="Curiosity" delay={0.7} />
                        </div>

                        {/* CTA link */}
                        <motion.a
                            href="#contact"
                            className="inline-flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors duration-300 group"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <span className="tracking-widest uppercase text-xs">Let&apos;s connect</span>
                            <span className="w-8 h-px bg-white/30 group-hover:w-14 group-hover:bg-white/80 transition-all duration-300" />
                        </motion.a>
                    </div>
                </div>
            </div>

            {/* Accent line bottom */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
            />
        </section>
    );
}
