'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTASection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section ref={ref} className="py-32 px-6 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-accent-purple/5 to-dark-bg" />

            <div className="max-w-3xl mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
                        If this site made sense to you,
                        <br />
                        <span className="text-gradient">we should work together.</span>
                    </h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-dark-muted mb-12 max-w-2xl mx-auto"
                    >
                        I build products that people actually use. Let's talk.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <motion.a
                            href="mailto:your.email@example.com"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full font-display font-bold text-lg hover:shadow-2xl hover:shadow-accent-purple/50 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Start a conversation</span>
                            <svg className="w-5 h-5" fill="none" strokeWidth="2" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </motion.a>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ delay: 0.8 }}
                            className="text-sm text-dark-muted flex justify-center gap-4 mt-6"
                        >
                            <a href="https://discord.gg/megQ7EAH" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline hover:text-white transition-colors">Discord</a>
                            <a href="https://www.instagram.com/bshalrawal" target="_blank" rel="noopener noreferrer" className="text-accent-pink hover:underline hover:text-white transition-colors">Instagram</a>
                        </motion.p>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 1.2 }}
                    className="mt-20 p-6 glass rounded-xl"
                >
                    <p className="text-sm text-dark-muted font-mono">
            // This entire site was built with Next.js, TypeScript, Framer Motion, and Tailwind.
                        <br />
            // Every interaction was intentional. Every detail considered.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
