import React from 'react';
import styles from './SectionWrapper.module.css';

interface SectionWrapperProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
    dark?: boolean;
}

const SectionWrapper = ({ id, className = '', children, dark = false }: SectionWrapperProps) => {
    // Determine simple background variants, defaults to standard behavior
    const bgClass = dark ? styles.dark : '';

    // Note: We're keeping 'section-padding' global class for consistent spacing
    // and 'container-custom' for main centering to reuse the global utility.
    // But we can also use module classes if strict isolation is desired.
    // For hybrid approach during refactor, we usually mix global utility for layout and module for component style.

    return (
        <section
            id={id}
            className={`section-padding ${bgClass} ${className}`}
        >
            <div className="container-custom">
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;
