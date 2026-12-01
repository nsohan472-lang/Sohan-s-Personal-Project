import {
  profile,
  stats,
  about,
  featured,
  work,
  experience,
  education,
  skills,
  certifications,
  languages,
  awards,
} from "./data";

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
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <p className="eyebrow">{profile.headline}</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="lead">{profile.tagline}</p>
          <div className="actions">
            <a className="btn primary" href="#work">See my work</a>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé
              </a>
            )}
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="container section">
          <h3 className="section-title">About</h3>
          <div className="prose">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="muted">📍 {profile.location}</p>
          </div>
        </section>

        <section id="work" className="container section">
          <h3 className="section-title">Selected work</h3>

          <article className="featured">
            <p className="award">★ {featured.award}</p>
            <h4>{featured.title}</h4>
            <p className="muted small">{featured.role}</p>
            <p>{featured.description}</p>
            <ul className="bullets">
              {featured.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <ul className="tags">
              {featured.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>

          <div className="cards">
            {work.map((w) => (
              <article key={w.title} className="card">
                <h4>{w.title}</h4>
                <p className="client">{w.client}</p>
                <p>{w.result}</p>
                <ul className="tags">
                  {w.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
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
                  <ul className="bullets">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="section-title sub">Education</h3>
          <ol className="timeline">
            {education.map((ed) => (
              <li key={ed.degree}>
                <div className="period">{ed.year}</div>
                <div>
                  <h4>{ed.degree}</h4>
                  <p className="muted">{ed.school}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="container section">
          <h3 className="section-title">Skills &amp; recognition</h3>
          <div className="skills-grid">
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
              <div>
                <h4>Certifications</h4>
                <ul className="tags">
                  {certifications.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Languages</h4>
                <p className="muted">{languages.join(" · ")}</p>
              </div>
            </div>
            <div>
              <h4>Awards</h4>
              <ul className="awards">
                {awards.map((a) => (
                  <li key={a.name}>
                    <strong>{a.name}</strong>
                    <span className="muted">{a.from}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="container section contact">
          <h3 className="section-title">Contact</h3>
          <p className="lead">
            Open to conversations about HR transformation, HR technology and product roles.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
            )}
          </div>
        </section>
      </main>

      <footer className="container footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
