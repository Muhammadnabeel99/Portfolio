'use client';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.content}>
        <div className={`${styles.badge} animate-fadeUp delay-1`}>
          <span className={styles.dot} />
          Available for work · June 2025
        </div>

        <h1 className={`${styles.heading} animate-fadeUp delay-2`}>
          <span className={styles.nameTop}>Muhammad</span>
          <span className={styles.nameBottom}>
            Nabeel
            <span className={styles.cursor} aria-hidden="true">_</span>
          </span>
        </h1>

        <p className={`${styles.role} animate-fadeUp delay-3`}>
          Front-End Developer
          <span className={styles.slash}> / </span>
          React Specialist
        </p>

        <p className={`${styles.bio} animate-fadeUp delay-4`}>
          Final-year CS graduate building fast, accessible, and visually
          compelling web experiences. I write clean React, think in components,
          and ship things that actually work.
        </p>

        <div className={`${styles.cta} animate-fadeUp delay-5`}>
          <button
            className={styles.ctaPrimary}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View my work
          </button>
          <a
            href="https://github.com/Muhammadnabeel99"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaSecondary}
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-nabeel-a2a122354/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaSecondary}
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className={`${styles.stack} animate-fadeIn delay-6`} aria-hidden="true">
        {['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind', 'Node.js', 'Git'].map((t) => (
          <span key={t} className={styles.stackTag}>{t}</span>
        ))}
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>scroll</span>
      </div>
    </section>
  );
}
