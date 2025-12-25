"use client";
import React, { useState, useEffect } from 'react';
import { PROFILE } from '@/constants/data';
import styles from './Header.module.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { label: 'Skills', id: 'skills' },
        { label: 'Experience', id: 'experience' },
        { label: 'Projects', id: 'projects' },
        { label: 'Education', id: 'education' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container-custom ${styles.container}`}>
                <div
                    className={styles.logo}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{ cursor: 'pointer' }}
                >
                    {/* Assuming first name as logo or initials */}
                    <span>&lt;</span> {PROFILE.name.split(' ').pop()} <span>/&gt;</span>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <div
                            key={item.id}
                            className={styles.navLink}
                            onClick={() => scrollToSection(item.id)}
                        >
                            {item.label}
                        </div>
                    ))}
                </nav>

                {/* Mobile Menu Icon could go here */}
            </div>
        </header>
    );
};

export default Header;
