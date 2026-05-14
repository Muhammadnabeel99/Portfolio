import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.sectionLabel}>01 — About</span>
          <h2 className={styles.heading}>
            I build for the<br />
            <em>web</em>, seriously.
          </h2>

          <div className={styles.avatar}>
            <div className={styles.avatarInner}>
              <span className={styles.avatarInitials}>MN</span>
            </div>
            <div className={styles.avatarRing} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.right}>
          <p className={styles.intro}>
            I'm a final-year Computer Science student at{' '}
            <strong>[Your University]</strong>, graduating in 2025. My focus is
            front-end development — building interfaces that are fast, accessible,
            and genuinely well-crafted.
          </p>

          <p className={styles.body}>
            I got into React early and never looked back. I care about the details:
            consistent spacing, meaningful animations, accessible markup, and code
            that's readable by the next developer.
          </p>

          <p className={styles.body}>
            When I'm not writing code, I'm reading about it. I follow the React
            ecosystem closely and stay current with what's happening in Next.js,
            Tailwind, and the broader JS world.
          </p>

          <div className={styles.stats}>
            {[
              { num: '10+', label: 'Projects built' },
              { num: '1yr+', label: 'React experience' },
              { num: '2025', label: 'Graduating' },
            ].map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
