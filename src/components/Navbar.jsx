import React, { useState, useEffect } from 'react'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const links = [
        { label: 'Services', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Booking', href: '#booking' },
        { label: 'Contact', href: '#contact' },
    ]

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <a href="#" className="nav-logo">
                    <span className="nav-logo-dot" />
                    Low Key Studio
                </a>
                <ul className="nav-links">
                    {links.map(l => (
                        <li key={l.label}><a href={l.href}>{l.label}</a></li>
                    ))}
                    <li>
                        <a href="#booking" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.8rem' }}>
                            <span>Book a Session</span>
                        </a>
                    </li>
                </ul>
                <button
                    className="nav-hamburger"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Toggle menu"
                >
                    <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
                    <span style={{ opacity: menuOpen ? 0 : 1 }} />
                    <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
                </button>
            </div>
            <div className={`nav-mobile ${menuOpen ? 'open' : ''}`}>
                {links.map(l => (
                    <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
                ))}
                    <a href="#booking" onClick={() => setMenuOpen(false)} style={{ color: '#00F0FF', fontWeight: 700 }}>
                        Book a Session →
                    </a>
            </div>
        </nav>
    )
}

export default Navbar
