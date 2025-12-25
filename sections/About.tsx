"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import styles from './About.module.css';

const About = () => {
    return (
        <SectionWrapper id="about" className="bg-white">
            <div className={styles.grid}>
                <div className={styles.headingWrapper}>
                    <ScrollAnimation animation="fadeInRight">
                        <h2 className={styles.heading}>
                            About Me
                        </h2>
                    </ScrollAnimation>
                </div>

                <div className={styles.contentWrapper}>
                    <ScrollAnimation delay={200}>
                        <p className={styles.text}>
                            {PROFILE.about}
                        </p>
                    </ScrollAnimation>

                    <div className={styles.objectives}>
                        <ScrollAnimation delay={300}>
                            <h3 className={styles.subHeading}>Career Objectives</h3>
                        </ScrollAnimation>
                        <div className={styles.objectivesGrid}>
                            <ScrollAnimation delay={400} animation="scaleIn">
                                <div className={styles.objectiveCard}>
                                    <span className={styles.objectiveLabel}>Short-term</span>
                                    <p className={styles.objectiveText}>{PROFILE.careerObjectives.shortTerm}</p>
                                </div>
                            </ScrollAnimation>
                            <ScrollAnimation delay={500} animation="scaleIn">
                                <div className={styles.objectiveCard}>
                                    <span className={styles.objectiveLabel}>Long-term</span>
                                    <p className={styles.objectiveText}>{PROFILE.careerObjectives.longTerm}</p>
                                </div>
                            </ScrollAnimation>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default About;
