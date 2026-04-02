'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

interface InteractiveStatementProps {
    children: React.ReactNode;
    tech?: string;
    delay?: number;
}

export default function InteractiveStatement({ children, tech, delay = 0 }: InteractiveStatementProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [showTech, setShowTech] = useState(false);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay }}
            onMouseEnter={() => setShowTech(true)}
            onMouseLeave={() => setShowTech(false)}
            className="relative group"
        >
            <div className="text-2xl md:text-4xl font-display font-medium text-dark-text leading-relaxed">
                {children}
            </div>

            {tech && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={showTech ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                    className="absolute -top-8 left-0 text-xs text-accent-cyan font-mono"
                >
          // {tech}
                </motion.div>
            )}
        </motion.div>
    );
}
