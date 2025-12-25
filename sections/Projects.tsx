"use client";
import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ScrollAnimation from '@/components/ui/ScrollAnimation';
import { PROFILE } from '@/constants/data';
import { Github, ExternalLink, Code } from 'lucide-react';
import styles from './Projects.module.css';

const Projects = () => {
    return (
        <SectionWrapper id="projects" className={styles.projectsWrapper}>
            <div className={`container-custom`}>
                <div className={styles.header}>
                    <ScrollAnimation>
                        <span className={styles.subHeading}>Portfolio</span>
                        <h2 className={styles.heading}>Featured Projects</h2>
                    </ScrollAnimation>
                </div>

                <div className={styles.grid}>
                    {PROFILE.projects.map((project, index) => (
                        <ScrollAnimation key={index} delay={index * 150} animation="scaleIn" className="h-full">
                            <div className={styles.card}>
                                {/* Image Placeholder - Using gradients or placeholders based on topic */}
                                <div className={styles.imageContainer}>
                                    <div
                                        className={styles.placeholderImg}
                                        style={{
                                            background: `linear-gradient(45deg, #1e293b, ${index % 2 === 0 ? '#4f46e5' : '#3b82f6'})`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'rgba(255,255,255,0.1)'
                                        }}
                                    >
                                        <Code size={48} />
                                    </div>
                                </div>

                                <div className={styles.content}>
                                    <h3 className={styles.projectTitle}>{project.name}</h3>
                                    <p className={styles.projectDesc}>
                                        {/* Mock description since data.ts is simple */}
                                        A comprehensive solution built with {project.tech} to solve real-world problems.
                                    </p>

                                    <div className={styles.techStack}>
                                        {project.tech.split(',').map((t, i) => (
                                            <span key={i} className={styles.techTag}>{t.trim()}</span>
                                        ))}
                                    </div>

                                    <div className={styles.links}>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noreferrer" className={styles.link}>
                                                <Github size={18} />
                                                Code
                                            </a>
                                        )}
                                        {/* Mock Live Demo Link */}
                                        <a href="#" className={styles.link}>
                                            <ExternalLink size={18} />
                                            Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Projects;
