import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Active section detection
            const sections = ['design', 'projects', 'experience', 'education'];

            // Trigger point: When the section hits the top 1/3 of the viewport
            // This means we are "looking at it"
            const scrollPosition = window.scrollY + (window.innerHeight / 3);

            let current = '';

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    // If we have scrolled past the top of this section (minus a small buffer), it's the current candidate
                    // Since we iterate in order, the last one strictly matching this becomes the 'active' one.
                    if (element.offsetTop <= scrollPosition) {
                        current = section;
                    }
                }
            }

            if (current) {
                setActiveSection(current);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        document.body.style.overflow = 'auto';
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-inner">
                <a href="#" className="logo">Portfolio.</a>

                <nav className="nav-desktop">
                    <ul className="nav-list">
                        {['Diseño', 'Desarrollo', 'Experiencia', 'Educación'].map((item) => {
                            // Map Spanish names to English section IDs
                            const idMap = {
                                'Diseño': 'design',
                                'Desarrollo': 'projects',
                                'Experiencia': 'experience',
                                'Educación': 'education'
                            };
                            const sectionId = idMap[item];
                            return (
                                <li key={sectionId}>
                                    <a
                                        href={`#${sectionId}`}
                                        className={`nav-link ${activeSection === sectionId ? 'active' : ''}`}
                                        onClick={(e) => {
                                            setActiveSection(sectionId);
                                            // Optional: Smooth scroll behavior is usually handled by CSS 'scroll-behavior: smooth'
                                            // but we can ensure it updates state immediately.
                                        }}
                                    >
                                        {item}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="header-actions">
                    <ThemeToggle />

                    <button
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle menu"
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>

                <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                    <ul className="mobile-nav-list">
                        {['Diseño', 'Desarrollo', 'Experiencia', 'Educación', 'Contacto'].map((item) => {
                            const idMap = {
                                'Diseño': 'design',
                                'Desarrollo': 'projects',
                                'Experiencia': 'experience',
                                'Educación': 'education',
                                'Contacto': 'contact'
                            };
                            const sectionId = idMap[item];
                            return (
                                <li key={item}>
                                    <a
                                        href={`#${sectionId}`}
                                        className="heading-md mobile-link"
                                        onClick={closeMobileMenu}
                                    >
                                        {item}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </header>
    )
}
