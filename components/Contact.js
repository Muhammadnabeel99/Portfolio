import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <span className={styles.sectionLabel}>04 — Contact</span>

        <div className={styles.bigText}>
          Let&apos;s work<br />
          <span className={styles.bigTextAccent}>together</span>
          <span className={styles.period}>.</span>
        </div>

        <p className={styles.sub}>
          I&apos;m actively looking for front-end / full-stack roles. If you have
          an opportunity, want to collaborate, or just want to say hello —
          my inbox is open.
        </p>

        <div className={styles.actions}>
          <a
            href="mailto:your.email@gmail.com"
            className={styles.emailBtn}
          >
            your.email@gmail.com ↗
          </a>
        </div>

        <div className={styles.socials}>
          {[
            { label: 'GitHub', href: 'https://github.com/Muhammadnabeel99' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-nabeel-a2a122354/' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>

      <footer className={styles.footer}>
        <span className={styles.footerLeft}>
          © 2025 Muhammad Nabeel
        </span>
        <span className={styles.footerRight}>
          Built with Next.js · Deployed on Vercel
        </span>
      </footer>
    </section>
  );
}
