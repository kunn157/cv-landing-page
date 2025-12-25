"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Card';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { GraduationCap, Award } from 'lucide-react';
import styles from './Education.module.css';

const Education = () => {
    return (
        <SectionWrapper id="education" className="bg-white">
            <div className={styles.grid}>
                {/* Education Column */}
                <div>
                    <ScrollAnimation>
                        <h2 className={styles.columnHeader}>
                            <GraduationCap className={styles.iconGrad} />
                            Education
                        </h2>
                    </ScrollAnimation>

                    <ScrollAnimation delay={200}>
                        <Card className={styles.schoolCard}>
                            <h3 className={styles.schoolName}>{PROFILE.education.school}</h3>
                            <p className={styles.degree}>{PROFILE.education.degree}</p>
                            <div className={styles.meta}>
                                <span className={styles.metaItem}>
                                    GPA: {PROFILE.education.gpa}
                                </span>
                                <span className={styles.metaItem}>
                                    Graduated: {PROFILE.education.graduated}
                                </span>
                            </div>
                        </Card>
                    </ScrollAnimation>
                </div>

                {/* Achievements Column */}
                <div>
                    <ScrollAnimation delay={100}>
                        <h2 className={styles.columnHeader}>
                            <Award className={styles.iconAward} />
                            Achievements
                        </h2>
                    </ScrollAnimation>

                    <div className={styles.achievementsList}>
                        {PROFILE.education.achievements.map((achievement, index) => (
                            <ScrollAnimation key={index} delay={200 + (index * 100)}>
                                <Card className={styles.achievementCard}>
                                    <div className={styles.awardIconWrapper}>
                                        <Award size={20} />
                                    </div>
                                    <p className={styles.achievementText}>{achievement}</p>
                                </Card>
                            </ScrollAnimation>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Education;
