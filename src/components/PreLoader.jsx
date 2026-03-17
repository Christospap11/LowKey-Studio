import React, { useState, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import './PreLoader.css';

const BOOT_LINES = [
    'INITIALIZING NEURAL UPLINK...',
    'LOADING AUDIO MATRIX...',
    'CALIBRATING FREQUENCY BANKS...',
    'ENGAGING BASS PROTOCOLS...',
    'SYSTEM ONLINE.',
];

const PreLoader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [lineIndex, setLineIndex] = useState(0);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        const controls = animate(0, 100, {
            duration: 2.8,
            ease: "circOut",
            onUpdate: (value) => {
                const v = Math.floor(value);
                setProgress(v);
                const idx = Math.floor((v / 100) * BOOT_LINES.length);
                setLineIndex(Math.min(idx, BOOT_LINES.length - 1));
            },
            onComplete: () => {
                setTimeout(() => {
                    document.body.style.overflow = 'auto';
                    onComplete();
                }, 500);
            }
        });

        return () => {
            controls.stop();
            document.body.style.overflow = 'auto';
        };
    }, [onComplete]);

    const blocks = Array.from({ length: 20 });

    return (
        <motion.div
            className="preloader-container"
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                transition: { duration: 0.6, ease: "easeInOut" }
            }}
        >
            <div className="preloader-scanline" />

            <div className="preloader-content">
                <div className="preloader-logo">
                    <span className="preloader-logo-bracket">[</span>
                    <span className="preloader-logo-text">LOW KEY STUDIO</span>
                    <span className="preloader-logo-bracket">]</span>
                </div>

                <div className="counter-wrapper">
                    <span className="counter-value">{String(progress).padStart(3, '0')}</span>
                    <span className="counter-percent">%</span>
                </div>

                <div className="preloader-blocks">
                    {blocks.map((_, i) => (
                        <div
                            key={i}
                            className={`preloader-block ${(i / blocks.length) * 100 < progress ? 'active' : ''}`}
                        />
                    ))}
                </div>

                <div className="preloader-terminal">
                    {BOOT_LINES.slice(0, lineIndex + 1).map((line, i) => (
                        <div key={i} className={`terminal-line ${i === lineIndex ? 'active' : 'done'}`}>
                            <span className="terminal-prompt">&gt;_</span>
                            <span>{line}</span>
                            {i === lineIndex && <span className="terminal-cursor" />}
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default PreLoader;
