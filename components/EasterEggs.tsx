'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKonamiCode } from '@/hooks/useKonamiCode';

export default function EasterEggs() {
    const [showSecret, setShowSecret] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        // Console easter eggs - only run client-side
        console.log('%cHey there! 👋', 'font-size: 24px; font-weight: bold; color: #a855f7;');
        console.log('%cLooks like you\'re a curious developer too!', 'font-size: 16px; color: #06b6d4;');
        console.log('%cLet\'s connect and build something great together.', 'font-size: 14px; color: #71717a;');
        console.log('%cTry the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 12px; color: #ec4899;');
    }, []);

    useKonamiCode(() => {
        setShowSecret(true);
        setTimeout(() => setShowSecret(false), 5000);
    });

    if (!mounted) return null;

    return (
        <AnimatePresence>
            {showSecret && (
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="fixed inset-0 flex items-center justify-center z-[100] pointer-events-none"
                >
                    <div className="glass rounded-3xl p-12 text-center max-w-md pointer-events-auto">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            className="text-6xl mb-4"
                        >
                            🎮
                        </motion.div>
                        <h3 className="text-3xl font-display font-bold text-gradient mb-4">
                            You found it!
                        </h3>
                        <p className="text-dark-muted">
                            Konami code master! You're clearly someone who pays attention to details.
                            Let's build something amazing together! 🚀
                        </p>
                        <motion.button
                            onClick={() => setShowSecret(false)}
                            className="mt-6 px-6 py-3 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full font-bold"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Awesome!
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
