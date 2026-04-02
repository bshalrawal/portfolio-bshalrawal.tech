'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = {
    frontend: ['React', 'Next.js', 'Tailwind', 'Framer Motion', 'TypeScript'],
    backend: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    tools: ['Git', 'Docker', 'Firebase', 'Vercel', 'VS Code'],
    marketing: ['Funnels', 'Landing Pages', 'Copywriting', 'Analytics', 'A/B Testing'],
};

export default function SkillReveal() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        <span className="text-gradient">Full-Stack Skills</span>
                    </h2>
                    <p className="text-xl text-dark-muted max-w-2xl mx-auto">
                        Developer toolkit meets marketing mindset
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(skills).map(([category, items], categoryIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -30 : 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: categoryIndex % 2 === 0 ? -30 : 30 }}
                            transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
                            className="glass rounded-xl p-8 hover:glow-purple transition-all duration-300"
                        >
                            <h3 className="text-2xl font-display font-bold mb-6 capitalize flex items-center gap-3">
                                <span className={`w-3 h-3 rounded-full ${category === 'frontend' ? 'bg-accent-purple' :
                                        category === 'backend' ? 'bg-accent-cyan' :
                                            category === 'tools' ? 'bg-accent-pink' :
                                                'bg-gradient-to-r from-accent-purple to-accent-cyan'
                                    }`} />
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {items.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                        transition={{ delay: categoryIndex * 0.15 + skillIndex * 0.05 }}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        className="px-4 py-2 bg-dark-bg rounded-lg text-sm border border-dark-border hover:border-accent-purple/50 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
