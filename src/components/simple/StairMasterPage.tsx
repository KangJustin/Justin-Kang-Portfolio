import { stairmaster as d } from '../../data/caseStudies'
import { fmtDate } from '../../data/nav'
import { Layout, Link, Section } from './Layout'
import type { Navigate } from './Layout'
import { ClimbFigure, ClimbStrip, Crowd, RenderCompare, ResultGrids, Smoothness } from './StairMaster'

// Stair Master gets its own page instead of the shared case-study
// template: real Unity and MuJoCo renders of a recorded run, a drawing of
// every frame of it, and the test results carry the story.
export function StairMasterPage({ navigate, next }: { navigate: Navigate; next?: { href: string; title: string } }) {
  return (
    <Layout title="Stair Master" navigate={navigate} back={{ label: 'Projects', href: '/projects' }}>
      <p className="sb-meta">
        {fmtDate(d.date)} · {d.tags.join(', ')}
      </p>
      <p className="sm-award">
        <span className="sm-award__mark" aria-hidden="true">
          1
        </span>
        <span>
          1st place, Humanoids track · <span className="sb-muted">{d.event}</span>
        </span>
      </p>
      <p className="sb-lede">{d.desc}</p>

      <figure className="sm-wide sm-lead">
        <img
          src="/projects/stairmaster/unity-landing.webp"
          width={2000}
          height={1125}
          alt="The simulated Unitree G1 standing on the landing of the scanned staircase, eight more steps rising ahead of it"
          fetchPriority="high"
        />
        <figcaption className="sm-cap">On the landing after the first three steps, 6 seconds in. Rendered in Unity from a recorded run.</figcaption>
      </figure>

      <dl className="sb-dl sb-dl--specs">
        <div>
          <dt>Role</dt>
          <dd>{d.role}</dd>
        </div>
        {d.specs.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <Section title="Two renderers">
        <RenderCompare />
      </Section>

      <Section title="How it works">
        <ol className="sm-pipe">
          {d.pipeline.map((s, i) => (
            <li key={s.title}>
              {s.img && <img className="sm-pipe__img" src={s.img.src} alt={s.img.alt} loading="lazy" />}
              <span className="sm-pipe__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="sb-steps__title">{s.title}</p>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Training">
        <Crowd />
      </Section>

      <Section title="The climb">
        <ClimbStrip />
        <ClimbFigure />
      </Section>

      <Section title="Results">
        <p className="sm-intro">
          100 simulated tries per test, same corrected physics for both versions. Each dot is one try:{' '}
          <span className="sm-inline-dot" aria-hidden="true" /> made it, <span className="sm-inline-ring" aria-hidden="true" /> didn’t.
        </p>
        <ResultGrids results={d.results} />
        <p className="sm-intro sm-intro--gap">Smoother, too. Lower is better.</p>
        <Smoothness rows={d.smoothness} />
      </Section>

      <Section title="What I did">
        <ul className="sb-list-dash">
          {d.contributions.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section title="Limitations">
        <ul className="sb-list-dash">
          {d.limitations.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section title="Next">
        <p>{d.next}</p>
      </Section>

      {next && (
        <p className="sb-next">
          <span className="sb-muted">Next project</span>
          <Link href={next.href} navigate={navigate} className="sb-link-u">
            {next.title}
          </Link>
        </p>
      )}
    </Layout>
  )
}
