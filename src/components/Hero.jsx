import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = ({ isLoaded }) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    };

    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <div className="hero-grid-floor" />
                <div className="hero-glow-cyan" />
                <div className="hero-glow-pink" />
                <div className="hero-scanline-h" />
            </div>

            <motion.div
                className="container hero-content"
                variants={containerVariants}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
            >
                <motion.div className="hero-badge" variants={itemVariants}>
                    <span className="hero-badge-dot" />
                    <span className="hero-badge-text">SYS: NOW ACCEPTING NEW ARTISTS</span>
                </motion.div>

                <motion.h1 className="hero-title" variants={itemVariants}>
                    <span className="hero-title-glitch" data-text="ELEVATE YOUR SOUND.">
                        ELEVATE YOUR SOUND.
                    </span>
                    <br />
                    <span className="hero-title-accent">DEFINE YOUR BEAT.</span>
                </motion.h1>

                <motion.p className="hero-subtitle" variants={itemVariants}>
                    Professional Music Production, Recording, and Engineering tailored
                    for the next generation of artists.
                </motion.p>

                <motion.div className="hero-actions" variants={itemVariants}>
                    <a href="#booking" className="btn-primary">
                        <span>Book a Session</span>
                    </a>
                    <a href="#services" className="btn-outline">
                        <span>Explore Services</span>
                    </a>
                </motion.div>

                <motion.div className="hero-stats" variants={itemVariants}>
                    {[
                        { value: '500+', label: 'Sessions Recorded' },
                        { value: '12+', label: 'Years of Expertise' },
                        { value: '98%', label: 'Client Satisfaction' },
                    ].map((stat, i) => (
                        <div className="hero-stat" key={stat.label}>
                            {i > 0 && <div className="hero-stat-divider" />}
                            <span className="hero-stat-value">{stat.value}</span>
                            <span className="hero-stat-label">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-scroll"
                initial={{ opacity: 0 }}
                animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 1.8, duration: 1 }}
            >
                <div className="hero-scroll-line" />
                <span>SCROLL</span>
            </motion.div>

            <div className="hero-data-stream">
                {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="hero-data-char" style={{ animationDelay: `${i * 0.3}s` }}>
                        {['01', '10', '11', '00', '1F', 'A0', 'FF', 'C4', '2B', '8E', 'D3', '7A'][i]}
                    </span>
                ))}
            </div>
        </section>
    )
}

export default Hero
