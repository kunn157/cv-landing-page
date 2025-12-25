import React from "react";
import { Mail, Github } from "lucide-react";
import { PROFILE } from "@/constants/data";
import styles from "./SocialLinks.module.css";

const SocialLinks = () => {
  return (
    <div className={styles.container}>
      <a
        href={`mailto:${PROFILE.contact.email}`}
        aria-label="Email Me"
        className={styles.link}
      >
        <Mail size={24} />
      </a>
      <a
        href="https://github.com/kunn157"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
        className={styles.link}
      >
        <Github size={24} />
      </a>
    </div>
  );
};

export default SocialLinks;
