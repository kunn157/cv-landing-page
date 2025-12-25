"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { Mail, MapPin, Send } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <SectionWrapper id="contact" className={styles.contactWrapper}>
            <div className={`container-custom`}>
                <div className={styles.header}>
                    <ScrollAnimation>
                        <span className={styles.subHeading}>Get in Touch</span>
                        <h2 className={styles.heading}>Contact Me</h2>
                    </ScrollAnimation>
                </div>

                <div className={styles.container}>
                    {/* Left Column: Info */}
                    <ScrollAnimation animation="fadeInRight">
                        <div className={styles.infoColumn}>
                            <div>
                                <h3 className={styles.infoTitle}>Let's talk about everything!</h3>
                                <p className={styles.infoText}>
                                    Don't like forms? Send me an email. 👋 <br />
                                    I am available for freelance work and full-time opportunities.
                                </p>
                            </div>

                            <a href={`mailto:${PROFILE.contact.email}`} className={styles.contactItem}>
                                <div className={styles.iconBox}>
                                    <Mail size={20} />
                                </div>
                                <span className={styles.contactValue}>{PROFILE.contact.email}</span>
                            </a>

                            <div className={styles.contactItem}>
                                <div className={styles.iconBox}>
                                    <MapPin size={20} />
                                </div>
                                <span className={styles.contactValue}>{PROFILE.location}</span>
                            </div>
                        </div>
                    </ScrollAnimation>

                    {/* Right Column: Form */}
                    <ScrollAnimation animation="fadeInUp" delay={200}>
                        <form className={styles.formColumn} onSubmit={(e) => e.preventDefault()}>
                            <div className={styles.formGroup}>
                                <div className={styles.row}>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Name</label>
                                        <input type="text" placeholder="John Doe" className={styles.input} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Email</label>
                                        <input type="email" placeholder="john@example.com" className={styles.input} />
                                    </div>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Subject</label>
                                    <input type="text" placeholder="Project Inquiry" className={styles.input} />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Message</label>
                                    <textarea placeholder="Tell me about your project..." className={styles.textarea}></textarea>
                                </div>

                                <button type="submit" className={styles.submitBtn}>
                                    <Send size={18} />
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </ScrollAnimation>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
