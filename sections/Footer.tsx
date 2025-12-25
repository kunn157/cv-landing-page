import React from 'react';
import { PROFILE } from '@/constants/data';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container-custom ${styles.content}`}>
                <p className={styles.copyright}>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
                <p className={styles.stack}>
                    Built with React, Next.js, and vanilla CSS.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
