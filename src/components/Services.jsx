import React from 'react'
import { motion } from 'framer-motion'
import './Services.css'

const services = [
    {
        id: 'producing',
        icon: (
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="22" cy="22" r="20" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="22" cy="22" r="12" fill="rgba(0,240,255,0.08)" stroke="#00F0FF" strokeWidth="1" />
                <circle cx="22" cy="22" r="4" fill="#00F0FF" />
                <line x1="22" y1="10" x2="22" y2="8" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" />
                <line x1="34" y1="22" x2="36" y2="22" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" />
                <line x1="22" y1="34" x2="22" y2="36" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" />
                <line x1="10" y1="22" x2="8" y2="22" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        title: 'Producing',
        description: 'Custom beat making, arrangement, and creative direction. We craft your sonic identity from concept to final composition.',
        tags: ['Beat Creation', 'Arrangement', 'Sound Design'],
    },
    {
        id: 'recording',
        icon: (
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="16" y="6" width="12" height="22" rx="6" stroke="#FF003C" strokeWidth="1.5" />
                <path d="M9 22c0 7.18 5.82 13 13 13s13-5.82 13-13" stroke="#FF003C" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="22" y1="35" x2="22" y2="38" stroke="#FF003C" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="38" x2="28" y2="38" stroke="#FF003C" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="22" cy="15" r="2" fill="#FF003C" />
            </svg>
        ),
        title: 'Recording',
        description: 'High-end vocal and instrument tracking in our acoustically treated booth with industry-grade microphones and preamps.',
        tags: ['Vocal Tracking', 'Live Instruments', 'Acoustic Treatment'],
    },
    {
        id: 'mixing',
        icon: (
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="8" y1="14" x2="36" y2="14" stroke="#FCEE09" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="8" y1="22" x2="36" y2="22" stroke="#FCEE09" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="8" y1="30" x2="36" y2="30" stroke="#FCEE09" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="16" cy="14" r="4" fill="rgba(5,5,5,0.9)" stroke="#FCEE09" strokeWidth="1.5" />
                <circle cx="28" cy="22" r="4" fill="rgba(5,5,5,0.9)" stroke="#FCEE09" strokeWidth="1.5" />
                <circle cx="20" cy="30" r="4" fill="rgba(5,5,5,0.9)" stroke="#FCEE09" strokeWidth="1.5" />
                <circle cx="16" cy="14" r="2" fill="#FCEE09" />
                <circle cx="28" cy="22" r="2" fill="#FCEE09" />
                <circle cx="20" cy="30" r="2" fill="#FCEE09" />
            </svg>
        ),
        title: 'Mixing',
        description: 'Industry-standard balance, clarity, and sonic depth. Every element finds its perfect space in the stereo field.',
        tags: ['Stereo Imaging', 'EQ & Compression', 'FX Processing'],
    },
    {
        id: 'mastering',
        icon: (
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 28L14 20L20 24L26 14L32 18L38 10" stroke="#00FF41" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="8" y="32" width="4" height="4" rx="0" fill="#00FF41" opacity="0.4" />
                <rect x="16" y="29" width="4" height="7" rx="0" fill="#00FF41" opacity="0.6" />
                <rect x="24" y="26" width="4" height="10" rx="0" fill="#00FF41" opacity="0.8" />
                <rect x="32" y="22" width="4" height="14" rx="0" fill="#00FF41" />
            </svg>
        ),
        title: 'Mastering',
        description: 'Final polish for streaming platforms and radio-ready loudness. Your music delivered at the highest professional standard.',
        tags: ['Loudness Optimization', 'Streaming Ready', 'Radio Polish'],
    },
]

const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
}

const gridVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const ServiceCard = ({ service, index }) => (
    <motion.div
        className="service-card"
        data-index={`0${index + 1}`}
        variants={cardVariants}
    >
        <div className="service-icon-wrap">
            {service.icon}
            <div className="service-icon-glow" />
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-desc">{service.description}</p>
        <div className="service-tags">
            {service.tags.map(tag => (
                <span className="service-tag" key={tag}>{tag}</span>
            ))}
        </div>
        <div className="service-arrow">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    </motion.div>
)

const Services = () => (
    <section id="services" className="services-section">
        <div className="container">
            <motion.div
                className="services-header"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
            >
                <p className="section-label">What We Do</p>
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">
                    Everything your music needs — from raw idea to streaming-ready release.
                </p>
            </motion.div>

            <motion.div
                className="services-grid"
                variants={gridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1 }}
            >
                {services.map((service, i) => (
                    <ServiceCard key={service.id} service={service} index={i} />
                ))}
            </motion.div>
        </div>
    </section>
)

export default Services
