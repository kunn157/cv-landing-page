import React from 'react';
import styles from './Card.module.css';

interface CardProps {
    className?: string; // Allow passing external classes for layout/spacing
    children: React.ReactNode;
    hover?: boolean;
}

const Card = ({ className = '', children, hover = false }: CardProps) => {
    const classes = [
        styles.card,
        hover ? styles.hover : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={classes}>
            {children}
        </div>
    );
};

export default Card;
