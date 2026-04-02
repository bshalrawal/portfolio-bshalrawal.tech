'use client';

import InteractiveStatement from './InteractiveStatement';

export default function ThinkingSection() {
    return (
        <section className="py-32 px-6 bg-gradient-to-b from-dark-bg to-dark-surface/30">
            <div className="max-w-4xl mx-auto space-y-24">

                <InteractiveStatement tech="Framer Motion scroll animations" delay={0.1}>
                    Every feature is a hypothesis.
                    <br />
                    <span className="text-dark-muted text-2xl md:text-3xl">
                        Ship fast. Learn faster.
                    </span>
                </InteractiveStatement>

                <InteractiveStatement tech="TypeScript + React composition" delay={0.2}>
                    Code is just the medium.
                    <br />
                    <span className="text-dark-muted text-2xl md:text-3xl">
                        The outcome is what matters.
                    </span>
                </InteractiveStatement>

                <InteractiveStatement tech="Tailwind + custom design system" delay={0.3}>
                    Users don't care about your tech stack.
                    <br />
                    <span className="text-dark-muted text-2xl md:text-3xl">
                        They care if it solves their problem.
                    </span>
                </InteractiveStatement>

                <InteractiveStatement tech="Next.js App Router + Server Components" delay={0.4}>
                    Good marketing isn't persuasion.
                    <br />
                    <span className="text-dark-muted text-2xl md:text-3xl">
                        It's building something worth talking about.
                    </span>
                </InteractiveStatement>

                <div className="text-center pt-16">
                    <p className="text-dark-muted text-sm italic">
                        (Hover over each line to see what powers it)
                    </p>
                </div>

            </div>
        </section>
    );
}
