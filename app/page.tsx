import { profile, about, skills, projects, experience } from "./data";

export default function Home() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="logo">{initials}</a>
          <nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="lead">{profile.tagline}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn" href="#contact">Get in touch</a>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
            )}
          </div>
        </section>

        <section id="about" className="container section">
          <h3 className="section-title">About</h3>
          <div className="about-grid">
            <div>
              {about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="muted">📍 {profile.location}</p>
            </div>
            <div className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <h4>{s.group}</h4>
                  <ul className="tags">
                    {s.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="container section">
          <h3 className="section-title">Projects</h3>
          <div className="cards">
            {projects.map((p) => (
              <article key={p.title} className="card">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="container section">
          <h3 className="section-title">Experience</h3>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title + e.org}>
                <div className="period">{e.period}</div>
                <div>
                  <h4>
                    {e.title} <span className="muted">· {e.org}</span>
                  </h4>
                  <p>{e.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="container section contact">
          <h3 className="section-title">Contact</h3>
          <p className="lead">
            I&apos;m always happy to talk about new projects, opportunities or ideas.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="container footer">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js, deployed on Vercel.
      </footer>
    </>
  );
}
