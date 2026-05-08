import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/projects.js'
import './HydroCueDetail.css'
import './SlowReturnDetail.css'

const ASSET = '/projects/slowreturn'
const enc = (name) => `${ASSET}/${encodeURI(name)}`

const ABOUT_CARDS = [
  {
    img: 'aboutnendo1.webp',
    title: 'Design Method',
    body:
      'Designs begin with familiar daily behaviors, then simplify form and interaction until only the essential remains.',
    fit: 'cover',
  },
  {
    img: 'aboutnendo2.avif',
    title: 'Design Philosophy',
    body:
      'Subtle shifts in form and interaction create quiet, intuitive moments that feel natural and calming.',
    fit: 'contain',
  },
  {
    img: 'aboutnendo3.png',
    title: 'Form & Material',
    body:
      'Minimal seams, soft forms, and matte surfaces support a discreet and tactile interaction experience.',
    fit: 'cover',
  },
]

const PRODUCTS = [
  { img: 'aboutnendo6.jpg', alt: 'nendo three sculpture' },
  { img: 'aboutnendo4.png', alt: 'nendo pebble case' },
  { img: 'aboutnendo5.jpg', alt: 'nendo cosmetics line' },
  { img: 'aboutnendo7.jpg', alt: 'nendo stacked bowls' },
]

const SLEEP_IMGS = [
  { img: 'sleep&nendo1.jpg', alt: 'Person hiding face under covers' },
  { img: 'sleep&nendo2.jpg', alt: 'Man unable to sleep at night' },
  { img: 'sleep&nendo3.png', alt: 'Woman awake holding head' },
]

const ATTRIBUTES = [
  {
    title: 'Tactile',
    body:
      'Designed to be held, squeezed, or traced so stress can leave through the hands.',
  },
  {
    title: 'Intuitive',
    body:
      'Simple cues and rhythms that can be understood at a glance, even when tired.',
  },
  {
    title: 'Discreet',
    body:
      'Quiet forms and behaviors that sit comfortably on a bedside table without visual noise.',
  },
]

const COLLECTION = [
  {
    img: 'Collection Overview 1.png',
    name: 'Echo',
    body:
      "Echo is a wearable pendant that tracks sound and motion to map the day's stress, then sends that pattern to the collection to shape how the other devices respond at night.",
  },
  {
    img: 'Collection Overview 2.png',
    name: 'Pulse',
    body:
      "Pulse is a handheld biofeedback object that responds to your breathing and Echo's stress pattern, easing from a higher-tension rhythm into a slower resting beat to guide your body into calm before sleep.",
  },
  {
    img: 'Collection overview 3.png',
    name: 'Lume',
    body:
      'Lume is a bedside light that syncs with your breathing and the stress pattern from Echo and Pulse, softening and slowing its glow to cue your body to settle and drift into sleep.',
  },
  {
    img: 'Collection Overview 4.png',
    name: 'Drift',
    body:
      'Drift is a small bedside companion that invites slow, circular touch in the dark, turning midnight restlessness into a quiet tactile meditation that guides you back to sleep.',
  },
]

const LOOP = [
  { label: 'Day' },
  { label: 'Before bed' },
  { label: 'While falling asleep' },
  { label: 'Midnight' },
]

export default function SlowReturnDetail({ project }) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <main className="hc sr" style={{ '--hc-blue': '#03698d' }}>
      <section className="hc__hero">
        <div className="hc__hero-image">
          <img
            src={enc('Copy of Device close .23.png')}
            alt="Slow Return"
          />
        </div>
      </section>

      <section className="hc__intro hc__container" id="overview">
        <h1 className="hc__title">Slow Return</h1>
        <span className="hc__title-rule" />
        <p className="hc__tagline">
          a sleep collection inspired by nendo&rsquo;s design language
        </p>
        <div className="hc__intro-grid">
          <dl className="hc__meta">
            <div className="hc__meta-row">
              <dt>type</dt>
              <dd>Solo project</dd>
            </div>
            <div className="hc__meta-row">
              <dt>duration</dt>
              <dd>4 weeks</dd>
            </div>
            <div className="hc__meta-row">
              <dt>role</dt>
              <dd>Research, Ideation, CAD, Render</dd>
            </div>
          </dl>
          <div className="hc__overview">
            <span className="hc__overview-label">overview</span>
            <p>
              This project explores a sleep collection designed to help users
              transition from stress to rest through quiet rituals. Inspired
              by Nendo&rsquo;s minimal design language, Slow Return uses
              touch, light, and subtle interaction to support a calmer
              bedtime experience.
            </p>
          </div>
        </div>
      </section>

      <section className="hc__band" aria-hidden="true" />

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          About <em>nendo</em>
        </h2>
        <div className="sr__about-row">
          {ABOUT_CARDS.map((c) => (
            <article key={c.title} className="sr__about-card">
              <div className="sr__about-frame">
                <img
                  src={enc(c.img)}
                  alt={c.title}
                  style={{ objectFit: c.fit }}
                />
              </div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>

        <div className="sr__products">
          <h3 className="sr__products-label">Products.</h3>
          <div className="sr__products-grid">
            {PRODUCTS.map((p) => (
              <div key={p.img} className="sr__product-cell">
                <img src={enc(p.img)} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          <em>Sleep</em> &amp; nendo
        </h2>
        <div className="sr__sleep-text">
          <p>
            Sleep is built through small rituals, yet many products add noise
            through screens, alerts, and visual clutter. This creates space
            for a calmer collection that supports rest through touch, light,
            and quiet interaction.
          </p>
          <p>
            With nendo&rsquo;s minimal and behavior-driven design language, a
            sleep collection becomes a natural extension of the studio&rsquo;s
            approach to everyday objects.
          </p>
        </div>
        <div className="sr__sleep-imgs">
          {SLEEP_IMGS.map((s) => (
            <img key={s.img} src={enc(s.img)} alt={s.alt} />
          ))}
        </div>
      </section>

      <section className="hc__section hc__container hc__ideation">
        <div className="hc__ideation-text">
          <h2 className="hc__h2 hc__h2--left">Ideation</h2>
          <p>
            Bringing the next step into sketches, I explored different use
            cases and highlighted elements to integrate into final design.
          </p>
        </div>
        <img
          className="hc__ideation-img"
          src={enc('ideationformsleepnendo.png')}
          alt="Ideation sketches"
        />
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Form <em>Exploration</em>
        </h2>
        <p className="hc__sub hc__sub--left">
          Combining these elements, I tested various dimensions, weights, and
          forms through 3D prototyping &mdash; clay models &amp; 3D prints.
        </p>
        <div className="sr__form-grid">
          <img
            className="sr__form-clay"
            src={enc('Ideation form.jpg')}
            alt="Clay prototypes"
          />
          <figure className="sr__form-final">
            <img
              src={enc('Copy of Device close .29.png')}
              alt="Final forms"
            />
            <figcaption>Final forms</figcaption>
          </figure>
        </div>
      </section>

      <section className="hc__section hc__container sr__concept1">
        <div className="sr__concept1-quote">
          <h2 className="sr__concept1-h2">
            A collection of quiet bedside objects, designed to translate
            stress into simple rituals that help the body unwind and drift
            into restorative sleep.
          </h2>
        </div>
        <div className="sr__concept1-right">
          <div className="sr__concept1-image">
            <img
              src={enc('Collection Overview 2.png')}
              alt="Bedside object in hand"
            />
          </div>
          <dl className="sr__attributes">
            {ATTRIBUTES.map((a) => (
              <div key={a.title} className="sr__attribute">
                <dt>{a.title}</dt>
                <dd>{a.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="hc__section hc__container sr__concept2">
        <h2 className="hc__h2 hc__h2--left sr__concept2-title">
          Four companions. <em>One dialogue with the body</em>
        </h2>
        <img
          className="sr__concept2-img"
          src={enc('Copy of Device close .30.png')}
          alt="Four companions"
        />
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">Storyboard</h2>
        <div className="sr__story">
          <p className="sr__story-text">
            A collection of products built on a closed-loop approach: observe
            existing behaviors, intervene through thoughtful design and
            sustain lasting change.
          </p>
          <div className="sr__loop" aria-label="Closed-loop diagram">
            {LOOP.map((n, i) => (
              <div
                key={n.label}
                className={`sr__loop-node sr__loop-node--${i}`}
              >
                {n.label}
              </div>
            ))}
            <svg
              className="sr__loop-arrows"
              viewBox="0 0 900 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="srArrow"
                  markerWidth="9"
                  markerHeight="9"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 z" fill="#444" />
                </marker>
              </defs>
              <path
                d="M 430 60 A 420 200 0 0 0 50 245"
                fill="none"
                stroke="#444"
                strokeWidth="1.5"
                markerEnd="url(#srArrow)"
              />
              <path
                d="M 50 255 A 420 200 0 0 0 430 440"
                fill="none"
                stroke="#444"
                strokeWidth="1.5"
                markerEnd="url(#srArrow)"
              />
              <path
                d="M 470 440 A 420 200 0 0 0 850 255"
                fill="none"
                stroke="#444"
                strokeWidth="1.5"
                markerEnd="url(#srArrow)"
              />
              <path
                d="M 850 245 A 420 200 0 0 0 470 60"
                fill="none"
                stroke="#444"
                strokeWidth="1.5"
                markerEnd="url(#srArrow)"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Collection <em>Overview</em>
        </h2>
        <div className="sr__overview-grid">
          {COLLECTION.map((c) => (
            <article key={c.name} className="sr__overview-card">
              <div className="sr__overview-frame">
                <img src={enc(c.img)} alt={c.name} />
              </div>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__final">
        <img src={enc('Last slide.png')} alt="Slow Return on bedside" />
        <span className="hc__final-credit">
          Generated with Google&rsquo;s Gemini, Edited with Adobe Photoshop
        </span>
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
