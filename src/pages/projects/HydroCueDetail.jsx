import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/projects.js'
import './HydroCueDetail.css'

const ASSET = '/projects/hydrocue'
const enc = (name) => `${ASSET}/${encodeURI(name)}`

const STEPS = [
  {
    img: 'How it works 1.png',
    title: 'Open HydroCue',
    body: 'Flip open the HydroCue Container.',
  },
  {
    img: 'How it works 2.png',
    title: 'Tear Foil Patch',
    body: 'Tear open the airtight pouch to access the patch.',
  },
  {
    img: 'How it works 3.png',
    title: 'Remove & Peel Backing',
    body: 'Take out the patch and peel off the release liner.',
  },
  {
    img: 'How it works 4.png',
    title: 'Apply to Skin & Begin Activity',
    body:
      'Press onto inner forearm for ~10 seconds to secure. Wear during workouts or daily movement.',
  },
]

const ACTIVATION = [
  {
    img: 'How it works 5.png',
    title: 'Sweat Activation',
    body: 'Patch activates as it absorbs sweat.',
  },
  {
    img: 'How it works 6.png',
    title: 'Color Response',
    body: 'Color deepens in layers as water loss increases.',
  },
  {
    img: 'How it works 7.png',
    title: 'Stay Hydrated',
    body: 'Use the visual cue to drink water as needed.',
  },
  {
    img: 'How it works 8.png',
    title: 'Remove & Discard',
    body: 'Peel off after use and apply a new patch for the next workout.',
  },
]

const VISIONS = [
  {
    title: 'Reveal',
    body:
      'Making invisible body signals visible. Transforms sweat into a clear, visual cue, helping users recognize dehydration before they feel it.',
  },
  {
    title: 'Simplify',
    body:
      'Hydration awareness without technology. What if your body could notify you in real time, without tech? HydroCue removes the need for apps, wearables, or tracking.',
  },
  {
    title: 'Integrate',
    body:
      'Seamless into everyday movement. Designed for casual gym-goers, HydroCue fits effortlessly into workouts — no behavior change, just awareness.',
  },
]

const INSIGHTS = [
  {
    img: 'Research Insights 1.jpg',
    q: 'Why a passive solution instead of an app or wearable?',
    a:
      'Most tools (apps, smart bottles, wearables) require active input or post-checking data, interrupting focus during workouts, while HydroCue instead offers a simple, non-numerical cue system for everyday awareness rather than clinical tracking.',
  },
  {
    img: 'Research Insights 2.jpg',
    q: 'Is hydration awareness even a conscious priority during exercise?',
    a:
      'Typically no, hydration is often an afterthought during activity, which is why HydroCue shifts it into a passive, always-visible layer of awareness without demanding active cognitive focus.',
  },
  {
    img: 'Research Insights 3.jpg',
    q: 'What about people who don’t sweat visibly or sweat inconsistently?',
    a:
      'HydroCue doesn’t rely on sweat volume or visible perspiration; it responds to sweat chloride concentration, translating underlying hydration changes into a consistent cue across different body responses.',
  },
]

const DESIGN_DETAIL = [
  { img: 'Design Detail 1.png', label: 'Flip open box' },
  { img: 'Design Detal 2.jpg', label: 'Instructions' },
  { img: 'Design Detail 3.png', label: 'Buy more patches & reuse box' },
]

export default function HydroCueDetail({ project }) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <main className="hc">
      <section className="hc__hero">
        <div className="hc__hero-image">
          <img src={enc('Hydro Cue Cover.png')} alt="HydroCue" />
        </div>
      </section>

      <section className="hc__intro hc__container">
        <h1 className="hc__title">HydroCue</h1>
        <span className="hc__title-rule" />
        <p className="hc__tagline">sweat-responsive hydration patch</p>
        <div className="hc__intro-grid">
          <dl className="hc__meta">
            <div className="hc__meta-row">
              <dt>type</dt>
              <dd>Solo project</dd>
            </div>
            <div className="hc__meta-row">
              <dt>duration</dt>
              <dd>5 weeks</dd>
            </div>
            <div className="hc__meta-row">
              <dt>role</dt>
              <dd>Research, Ideation, CAD, Render</dd>
            </div>
          </dl>
          <div className="hc__overview">
            <span className="hc__overview-label">overview</span>
            <p>
              This project explores a non-digital hydration reminder designed
              for active lifestyles. The solution is a sweat-responsive patch
              that changes color as the body loses water, offering a simple
              and intuitive cue to hydrate.
            </p>
            <p>
              Designed for everyday athletes and outdoor commuters, HydroCue
              brings hydration awareness into a passive, always-visible layer
              that requires no apps, wearables, or active tracking.
            </p>
          </div>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2">
          You don’t feel <em>dehydration</em> until it’s too{' '}
          <em>late</em>
        </h2>
        <p className="hc__sub">
          Dehydration = Loss of water + electrolytes (not just thirst)
        </p>
        <div className="hc__problem">
          {[
            { label: 'Sweating' },
            { label: 'Salt Loss', sub: '(Sodium and Chloride)' },
            { label: 'No Immediate Feedback' },
            { label: 'Thirst', sub: '(Too Late)' },
          ].map((item) => (
            <div key={item.label} className="hc__problem-cell">
              <div className="hc__problem-dot" />
              <div className="hc__problem-label">{item.label}</div>
              {item.sub ? (
                <div className="hc__problem-sub">{item.sub}</div>
              ) : null}
            </div>
          ))}
        </div>
        <div className="hc__bullets">
          <p>
            <span className="hc__dot" /> Thirst is a delayed signal — by the
            time you feel it, you may already be 1–2% dehydrated.
          </p>
          <p>
            <span className="hc__dot" /> This delay can lead to headaches,
            fatigue, and decreased focus.
          </p>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">Inspiration</h2>
        <p className="hc__sub hc__sub--left">
          Existing patch-based systems that translate invisible conditions
          into visible cues.
        </p>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Market <em>Research</em>
        </h2>
        <div className="hc__two-col">
          <article className="hc__card">
            <img
              className="hc__card-img"
              src={enc('Market Research1.avif')}
              alt="Gx Sweat Patch"
            />
            <div className="hc__card-body">
              <h3>Gx Sweat Patch</h3>
              <p>
                The Gatorade GX Sweat Patch measures sweat and sodium loss
                during exercise and relies on an app for analysis, but because
                insights are only available <strong>post-workout</strong> and
                depend on controlled conditions, it becomes{' '}
                <strong>inconsistent</strong>, hard to interpret in real time,
                and <strong>not reliably useful for everyday</strong>{' '}
                fast-moving workouts.
              </p>
            </div>
          </article>
          <article className="hc__card">
            <h3 className="hc__card-heading">
              Existing Research — Purdue University (2016)
            </h3>
            <p className="hc__card-lead">
              A Purdue University paper-based skin patch changes color from
              sweat to signal dehydration — but{' '}
              <strong>tracks volume, not concentration</strong>, limiting its
              accuracy. Built for athletes and military, never for everyday
              people.
            </p>
            <img
              className="hc__card-img"
              src={enc('Market Research2.avif')}
              alt="Purdue patch research"
            />
            <p className="hc__card-foot">
              Proof of concept exists at lab level since 2016. No one has
              brought it to the everyday consumer — simply, sustainably, and
              at the right price point.
            </p>
          </article>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          User <em>Research</em>
        </h2>
        <div className="hc__two-col">
          <article className="hc__card">
            <img
              className="hc__card-img"
              src={enc('User Research1.jpg')}
              alt="Everyday Gym Users"
            />
            <div className="hc__card-body">
              <h3>Everyday Gym Users</h3>
              <p>
                People who work out regularly but don’t actively track
                hydration or performance metrics are often prone to forgetting
                to hydrate during workouts and experiencing dehydration, which
                makes simple, low-effort solutions more effective than
                data-driven tools for this group.
              </p>
            </div>
          </article>
          <article className="hc__card">
            <img
              className="hc__card-img"
              src={enc('User Research2.jpg')}
              alt="Outdoor Commuters"
            />
            <div className="hc__card-body">
              <h3>Outdoor Commuters</h3>
              <p>
                People who spend long periods walking or commuting outdoors
                often don’t plan their hydration, relying on thirst instead,
                which leads to inconsistent intake and unnoticed dehydration
                throughout the day, making low-effort, passive reminders
                essential for fitting into their daily routines.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Strategic <em>vision</em>
        </h2>
        <div className="hc__three-col">
          {VISIONS.map((v) => (
            <article key={v.title} className="hc__vision">
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__section hc__container hc__ideation">
        <img
          className="hc__ideation-img"
          src={enc('Ideation Sketches.jpg')}
          alt="Ideation sketches"
        />
        <div className="hc__ideation-text">
          <h2 className="hc__h2 hc__h2--left">Ideation</h2>
          <p>
            Explored multiple formats and interaction methods to deliver a
            simple system.
          </p>
        </div>
      </section>

      <section className="hc__section hc__container hc__form">
        <div className="hc__form-text">
          <h2 className="hc__h2 hc__h2--left">
            Form <em>exploration</em>
          </h2>
          <p>
            The final direction prioritizes simplicity, speed, and ease of
            use.
          </p>
        </div>
        <img
          className="hc__form-img"
          src={enc('Form Exploration.png')}
          alt="Form exploration"
        />
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Research <em>Insights</em>
        </h2>
        <div className="hc__three-col">
          {INSIGHTS.map((i) => (
            <article key={i.q} className="hc__insight">
              <h3>{i.q}</h3>
              <img className="hc__insight-img" src={enc(i.img)} alt={i.q} />
              <p>{i.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          <em>Patch</em> Design
        </h2>
        <p className="hc__sub hc__sub--left">
          Responds to chloride concentration in sweat, not just sweat volume.
          Designed for gradual activation over a full workout (~60–90 mins).
        </p>
        <div className="hc__patch">
          {[
            {
              label: 'Baseline',
              sub: '0–20mM chloride',
              foot: 'No color change — Hydrated state',
              level: 0,
            },
            {
              label: 'Layer 1 — Early Loss',
              sub: '20–40mM chloride',
              foot: 'Light color appears — Initial fluid loss',
              level: 1,
            },
            {
              label: 'Layer 2 — Moderate Loss',
              sub: '40–60mM chloride',
              foot: '2nd ring activates — Increasing dehydration',
              level: 2,
            },
            {
              label: 'Layer 3 — High Loss',
              sub: '60–80+ mM chloride',
              foot: 'Full, dark color — Hydrate now',
              level: 3,
            },
          ].map((stage) => (
            <div key={stage.label} className="hc__patch-cell">
              <div className={`hc__patch-circle hc__patch-circle--${stage.level}`}>
                <div className="hc__patch-ring hc__patch-ring--outer" />
                <div className="hc__patch-ring hc__patch-ring--mid" />
                <div className="hc__patch-ring hc__patch-ring--inner" />
              </div>
              <div className="hc__patch-label">{stage.label}</div>
              <div className="hc__patch-sub">{stage.sub}</div>
              <div className="hc__patch-foot">{stage.foot}</div>
            </div>
          ))}
        </div>
        <ol className="hc__patch-points">
          <li>
            <strong>Protect + Preserve</strong> — Foil pouch + top film
            protect from moisture & light
          </li>
          <li>
            <strong>Control Flow</strong> — Membrane regulates sweat for
            gradual response
          </li>
          <li>
            <strong>Detect Change</strong> — Reactive strip responds to
            chloride in sweat
          </li>
          <li>
            <strong>Stay in Place</strong> — Bio-based adhesive holds through
            movement
          </li>
        </ol>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          How it <em>works</em>
        </h2>
        <div className="hc__steps">
          {STEPS.map((s) => (
            <article key={s.title} className="hc__step">
              <div className="hc__step-img">
                <img src={enc(s.img)} alt={s.title} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__section hc__container">
        <div className="hc__steps">
          {ACTIVATION.map((s) => (
            <article key={s.title} className="hc__step">
              <div className="hc__step-img">
                <img src={enc(s.img)} alt={s.title} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
        <p className="hc__steps-note">
          That’s it — nothing else to remove or block the color, as the clear
          top film remains on the patch & allows the color change to be
          visible throughout the workout.
        </p>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Design <em>detail</em>
        </h2>
        <div className="hc__three-col">
          {DESIGN_DETAIL.map((d) => (
            <article key={d.label} className="hc__detail">
              <img src={enc(d.img)} alt={d.label} />
              <h3>{d.label}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          HydroCue <em>Use Cycle</em>
        </h2>
        <img
          className="hc__cycle-img"
          src={enc('HydroCue Storyboard.png')}
          alt="HydroCue Use Cycle"
        />
      </section>

      <section className="hc__final">
        <img src={enc('LAst slide.png')} alt="HydroCue final shot" />
      </section>

      <section className="hc__section hc__container hc__nextrow">
        <span className="hc__nextlabel">next up</span>
        <Link className="hc__nextlink" to={`/works/${next.slug}`}>
          {next.title} &rarr;
        </Link>
      </section>
    </main>
  )
}
