"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { Briefcase, Calendar } from 'lucide-react';
import styles from './Experience.module.css';

const Experience = () => {
    return (
        <SectionWrapper id="experience" className={styles.experienceWrapper}>
            <div className={`container-custom`}>
                <div className={styles.header}>
                    <ScrollAnimation>
                        <span className={styles.subHeading}>Career Path</span>
                        <h2 className={styles.heading}>Work Experience</h2>
                    </ScrollAnimation>
                </div>

                <div className={styles.timeline}>
                    {PROFILE.experience.map((exp, index) => (
                        <div key={index} className={styles.timelineItem}>
                            {/* Central Dot */}
                            <div className={styles.dot} />

                            <ScrollAnimation
                                delay={index * 200}
                                animation={index % 2 === 0 ? "fadeInRight" : "fadeInUp"}
                            >
                                <div className={styles.cardWrapper}>
                                    <div className={styles.card}>
                                        {/* Main Company Header */}
                                        <h3 className={styles.roleTitle}>
                                            {exp.company} <span className="text-secondary font-normal">|</span> {exp.role}
                                        </h3>

                                        <div className={styles.companyRow}>
                                            <div className={styles.period}>
                                                <Calendar size={14} className="inline mr-1" />
                                                {exp.period}
                                            </div>
                                        </div>

                                        {/* Projects Loop */}
                                        <div>
                                            {exp.projects.map((project, pIndex) => (
                                                <div key={pIndex} className={styles.projectBlock}>
                                                    <div className={styles.projectHeader}>
                                                        <h4 className={styles.projectTitle}>
                                                            {project.name} {project.tech && <span className="text-primary font-normal text-sm">({project.tech})</span>}
                                                        </h4>
                                                        {/* Use the specific project period if available, primarily for the FPT breakdown */}
                                                        {/* @ts-ignore: Ignoring type error temporarily until types are strict */}
                                                        {project.period && (
                                                            <span className={styles.projectMeta}>{project.period}</span>
                                                        )}
                                                    </div>

                                                    <ul className={styles.projectDetails}>
                                                        {project.details.map((detail, dIndex) => (
                                                            <li key={dIndex}>{detail}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>

                                    </div>
                                </div>
                            </ScrollAnimation>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Experience;
