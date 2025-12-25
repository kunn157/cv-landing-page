"use client";
import React from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface ScrollAnimationProps {
    children: React.ReactNode;
    animation?: 'fadeInUp' | 'fadeInRight' | 'scaleIn';
    delay?: number; // in ms
    className?: string;
}

const ScrollAnimation = ({
    children,
    animation = 'fadeInUp',
    delay = 0,
    className = ''
}: ScrollAnimationProps) => {
    const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.15 });

    const getAnimationClass = () => {
        switch (animation) {
            case 'fadeInUp': return 'animate-fadeInUp';
            case 'fadeInRight': return 'animate-fadeInRight';
            case 'scaleIn': return 'animate-scaleIn';
            default: return 'animate-fadeInUp';
        }
    };

    return (
        <div
            ref={elementRef}
            className={`opacity-0 ${isVisible ? getAnimationClass() : ''} ${className}`}
            style={{ animationDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default ScrollAnimation;
