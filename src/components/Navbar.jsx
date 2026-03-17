import React, { useState, useEffect } from 'react'

const IG_URL = 'https://www.instagram.com/lowkey.skg/'

const InstagramIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
)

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
                        <a
                            href={IG_URL}
                            className="nav-ig-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            title="@lowkey.skg"
                        >
                            <InstagramIcon />
                            <span>@lowkey.skg</span>
                        </a>
                    </li>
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
                <a
                    href={IG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="nav-mobile-ig"
                >
                    <InstagramIcon /> @lowkey.skg
                </a>
                <a href="#booking" onClick={() => setMenuOpen(false)} style={{ color: '#00F0FF', fontWeight: 700 }}>
                    Book a Session →
                </a>
            </div>
        </nav>
    )
}

export default Navbar
