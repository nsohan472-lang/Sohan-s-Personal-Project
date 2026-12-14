import {
  profile,
  stats,
  featured,
  work,
  experience,
  education,
  awards,
  traits,
} from "./data";

function Eyebrow({ children, tone = "" }: { children: React.ReactNode; tone?: string }) {
  return <p className={`eyebrow ${tone}`}>{children}</p>;
}

export default function Home() {
  const [curious, rebel] = traits.items;

  return (
    <>
      <header className="nav">
        <nav className="wrap nav-inner">
          <a href="#top" className="brand">
            {profile.name}
            <span className="dot">.</span>
          </a>
          <div className="nav-links">
            <a href="#approach">Approach</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          {profile.resume && (
            <a className="pill pill-dark" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé ↓
            </a>
          )}
        </nav>
      </header>

      <main>
        <section id="top" className="wrap hero">
          <Eyebrow>HR Tech &amp; Transformation · {profile.location}</Eyebrow>
          <h1>
            {profile.heroLead} <span className="accent">{profile.heroAccent}</span>
          </h1>
          <p className="hero-lead">{profile.tagline}</p>
          <div className="actions">
            <a className="pill pill-accent pill-lg" href="#work">See the work</a>
            <a className="pill pill-outline pill-lg" href="#contact">Get in touch</a>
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

        <section id="approach" className="band-dark">
          <div className="wrap section">
            <Eyebrow tone="eyebrow-warm">01 · How I think</Eyebrow>
            <h2 className="statement">{traits.lead}</h2>
            <div className="trait-grid">
              <article className="trait trait-dark">
                <p className="trait-tag">? / {curious.title}</p>
                <p>{curious.text}</p>
              </article>
              <article className="trait trait-accent">
                <p className="trait-tag">! / {rebel.title}</p>
                <p>{rebel.text}</p>
              </article>
            </div>
            <Eyebrow tone="eyebrow-dim">In practice</Eyebrow>
            <ul className="qualities">
              {traits.qualities.map((q) => (
                <li key={q.title}>
                  <strong>{q.title}</strong>
                  <p>{q.text}</p>
                  <span>{q.proof}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="wrap section">
          <Eyebrow>02 · Selected work</Eyebrow>
          <article className="featured">
            <div>
              <span className="badge">★ {featured.award}</span>
              <h3>{featured.title}</h3>
              <p className="muted">{featured.role}</p>
            </div>
            <div>
              <p className="featured-desc">{featured.description}</p>
              <ul className="bullets">
                {featured.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
          <div className="cases">
            {work.map((w) => (
              <article key={w.title} className="case">
                <strong className="case-metric">{w.metric}</strong>
                <span className="muted small">{w.metricLabel}</span>
                <h3>{w.title}</h3>
                <span className="muted small">{w.client}</span>
                <p className="case-text">{w.result}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="rule-top">
          <div className="wrap section">
            <Eyebrow>03 · Experience</Eyebrow>
            <ol className="roles">
              {experience.map((e) => (
                <li key={e.title + e.org}>
                  <strong>{e.org}</strong>
                  <span className="role-title">{e.title}</span>
                  <span className="muted small nums">{e.period}</span>
                </li>
              ))}
            </ol>

            <div className="extras">
              <div>
                <Eyebrow>Education</Eyebrow>
                <ul className="mini">
                  {education.map((ed) => (
                    <li key={ed.degree}>
                      <strong>{ed.degree}</strong>
                      <span className="muted small">{ed.school} · {ed.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Eyebrow>Recognition</Eyebrow>
                <ul className="mini">
                  {awards.map((a) => (
                    <li key={a.name}>
                      <strong>{a.name}</strong>
                      <span className="muted small">{a.from}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="band-accent">
          <div className="wrap section contact">
            <h2>Got a process that needs questioning?</h2>
            <div className="actions">
              <a className="pill pill-dark pill-lg" href={`mailto:${profile.email}`}>Email me</a>
              <a className="pill pill-outline pill-lg" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </footer>
    </>
  );
}
