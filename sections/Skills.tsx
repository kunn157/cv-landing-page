"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { Layers, Server, Terminal, Wrench } from 'lucide-react';
import styles from './Skills.module.css';

// Helper to estimate percentage based on index for demo purposes
// In a real app, this should be in the data model.
const getPercentage = (index: number) => {
    const base = 95;
    return Math.max(70, base - (index * 5));
};

const Skills = () => {
    // Grouping skills for layout
    const skillCategories = [
        { title: 'Frontend Development', icon: Layers, skills: PROFILE.skills.frontend },
        { title: 'Backend Development', icon: Server, skills: PROFILE.skills.backend },
        { title: 'DevOps & Tools', icon: Terminal, skills: [...PROFILE.skills.softSkills, "Git/CI/CD"] }, // Mingling soft skills here for demo balance or use separate
        // Note: The original data structure was just arrays of strings. 
        // We are adapting it to the visual design.
    ];

    return (
        <SectionWrapper id="skills" className={styles.skillsWrapper}>
            <div className={`container-custom`}>
                <div className={styles.header}>
                    <ScrollAnimation>
                        <span className={styles.subHeading}>My Expertise</span>
                        <h2 className={styles.heading}>Technical Skills</h2>
                    </ScrollAnimation>
                </div>

                <div className={styles.grid}>
                    {skillCategories.map((category, catIndex) => (
                        <ScrollAnimation key={catIndex} delay={catIndex * 150} animation="scaleIn">
                            <div className={styles.skillCard}>
                                <h3 className={styles.categoryTitle}>
                                    <category.icon size={24} className="text-secondary" />
                                    {category.title}
                                </h3>

                                <div className={styles.skillList}>
                                    {category.skills.slice(0, 4).map((skill, index) => {
                                        const percent = getPercentage(index);
                                        return (
                                            <div key={index} className={styles.skillItem}>
                                                <div className={styles.skillInfo}>
                                                    <span className={styles.skillName}>{skill}</span>
                                                    <span className={styles.skillPercent}>{percent}%</span>
                                                </div>
                                                <div className={styles.progressBarBg}>
                                                    <div
                                                        className={styles.progressBarFill}
                                                        style={{ width: `${percent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Skills;
