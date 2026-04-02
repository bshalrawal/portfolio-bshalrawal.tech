import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
    title: "Bishal Rawal",
    description: "I build products that attract users, not just pass code reviews. Developer with marketing-focused mindset.",
    keywords: ["developer", "marketing", "full-stack", "growth", "product builder"],
    authors: [{ name: "Bishal Rawal" }],
    openGraph: {
        title: "Bishal Rawal - Developer + Marketer",
        description: "I build products that attract users, not just pass code reviews.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
            <body className="font-sans antialiased" suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
