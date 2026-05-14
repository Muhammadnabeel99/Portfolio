import styles from './Projects.module.css';

const projects = [
  {
    num: '01',
    title: 'Task Manager Pro',
    desc: 'A full-stack productivity app with drag-and-drop task boards, user authentication, and real-time updates. Built to solve my own frustrations with existing tools.',
    stack: ['React', 'Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/Muhammadnabeel99',
    live: '#',
    featured: true,
  },
  {
    num: '02',
    title: 'Weather Dashboard',
    desc: 'A clean weather app consuming the OpenWeatherMap API. Shows 7-day forecasts, hourly breakdowns, and location search with a polished UI.',
    stack: ['React', 'REST API', 'CSS Modules'],
    github: 'https://github.com/Muhammadnabeel99',
    live: '#',
    featured: false,
  },
  {
    num: '03',
    title: 'E-Commerce UI',
    desc: 'A pixel-perfect front-end clone of a modern e-commerce platform with product filtering, cart state management, and responsive layouts.',
    stack: ['React', 'Context API', 'Tailwind CSS'],
    github: 'https://github.com/Muhammadnabeel99',
    live: '#',
    featured: false,
  },
  {
    num: '04',
    title: 'Portfolio Website',
    desc: 'This very site. Built with Next.js for performance, deployed on Vercel. Fully responsive with custom animations and no component library dependencies.',
    stack: ['Next.js', 'CSS Modules', 'Vercel'],
    github: 'https://github.com/Muhammadnabeel99',
    live: '#',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <span className={styles.sectionLabel}>03 — Projects</span>
        <h2 className={styles.heading}>Things I've built</h2>

        <div className={styles.list}>
          {projects.map((p) => (
            <div key={p.num} className={`${styles.project} ${p.featured ? styles.featured : ''}`}>
              <div className={styles.projectNum}>{p.num}</div>

              <div className={styles.projectContent}>
                <div className={styles.projectTop}>
                  <h3 className={styles.projectTitle}>{p.title}</h3>
                  {p.featured && <span className={styles.featuredBadge}>Featured</span>}
                </div>
                <p className={styles.projectDesc}>{p.desc}</p>
                <div className={styles.projectStack}>
                  {p.stack.map((s) => (
                    <span key={s} className={styles.stackItem}>{s}</span>
                  ))}
                </div>
              </div>

              <div className={styles.projectLinks}>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  Code ↗
                </a>
                {p.live !== '#' && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.moreWrap}>
          <a
            href="https://github.com/Muhammadnabeel99"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moreBtn}
          >
            All projects on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
