'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SpotifyData {
    isPlaying: boolean;
    title?: string;
    artist?: string;
    album?: string;
    albumArt?: string;
    songUrl?: string;
    progress?: number;
    duration?: number;
}

function EqualizerBars({ isPlaying }: { isPlaying: boolean }) {
    return (
        <div className="flex items-end gap-[2px] h-4">
            {[1, 2, 3, 4].map((i) => (
                <motion.div
                    key={i}
                    className="w-[3px] bg-[#1DB954] rounded-full"
                    animate={
                        isPlaying
                            ? {
                                height: ['40%', '100%', '60%', '90%', '40%'],
                                transition: {
                                    duration: 0.8 + i * 0.15,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                    delay: i * 0.1,
                                },
                            }
                            : { height: '30%' }
                    }
                    style={{ height: '30%' }}
                />
            ))}
        </div>
    );
}

function ProgressBar({ progress, duration, isPlaying }: { progress: number; duration: number; isPlaying: boolean }) {
    const [current, setCurrent] = useState(progress);

    useEffect(() => {
        setCurrent(progress);
    }, [progress]);

    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setCurrent((p) => Math.min(p + 1000, duration));
        }, 1000);
        return () => clearInterval(interval);
    }, [isPlaying, duration]);

    const percent = duration > 0 ? (current / duration) * 100 : 0;
    const fmt = (ms: number) => {
        const s = Math.floor(ms / 1000);
        return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };

    return (
        <div className="space-y-1">
            <div className="relative h-[3px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-[#1DB954] rounded-full"
                    style={{ width: `${percent}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                />
            </div>
            <div className="flex justify-between text-[10px] text-white/30 font-mono">
                <span>{fmt(current)}</span>
                <span>{fmt(duration)}</span>
            </div>
        </div>
    );
}

export default function SpotifyWidget() {
    const [data, setData] = useState<SpotifyData | null>(null);
    const [loading, setLoading] = useState(true);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/spotify');
            const json = await res.json();
            setData(json);
        } catch {
            setData({ isPlaying: false });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        intervalRef.current = setInterval(fetchData, 30000);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="fixed bottom-6 right-6 z-50"
            >
                <motion.a
                    href={data?.songUrl ?? 'https://open.spotify.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 rounded-2xl backdrop-blur-xl border border-white/[0.08] bg-black/60 hover:bg-black/80 hover:border-white/20 transition-all duration-300 shadow-2xl shadow-black/50 w-[280px]"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {/* Album Art */}
                    <div className="relative flex-shrink-0">
                        {loading ? (
                            <div className="w-11 h-11 rounded-lg bg-white/10 animate-pulse" />
                        ) : data?.albumArt ? (
                            <>
                                {data.isPlaying && (
                                    <motion.div
                                        className="absolute -inset-1 rounded-xl bg-[#1DB954]/20"
                                        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.2, 0.6] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    />
                                )}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={data.albumArt}
                                    alt={data.album ?? 'Album art'}
                                    className="relative w-11 h-11 rounded-lg object-cover"
                                />
                            </>
                        ) : (
                            <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
                                <svg className="w-5 h-5 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                </svg>
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                        {loading ? (
                            <div className="space-y-2">
                                <div className="h-2.5 bg-white/10 rounded animate-pulse w-3/4" />
                                <div className="h-2 bg-white/10 rounded animate-pulse w-1/2" />
                            </div>
                        ) : data?.title ? (
                            <>
                                <div className="flex items-center justify-between gap-2">
                                    <div className="min-w-0">
                                        <p className="text-white text-xs font-semibold truncate leading-tight">
                                            {data.title}
                                        </p>
                                        <p className="text-white/50 text-[10px] truncate">{data.artist}</p>
                                    </div>
                                    <EqualizerBars isPlaying={data.isPlaying} />
                                </div>

                                {data.duration ? (
                                    <ProgressBar
                                        progress={data.progress ?? 0}
                                        duration={data.duration}
                                        isPlaying={data.isPlaying}
                                    />
                                ) : null}

                                <div className="flex items-center gap-1.5">
                                    <svg className="w-2.5 h-2.5 text-[#1DB954] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                    </svg>
                                    <span className="text-[10px] text-white/30">
                                        {data.isPlaying ? 'Now playing' : 'Last played'}
                                    </span>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <svg className="w-3 h-3 text-[#1DB954]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                </svg>
                                <span className="text-white/40 text-[10px]">Not playing</span>
                            </div>
                        )}
                    </div>
                </motion.a>
            </motion.div>
        </AnimatePresence>
    );
}
