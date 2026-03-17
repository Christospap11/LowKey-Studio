import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Portfolio.css'

const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const Waveform = () => (
    <div className="waveform">
        {Array.from({ length: 40 }).map((_, i) => (
            <div
                key={i}
                className="wave-bar"
                style={{
                    animationDelay: `${(i * 0.07).toFixed(2)}s`,
                    height: `${Math.floor(20 + Math.abs(Math.sin(i * 0.7)) * 60)}%`,
                }}
            />
        ))}
    </div>
)

const Portfolio = () => {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('idle')

    const handleNotify = async (e) => {
        e.preventDefault()
        if (!email) return
        setStatus('loading')

        try {
            const res = await fetch('http://localhost:4000/api/subscribers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, source: 'portfolio' }),
            })

            const data = await res.json()

            if (!res.ok) {
                setStatus('error')
                return
            }

            if (data.message?.includes('already')) {
                setStatus('exists')
            } else {
                setStatus('success')
                setEmail('')
            }
        } catch {
            setStatus('error')
        }
    }

    const statusMessages = {
        success: { text: '> SUBSCRIBED — YOU WILL BE NOTIFIED', color: '#00FF41' },
        exists:  { text: '> ALREADY_SUBSCRIBED — CHECK YOUR INBOX', color: '#FCEE09' },
        error:   { text: '> ERROR — RETRY OR CHECK CONNECTION', color: '#FF003C' },
    }

    return (
        <section id="portfolio" className="portfolio-section">
            <div className="container">
                <motion.div
                    className="portfolio-header"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <p className="section-label">Portfolio</p>
                    <h2 className="section-title">Latest Drops</h2>
                </motion.div>

                <motion.div
                    className="portfolio-coming-soon"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                >
                    <div className="portfolio-glow" />
                    <div className="portfolio-inner">
                        <motion.div
                            initial={{ opacity: 0, scaleX: 0.6 }}
                            whileInView={{ opacity: 1, scaleX: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                        >
                            <Waveform />
                        </motion.div>

                        <motion.div
                            className="portfolio-text"
                            variants={{
                                hidden: {},
                                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
                            }}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            {[
                                <div key="badge" className="portfolio-badge">
                                    <span className="hero-badge-dot" />
                                    SYS: UPDATING SOON
                                </div>,
                                <h3 key="heading" className="portfolio-heading">Work in Progress</h3>,
                                <p key="desc" className="portfolio-desc">
                                    Our portfolio is currently being updated with the latest hits.
                                    Stay tuned — incredible music is on its way.
                                </p>,
                                statusMessages[status] ? (
                                    <p key="status" className="portfolio-status-msg" style={{ color: statusMessages[status].color }}>
                                        {statusMessages[status].text}
                                    </p>
                                ) : (
                                    <form key="form" className="portfolio-notify" onSubmit={handleNotify}>
                                        <input
                                            type="email"
                                            placeholder="YOUR@EMAIL.COM"
                                            className="portfolio-email-input"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                        <button
                                            className="btn-primary"
                                            type="submit"
                                            disabled={status === 'loading'}
                                        >
                                            <span>{status === 'loading' ? 'SENDING...' : 'Notify Me'}</span>
                                        </button>
                                    </form>
                                ),
                            ].map((child, i) => (
                                <motion.div
                                    key={i}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                                    }}
                                >
                                    {child}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Portfolio
