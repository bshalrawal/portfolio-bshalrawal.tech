'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface CaseStudyProps {
    title: string;
    problem: string;
    build: string;
    tech: string[];
    outcome: string;
    metrics?: {
        label: string;
        value: string;
    }[];
    index: number;
}

export default function CaseStudy({
    title,
    problem,
    build,
    tech,
    outcome,
    metrics,
    index
}: CaseStudyProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="glass rounded-2xl p-8 md:p-12 hover:border-accent-purple/50 transition-all duration-300 group"
        >
            <motion.h3
                className="text-3xl md:text-4xl font-display font-bold mb-6 text-gradient"
                whileHover={{ scale: 1.02 }}
            >
                {title}
            </motion.h3>

            <div className="space-y-6">
                {/* Problem */}
                <div>
                    <h4 className="text-accent-purple font-semibold text-sm uppercase tracking-wider mb-2">
                        Problem
                    </h4>
                    <p className="text-dark-text text-lg leading-relaxed">
                        {problem}
                    </p>
                </div>

                {/* Build */}
                <div>
                    <h4 className="text-accent-cyan font-semibold text-sm uppercase tracking-wider mb-2">
                        Build
                    </h4>
                    <p className="text-dark-text text-lg leading-relaxed">
                        {build}
                    </p>
                </div>

                {/* Tech Stack */}
                <div>
                    <h4 className="text-accent-pink font-semibold text-sm uppercase tracking-wider mb-3">
                        Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {tech.map((item, i) => (
                            <motion.span
                                key={i}
                                className="px-4 py-2 bg-dark-surface/60 rounded-full text-sm border border-dark-border group-hover:border-accent-purple/30 transition-colors"
                                whileHover={{ scale: 1.05, backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
                            >
                                {item}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Outcome */}
                <div>
                    <h4 className="text-accent-purple font-semibold text-sm uppercase tracking-wider mb-2">
                        Outcome
                    </h4>
                    <p className="text-dark-text text-lg leading-relaxed font-medium">
                        {outcome}
                    </p>
                </div>

                {/* Metrics */}
                {metrics && metrics.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-dark-border/30">
                        {metrics.map((metric, i) => (
                            <motion.div
                                key={i}
                                className="text-center"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                            >
                                <div className="text-2xl md:text-3xl font-display font-bold text-gradient">
                                    {metric.value}
                                </div>
                                <div className="text-sm text-dark-muted mt-1">
                                    {metric.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
