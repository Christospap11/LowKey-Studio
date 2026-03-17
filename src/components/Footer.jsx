import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Footer.css'

const socials = [
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/lowkey.skg/',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        name: 'Spotify',
        href: 'https://spotify.com',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 15c2.5-1 5.5-1 8 0M7 12c3-1 7-1 10 0M8.5 9c2.5-.8 5.5-.8 7 0" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        href: 'https://youtube.com',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
            </svg>
        ),
    },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

const ContactForm = () => {
    const [form, setForm] = useState(initialForm)
    const [status, setStatus] = useState('idle')

    const handleChange = (e) => {
        const { id, value } = e.target
        setForm(prev => ({ ...prev, [id]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('loading')

        try {
            const res = await fetch('http://localhost:4000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })

            if (!res.ok) throw new Error('Failed')

            setStatus('success')
            setForm(initialForm)
        } catch {
            setStatus('error')
        }
    }

    if (status === 'success') {
        return (
            <div className="contact-form-success">
                <p className="contact-success-line"><span className="contact-prompt">&gt;_</span> MESSAGE_SENT — OK</p>
                <p className="contact-success-line"><span className="contact-prompt">&gt;_</span> WE WILL REPLY WITHIN 24H</p>
                <button className="contact-reset-btn" onClick={() => setStatus('idle')}>
                    Send Another
                </button>
            </div>
        )
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
                <div className="contact-form-group">
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" placeholder="YOUR_NAME" value={form.name} onChange={handleChange} required />
                </div>
                <div className="contact-form-group">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="YOUR@EMAIL.COM" value={form.email} onChange={handleChange} required />
                </div>
            </div>
            <div className="contact-form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" type="text" placeholder="SUBJECT_LINE" value={form.subject} onChange={handleChange} required />
            </div>
            <div className="contact-form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="// Write your message here..." value={form.message} onChange={handleChange} required />
            </div>
            {status === 'error' && (
                <p className="contact-error">&gt;_ ERROR — Could not send. Please retry.</p>
            )}
            <button className="btn-primary contact-submit" type="submit" disabled={status === 'loading'}>
                <span>{status === 'loading' ? 'TRANSMITTING...' : 'Send Message'}</span>
            </button>
        </form>
    )
}

const Footer = () => (
    <footer id="contact" className="footer">
        <div className="footer-top">
            <div className="grid-bg" />
            <div className="container">
                <motion.div
                    className="footer-grid"
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.15 } },
                    }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                >
                    {/* Brand */}
                    <motion.div
                        className="footer-brand"
                        variants={{
                            hidden: { opacity: 0, x: -30 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
                        }}
                    >
                        <a href="#" className="nav-logo">
                            <span className="nav-logo-dot" />
                            Low Key Studio
                        </a>
                        <p className="footer-tagline">
                            Where your sound finds its true potential. Professional music production
                            for artists who refuse to compromise.
                        </p>
                        <div className="footer-socials">
                            {socials.map(s => (
                                <a
                                    key={s.name}
                                    href={s.href}
                                    className="footer-social"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.name}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>

                        <div className="footer-info">
                            <div className="footer-info-item">
                                <span className="footer-info-label">Location</span>
                                <span>123 Beat Street, Music City, MC 10101</span>
                            </div>
                            <div className="footer-info-item">
                                <span className="footer-info-label">Email</span>
                                <a href="mailto:hello@lowkeystudio.com">hello@lowkeystudio.com</a>
                            </div>
                            <div className="footer-info-item">
                                <span className="footer-info-label">Hours</span>
                                <span>Mon – Sat, 10am – 10pm</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className="footer-contact-wrap"
                        variants={{
                            hidden: { opacity: 0, x: 30 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
                        }}
                    >
                        <div className="footer-contact-header">
                            <h4 className="footer-col-title">Send a Message</h4>
                            <span className="footer-contact-tag">CONTACT.EXE</span>
                        </div>
                        <ContactForm />
                    </motion.div>
                </motion.div>
            </div>
        </div>

        <motion.div
            className="footer-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="container footer-bottom-inner">
                <p className="footer-copy">
                    © {new Date().getFullYear()} Low Key Studio. All rights reserved.
                </p>
                <p className="footer-powered">
                    Powered by <span className="footer-powered-accent">Low Key Studio</span>
                </p>
            </div>
        </motion.div>
    </footer>
)

export default Footer
