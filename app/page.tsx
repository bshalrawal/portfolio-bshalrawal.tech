'use client';

import Hero from '@/components/Hero';
import ScrollProgress from '@/components/ScrollProgress';
import ThinkingSection from '@/components/ThinkingSection';
import CTASection from '@/components/CTASection';
import EasterEggs from '@/components/EasterEggs';
import CursorTrail from '@/components/CursorTrail';
import InfoSection from '@/components/InfoSection';
import SpotifyWidget from '@/components/SpotifyWidget';

export default function Home() {
    return (
        <main className="relative">
            <CursorTrail />
            <ScrollProgress />
            <EasterEggs />
            <SpotifyWidget />

            <Hero />

            <InfoSection />

            <ThinkingSection />

            <CTASection />

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-dark-border/30">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-dark-muted text-sm">
                        No templates. No boilerplate. Just intentional decisions.
                    </p>
                    <p className="text-dark-muted/60 text-xs mt-2">
                        © {new Date().getFullYear()} Bishal Rawal
                    </p>
                </div>
            </footer>
        </main>
    );
}
