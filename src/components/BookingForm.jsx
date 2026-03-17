import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './BookingForm.css'

const SERVICES = [
    'Producing',
    'Recording',
    'Mixing',
    'Mastering',
    'Full Production Package',
]

const initialState = {
    name: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: '',
}

const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const slideLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const slideRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut', delay: 0.15 } },
}

const featureVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const featureItem = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const BookingForm = () => {
    const [form, setForm] = useState(initialState)
    const [status, setStatus] = useState('idle')

    const handleChange = (e) => {
        const { id, value } = e.target
        setForm(prev => ({ ...prev, [id]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('submitting')

        const payload = {
            name: form.name,
            email: form.email,
            service: form.service,
            preferredDate: form.date,
            preferredTime: form.time,
            notes: form.notes,
            createdAt: new Date().toISOString(),
        }

        try {
            const response = await fetch('http://localhost:4000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (!response.ok) throw new Error('Request failed')

            setStatus('success')
            setForm(initialState)
        } catch (error) {
            console.error(error)
            setStatus('error')
        }
    }

    return (
        <section id="booking" className="booking-section">
            <div className="container">
                <div className="booking-layout">
                    {/* Left info panel */}
                    <motion.div
                        className="booking-info"
                        variants={slideLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                    >
                        <p className="section-label">Booking</p>
                        <h2 className="section-title">Book a Session</h2>
                        <p className="section-subtitle">
                            Ready to create something amazing? Fill out the form and we'll confirm
                            your session within 24 hours.
                        </p>
                        <motion.div
                            className="booking-features"
                            variants={featureVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            {[
                                { code: '01', title: 'Fast Confirmation', desc: 'Response within 24 hours guaranteed.' },
                                { code: '02', title: 'Pro Equipment', desc: 'Industry-grade mic & preamp setup.' },
                                { code: '03', title: 'Studio Location', desc: '123 Beat Street, Music City, MC 10101' },
                            ].map(f => (
                                <motion.div
                                    className="booking-feature"
                                    key={f.title}
                                    variants={featureItem}
                                >
                                    <div className="booking-feature-icon">
                                        <span className="booking-feature-code">{f.code}</span>
                                    </div>
                                    <div>
                                        <strong>{f.title}</strong>
                                        <p>{f.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Form panel */}
                    <motion.div
                        className="booking-form-wrap"
                        variants={slideRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.15 }}
                    >
                        <div className="booking-form-header">
                            <span className="booking-form-tag">INITIATE_SESSION.EXE</span>
                        </div>

                        {status === 'success' ? (
                            <div className="booking-success">
                                <div className="booking-success-icon">
                                    <span className="success-brackets">[</span>
                                    <span className="success-check">✓</span>
                                    <span className="success-brackets">]</span>
                                </div>
                                <div className="booking-success-lines">
                                    <p className="success-line"><span className="success-prompt">&gt;_</span> STATUS: OK</p>
                                    <p className="success-line"><span className="success-prompt">&gt;_</span> SESSION_BOOKED — CONFIRMED</p>
                                    <p className="success-line"><span className="success-prompt">&gt;_</span> CHECK INBOX FOR DETAILS...</p>
                                </div>
                                <button className="btn-outline" onClick={() => setStatus('idle')}>
                                    <span>New Request</span>
                                </button>
                            </div>
                        ) : (
                            <form className="booking-form" onSubmit={handleSubmit} noValidate>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">
                                            <span className="label-prefix">01//</span> Full Name
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="YOUR_NAME"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">
                                            <span className="label-prefix">02//</span> Email Address
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="YOUR@EMAIL.COM"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="service">
                                        <span className="label-prefix">03//</span> Service Module
                                    </label>
                                    <select
                                        id="service"
                                        value={form.service}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="" disabled>SELECT_SERVICE...</option>
                                        {SERVICES.map(s => (
                                            <option key={s} value={s}>{s.toUpperCase()}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="date">
                                            <span className="label-prefix">04//</span> Preferred Date
                                        </label>
                                        <input
                                            id="date"
                                            type="date"
                                            value={form.date}
                                            onChange={handleChange}
                                            min={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="time">
                                            <span className="label-prefix">05//</span> Preferred Time
                                        </label>
                                        <input
                                            id="time"
                                            type="time"
                                            value={form.time}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="notes">
                                        <span className="label-prefix">06//</span> Additional Notes
                                        <span className="optional"> [optional]</span>
                                    </label>
                                    <textarea
                                        id="notes"
                                        rows="3"
                                        placeholder="// Tell us about your project, genre, references..."
                                        value={form.notes}
                                        onChange={handleChange}
                                    />
                                </div>

                                {status === 'error' && (
                                    <p className="form-error">
                                        <span>&gt;_ ERROR:</span> Connection failed. Please retry.
                                    </p>
                                )}

                                <button
                                    className="btn-primary form-submit"
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    id="booking-submit"
                                >
                                    <span>{status === 'submitting' ? 'PROCESSING...' : 'CONFIRM BOOKING'}</span>
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default BookingForm
