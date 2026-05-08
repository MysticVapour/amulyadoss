import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/projects.js'
import './HydroCueDetail.css'
import './LiteDetail.css'

export default function LiteDetail({
  project,
  accent,
  assetBase,
  hero,
  heroPosition,
  tagline,
  meta,
  overview,
  gallery,
}) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const enc = (name) => `${assetBase}/${encodeURI(name)}`

  return (
    <main
      className="hc hc--lite"
      style={{ '--hc-blue': accent, '--hero-pos': heroPosition || 'center' }}
    >
      <section className="hc__hero">
        <div className="hc__hero-image">
          <img src={enc(hero)} alt={project.title} />
        </div>
      </section>

      <section className="hc__intro hc__container" id="overview">
        <h1 className="hc__title">{project.title}</h1>
        <span className="hc__title-rule" />
        <p className="hc__tagline">{tagline}</p>
        <div className="hc__intro-grid">
          <dl className="hc__meta">
            {meta.map((m) => (
              <div key={m.label} className="hc__meta-row">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="hc__overview">
            <span className="hc__overview-label">overview</span>
            <p>{overview}</p>
          </div>
        </div>
      </section>

      <section className="hc__band" aria-hidden="true" />

      <section className="hc__section hc__container">
        <div className="lite__gallery">
          {gallery.map((g, i) => (
            <div
              key={`${g.src}-${i}`}
              className={`lite__cell lite__cell--${g.layout}`}
            >
              <img
                src={enc(g.src)}
                alt={`${project.title} ${i + 1}`}
                loading="lazy"
                style={
                  g.objectPosition
                    ? { objectPosition: g.objectPosition }
                    : undefined
                }
              />
            </div>
          ))}
        </div>
      </section>

      <section className="hc__nextup">
        <span className="hc__nextlabel">next up</span>
        <Link className="hc__nextlink" to={`/works/${next.slug}`}>
          {next.title.toUpperCase()}
        </Link>
        <div className="hc__nextrule" aria-hidden="true">
          <span className="hc__nextrule-dot" />
        </div>
        <Link className="hc__nextcta" to="/#works">
          view all projects <span className="hc__nextcta-dot" />
        </Link>
      </section>
    </main>
  )
}
