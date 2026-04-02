'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorTrail() {
    const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Create particle occasionally
            if (Math.random() > 0.9) {
                const newParticle = {
                    id: Date.now() + Math.random(),
                    x: e.clientX,
                    y: e.clientY,
                };
                setParticles((prev) => [...prev.slice(-10), newParticle]);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            {/* Cursor glow effect */}
            <motion.div
                className="fixed w-64 h-64 rounded-full pointer-events-none z-0 opacity-20"
                style={{
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
                    left: mousePosition.x - 128,
                    top: mousePosition.y - 128,
                }}
                animate={{
                    left: mousePosition.x - 128,
                    top: mousePosition.y - 128,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            />

            {/* Particle trail */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="fixed w-2 h-2 rounded-full bg-accent-cyan pointer-events-none z-0"
                    initial={{ x: particle.x, y: particle.y, opacity: 0.8, scale: 1 }}
                    animate={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 1.5 }}
                    style={{ left: 0, top: 0 }}
                    onAnimationComplete={() => {
                        setParticles((prev) => prev.filter((p) => p.id !== particle.id));
                    }}
                />
            ))}
        </>
    );
}
