import {
  profile,
  snapshot,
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
  traits,
} from "./data";

function Section({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section">
      <div className="container section-grid">
        <header className="section-label">
          <span className="section-index">{index}</span>
          <h2>{label}</h2>
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            {profile.name}
          </a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#traits">Approach</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Expertise</a>
            <a href="#contact">Contact</a>
          </nav>
          {profile.resume && (
            <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="kicker">
                {profile.role} · {profile.location}
              </p>
              <h1>{profile.name}</h1>
              <p className="hero-lead">{profile.tagline}</p>
              <div className="actions">
                <a className="btn btn-primary" href="#work">
                  View selected work
                </a>
                {profile.resume && (
                  <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                    Download résumé ↓
                  </a>
                )}
              </div>
            </div>

            <aside className="snapshot" aria-label="Snapshot">
              {snapshot.map((s) => (
                <div key={s.label} className="snapshot-row">
                  <span className="snapshot-label">{s.label}</span>
                  <strong>{s.value}</strong>
                  <span className="snapshot-detail">{s.detail}</span>
                </div>
              ))}
            </aside>
          </div>

          <div className="container">
            <ul className="stats">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section id="about" index="01" label="About">
          <div className="prose">
            {about.map((p, i) => (
              <p key={i} className={i === 0 ? "prose-lead" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </Section>

        <Section id="traits" index="02" label="How I think">
          <div className="prose">
            <p className="prose-lead">{traits.lead}</p>
          </div>
          <div className="cases traits">
            {traits.items.map((t) => (
              <article key={t.title} className="case">
                <h3>{t.title}</h3>
                <p className="case-text">{t.text}</p>
              </article>
            ))}
          </div>

          <h4 className="sub-label">In practice</h4>
          <ul className="qualities">
            {traits.qualities.map((q) => (
              <li key={q.title}>
                <strong>{q.title}</strong>
                <p>{q.text}</p>
                <span>{q.proof}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="work" index="03" label="Selected work">
          <article className="featured">
            <div className="featured-head">
              <span className="badge">★ {featured.award}</span>
              <h3>{featured.title}</h3>
              <p className="featured-role">{featured.role}</p>
            </div>
            <div className="featured-body">
              <p>{featured.description}</p>
              <ul className="bullets">
                {featured.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="chips">
                {featured.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="cases">
            {work.map((w) => (
              <article key={w.title} className="case">
                <div className="case-metric">
                  <strong>{w.metric}</strong>
                  <span>{w.metricLabel}</span>
                </div>
                <h3>{w.title}</h3>
                <p className="case-client">{w.client}</p>
                <p className="case-text">{w.result}</p>
                <ul className="chips">
                  {w.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" index="04" label="Experience">
          <ol className="roles">
            {experience.map((e) => (
              <li key={e.title + e.org} className="role">
                <div className="role-head">
                  <div>
                    <h3>{e.org}</h3>
                    <p className="role-title">{e.title}</p>
                  </div>
                  <span className="role-period">{e.period}</span>
                </div>
                <ul className="bullets">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h4 className="sub-label">Education</h4>
          <ul className="edu">
            {education.map((ed) => (
              <li key={ed.degree}>
                <div>
                  <strong>{ed.degree}</strong>
                  <span>{ed.school}</span>
                </div>
                <span className="role-period">{ed.year}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" index="05" label="Expertise">
          <div className="expertise">
            {skills.map((s) => (
              <div key={s.group} className="expertise-col">
                <h4 className="sub-label">{s.group}</h4>
                <ul className="plain-list">
                  {s.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="expertise expertise-secondary">
            <div className="expertise-col">
              <h4 className="sub-label">Certifications</h4>
              <ul className="plain-list">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="expertise-col">
              <h4 className="sub-label">Languages</h4>
              <ul className="plain-list">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div className="expertise-col">
              <h4 className="sub-label">Recognition</h4>
              <ul className="awards">
                {awards.map((a) => (
                  <li key={a.name}>
                    <strong>{a.name}</strong>
                    <span>{a.from}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="contact">
          <div className="container contact-inner">
            <p className="kicker kicker-light">Contact</p>
            <h2>Let&apos;s talk about your next HR transformation.</h2>
            <p className="contact-lead">
              Open to conversations about HR transformation, HR technology and product roles.
            </p>
            <div className="actions">
              <a className="btn btn-light" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="btn btn-outline-light" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </>
  );
}
