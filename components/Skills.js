import styles from './Skills.module.css';

const categories = [
  {
    title: 'Frontend',
    icon: '◈',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Backend & APIs',
    icon: '◉',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Firebase', 'JWT Auth'],
  },
  {
    title: 'Tools & Workflow',
    icon: '◎',
    skills: ['Git & GitHub', 'Vercel', 'VS Code', 'Figma (basic)', 'npm / yarn', 'Chrome DevTools'],
  },
];

const marqueeItems = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS',
  'REST APIs', 'MongoDB', 'Git', 'HTML5', 'CSS3', 'Vercel',
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS',
  'REST APIs', 'MongoDB', 'Git', 'HTML5', 'CSS3', 'Vercel',
];

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <div className={styles.marqueeWrapper} aria-hidden="true">
        <div className={styles.marquee}>
          {marqueeItems.map((item, i) => (
            <span key={i} className={styles.marqueeItem}>
              {item} <span className={styles.marqueeDot}>·</span>
            </span>
          ))}
        </div>
      </div>

      <div className={styles.container}>
        <span className={styles.sectionLabel}>02 — Skills</span>
        <h2 className={styles.heading}>What I work with</h2>

        <div className={styles.grid}>
          {categories.map((cat) => (
            <div key={cat.title} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>{cat.icon}</span>
                <span className={styles.cardTitle}>{cat.title}</span>
              </div>
              <ul className={styles.list}>
                {cat.skills.map((s) => (
                  <li key={s} className={styles.listItem}>
                    <span className={styles.listDot} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
