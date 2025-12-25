"use client";
import React from 'react';
import Image from 'next/image';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.heroWrapper}>
            <div className={`container-custom ${styles.container}`}>
                {/* Text Content */}
                <div className={styles.content}>
                    <ScrollAnimation delay={100}>
                        <div className={styles.badge}>
                            Available for hire
                        </div>
                    </ScrollAnimation>

                    <ScrollAnimation delay={200}>
                        <h1 className={styles.greeting}>
                            Hi, I'm <span className={styles.nameHighlight}>{PROFILE.name}</span>
                        </h1>
                        <p className={styles.jobTitle}>{PROFILE.jobTitle}</p>
                    </ScrollAnimation>

                    <ScrollAnimation delay={300}>
                        <p className={styles.description}>
                            Building scalable web applications with modern technologies. I am a passionate
                            software engineer with expertise in the React ecosystem. I love solving
                            complex problems and optimizing performance.
                        </p>
                    </ScrollAnimation>

                    <ScrollAnimation delay={400}>
                        <div className={styles.ctaGroup}>
                            <button className={styles.primaryBtn} onClick={() => {
                                const projectsSection = document.getElementById('projects');
                                projectsSection?.scrollIntoView({ behavior: 'smooth' });
                            }}>
                                View My Work
                            </button>

                            <button className={styles.contactBtn} onClick={() => {
                                const contactSection = document.getElementById('contact');
                                contactSection?.scrollIntoView({ behavior: 'smooth' });
                            }}>
                                Contact Me
                            </button>
                        </div>
                    </ScrollAnimation>

                    <ScrollAnimation delay={500}>
                        <div className={styles.socials}>
                            <a href="https://github.com/kunn157" target="_blank" rel="noreferrer" aria-label="GitHub">
                                <Github className={styles.socialIcon} size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/hi%E1%BA%BFu-nguy%E1%BB%85n-731983286/" aria-label="LinkedIn">
                                <Linkedin className={styles.socialIcon} size={24} />
                            </a>
                            <a href={`mailto:${PROFILE.contact.email}`} aria-label="Email">
                                <Mail className={styles.socialIcon} size={24} />
                            </a>
                        </div>
                    </ScrollAnimation>
                </div>

                {/* Profile Image / Circle */}
                <ScrollAnimation delay={600} animation="scaleIn" className={styles.imageWrapper}>
                    <div className={styles.imageCircle}>
                        {/* Placeholder for now. Replace src with actual profile image if available */}
                        <Image
                            src={PROFILE.avatar}
                            alt="Profile"
                            width={400}
                            height={400}
                            className={styles.placeholderImg}
                            priority
                        />
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
};

export default Hero;
