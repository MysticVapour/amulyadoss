import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/projects.js'
import './HydroCueDetail.css'
import './BedtimeBettyDetail.css'

const ASSET = '/projects/bedtime'
const enc = (name) => `${ASSET}/${encodeURI(name)}`

const VISIONS = [
  {
    title: 'Deepen',
    body:
      'Strengthens family connection by supporting intentional parental presence and meaningful nightly rituals — not just storytelling, but trust-building.',
  },
  {
    title: 'Differentiate',
    body:
      'Redefines bedtime technology through co-creation and emotional reflection, rather than passive, pre-recorded content.',
  },
  {
    title: 'Grow',
    body:
      "Supports children's emotional and storytelling development by encouraging reflection, imagination, and confidence in expressing their daily experiences.",
  },
]

const MARKET = [
  {
    img: 'MarketResearch1.avif',
    name: 'Yoto',
    body:
      'Kids independently play audio by inserting physical story cards, while parents manage and schedule content through the companion app.',
  },
  {
    img: 'MarketResearch2.jpg',
    name: 'Tonies',
    body:
      'Kids place figurines on top to instantly play stories or songs, while parents manage content through the companion app.',
  },
  {
    img: 'MarketResearch3.avif',
    name: 'Lunii',
    body:
      'Kids create and play screen-free audio stories with onboard controls, while parents add and manage content through the app.',
  },
  {
    img: 'MarketResearch4.avif',
    name: 'StoryPod',
    body:
      'Kids place story tokens on the speaker to instantly play audio, while parents use the app to add, control, and customize content.',
  },
]

const INSIGHTS = [
  {
    img: 'userresearchinsights1.png',
    q: 'Why a block input?',
    a: 'Easier for kids to recognize, hold, and use.',
  },
  {
    custom: 'choices',
    q: 'Why only 2 inputs?',
    a:
      'Reduced cognitive load, helps young children make decisions without feeling overwhelmed.',
  },
  {
    img: 'userresearchinsights2.png',
    q: 'Why an app?',
    a:
      'An app gives parents a simple, familiar way to manage stories and settings without adding another object they need to keep track of.',
  },
  {
    img: 'userresearchinsights3.png',
    q: 'Why audio stories?',
    a: 'Audio builds vocabulary, comprehension, and storytelling skills.',
  },
]

const HOWWORKS = [
  {
    img: 'how it works 1.jpg',
    title: 'Share an Emotion',
    body: 'Child inputs how they felt during the day.',
  },
  {
    img: 'how it works 2.png',
    title: 'Describe a Challenge',
    body: 'Child adds something that happened that day.',
  },
  {
    img: 'how it works 3.png',
    title: 'Place on the Stand',
    body: 'The device reads the inputs and prepares the story.',
  },
  {
    img: 'How it works 4.png',
    title: 'Choose a Moral',
    body: 'Parent selects the theme (courage, patience, sharing) in the app.',
  },
]

export default function BedtimeBettyDetail({ project }) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <main className="hc bb" style={{ '--hc-blue': '#6a8ac3' }}>
      <section className="hc__hero">
        <div className="hc__hero-image">
          <img
            src={enc('Bedtime Bettycover.pdf.png')}
            alt="Bedtime Betty"
          />
        </div>
      </section>

      <section className="hc__intro hc__container" id="overview">
        <h1 className="hc__title">Bedtime Betty</h1>
        <span className="hc__title-rule" />
        <p className="hc__tagline">a bedside storytelling companion</p>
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
              Reimagining bedtime as a shared creative ritual, this device
              transforms a child&rsquo;s daily experiences into calming,
              personalized stories. Designed to encourage intentional
              parental presence, it fosters gentle reflection and meaningful
              connection.
            </p>
          </div>
        </div>
      </section>

      <section className="hc__band" aria-hidden="true" />

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          The <em>Problem</em>
        </h2>
        <div className="hc__two-col">
          <article className="hc__card bb__problem-card">
            <img
              className="hc__card-img bb__problem-img"
              src={enc('Theprolem1.png')}
              alt="Difficulty expressing emotions"
            />
            <ul className="bb__list">
              <li>Difficulty expressing daily emotions</li>
              <li>Parents seeking deeper connection</li>
            </ul>
          </article>
          <article className="hc__card bb__problem-card">
            <img
              className="hc__card-img bb__problem-img"
              src={enc('Theproblem2.png')}
              alt="Pressured bedtime routines"
            />
            <ul className="bb__list">
              <li>Repetitive, pressured bedtime routines</li>
              <li>Need for a calming, guided reflection</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Market <em>Research</em>
        </h2>
        <div className="bb__market">
          {MARKET.map((m) => (
            <article key={m.name} className="hc__card bb__market-cell">
              <img
                className="bb__market-img"
                src={enc(m.img)}
                alt={m.name}
              />
              <h3>{m.name}</h3>
              <p>{m.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          The <em>Gap</em>
        </h2>
        <p className="hc__sub hc__sub--left">
          Passive audio vs co-created parent-child reflection
        </p>
        <div className="bb__gap">
          <div className="bb__gap-pie">
            <div className="bb__gap-circle">
              <span className="bb__gap-pct">100%</span>
            </div>
            <p className="bb__gap-caption">
              Parents want theme-based storytelling
            </p>
          </div>
          <div className="bb__gap-bars">
            <p className="bb__gap-q">
              &ldquo;What do you hope bedtime stories help your child
              develop?&rdquo;
            </p>
            <div className="bb__gap-bar">
              <div className="bb__gap-bar-label">Strengthen connection</div>
              <div className="bb__gap-bar-track">
                <div className="bb__gap-bar-fill" style={{ width: '79%' }} />
                <span className="bb__gap-bar-pct">79%</span>
              </div>
            </div>
            <div className="bb__gap-bar">
              <div className="bb__gap-bar-label">
                Build emotional intelligence
              </div>
              <div className="bb__gap-bar-track">
                <div className="bb__gap-bar-fill" style={{ width: '74%' }} />
                <span className="bb__gap-bar-pct">74%</span>
              </div>
            </div>
          </div>
        </div>
        <p className="bb__gap-foot">
          <strong>Key Research Insights:</strong> Parents value moral learning
          &nbsp;|&nbsp; Families want meaningful connection &nbsp;|&nbsp;
          Emotional development matters most
        </p>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Strategic <em>Vision</em>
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
        <div className="hc__ideation-text">
          <h2 className="hc__h2 hc__h2--left">Ideation</h2>
          <p>
            Explored multiple forms and inputs to translate everyday moments
            into stories.
          </p>
        </div>
        <img
          className="hc__ideation-img"
          src={enc('ideationsketches.png')}
          alt="Ideation sketches"
        />
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          Form <em>Exploration</em>
        </h2>
        <p className="hc__sub hc__sub--left">
          I tested various dimensions, stands, and forms through 3D
          prototyping.
        </p>
        <div className="bb__form-grid">
          <img src={enc('form exploration1.png')} alt="Form exploration 1" />
          <img src={enc('form exploration2.png')} alt="Form exploration 2" />
        </div>
        <p className="bb__form-foot">
          <strong>Intended Materials:</strong> ABS injection-molded body
          &nbsp;|&nbsp; Silicone soft-touch interaction areas &nbsp;|&nbsp;
          ABS stand with rubber grip base
        </p>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          User Research <em>Insights</em>
        </h2>
        <div className="bb__insights4">
          {INSIGHTS.map((i) => (
            <article key={i.q} className="hc__insight bb__insight">
              <h3>{i.q}</h3>
              {i.custom === 'choices' ? (
                <div className="bb__choices">
                  <span className="bb__choices-many">Too many choices</span>
                  <span className="bb__choices-arrow">↓</span>
                  <span className="bb__choices-simple">Simple choices</span>
                </div>
              ) : (
                <img
                  className="hc__insight-img"
                  src={enc(i.img)}
                  alt={i.q}
                />
              )}
              <p>{i.a}</p>
            </article>
          ))}
        </div>
        <p className="hc__steps-note">
          These insights shaped a product that is simple for children to use
          and easy for parents to guide.
        </p>
      </section>

      <section className="bb__hero-meet">
        <img
          className="bb__hero-meet-img"
          src={enc('image2.png')}
          alt="Bedtime Betty"
        />
        <div className="bb__hero-meet-text">
          <h2 className="bb__hero-meet-title">Meet Bedtime Betty.</h2>
          <p>
            A bedside storytelling companion that turns a child&rsquo;s
            feelings into a parent-guided story, strengthening connection
            between parent and child.
          </p>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          <em>Emotion</em> Dial
        </h2>
        <p className="hc__sub hc__sub--left">
          The child turns the base to match their emotion, feeling a gentle
          click to confirm their choice.
        </p>
        <div className="bb__emo">
          <div className="bb__emo-left">
            <img src={enc('emotion dial3.jpg')} alt="Emotion options" />
            <img
              src={enc('emotion dial2.jpg.png')}
              alt="Emotion dial close-up"
            />
          </div>
          <img
            className="bb__emo-right"
            src={enc('emotion dial.jpg')}
            alt="Bedtime Betty in hands"
          />
        </div>
      </section>

      <section className="hc__section hc__container bb__pick">
        <div className="bb__pick-left">
          <img
            src={enc('pcik a challenge1.png')}
            alt="Picking a challenge block"
          />
          <p className="bb__pick-caption">
            The child picks a block that represents a challenge they faced
            that day.
          </p>
        </div>
        <div className="bb__pick-right">
          <h2 className="hc__h2 hc__h2--left bb__pick-title">
            Pick A <em>Challenge</em>
          </h2>
          <img
            src={enc('pick a challenge 2.png')}
            alt="Challenge blocks placed"
          />
        </div>
      </section>

      <section className="hc__section hc__container bb__meet bb__meet--reverse">
        <div className="bb__meet-frame">
          <img
            className="bb__meet-img"
            src={enc('App screens Studio S26.png')}
            alt="App screens"
          />
        </div>
        <div className="bb__meet-text">
          <h2 className="hc__h2 hc__h2--left">
            Choose The <em>Moral</em>
          </h2>
          <p>
            The parent chooses the story&rsquo;s moral based on the
            child&rsquo;s inputs and their conversation.
          </p>
          <p className="bb__small">
            Moral theme options: Kindness, Friendship, Courage, Honesty,
            Patience, Sharing, Gratitude, Empathy, Responsibility,
            Perseverance.
          </p>
          <p className="bb__small">
            <strong>Save favorite stories:</strong> If a child really loves a
            story, the parent can save it in the app and revisit it anytime.
          </p>
        </div>
      </section>

      <section className="hc__section hc__container">
        <h2 className="hc__h2 hc__h2--left">
          <em>How</em> It Works
        </h2>
        <div className="hc__steps">
          {HOWWORKS.map((s) => (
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

      <section className="hc__final">
        <img
          src={enc('Product in context.png')}
          alt="Bedtime Betty in context"
        />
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
