import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import './AboutPage.css'

const RESUME_URL =
  'https://drive.google.com/file/d/187N8RyOoRDM_uFr9eFgp0CAwdJ9N_SAz/view?usp=sharing'

export default function AboutPage() {
  return (
    <div className="page">
      <Header />
      <main className="about">
        <div className="about__inner container">
          <div className="about__text">
            <h1 className="about__name">amulya doss</h1>
            <p className="about__role">Industrial Product Designer</p>
            <div className="about__bio">
              <p>
                Amulya Doss is a product designer and visual thinker from
                Bangalore, India, currently based in New York City. She is
                pursuing a BFA in Product Design at Parsons School of Design,
                where her work explores the intersection of product design,
                storytelling, and user experience. With an interest in both
                digital and physical making, Amulya approaches design as a way
                to create thoughtful, human-centered objects and interactions.
              </p>
              <p>
                Her practice often focuses on designing meaningful experiences
                that blend function with emotion, particularly in areas like
                play, learning, and everyday rituals. Through prototyping,
                illustration, and experimentation with materials, she explores
                how design can shape behaviors and create moments of
                connection. When she&rsquo;s not designing, you can find her
                playing basketball, painting, dirt biking, or taking a nap.
              </p>
            </div>
            <ul className="about__links">
              <li>
                <a
                  className="about__link"
                  href="https://www.linkedin.com/in/amulya-doss/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    className="about__icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.25 8h4.5v14h-4.5V8zm7.5 0h4.32v1.92h.06c.6-1.13 2.07-2.32 4.26-2.32 4.56 0 5.4 3 5.4 6.9V22h-4.5v-6.36c0-1.52-.03-3.48-2.12-3.48-2.12 0-2.45 1.66-2.45 3.37V22h-4.5V8z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="about__link"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=dossa887@newschool.edu"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    className="about__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  Email
                </a>
              </li>
              <li>
                <a
                  className="about__link"
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    className="about__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                    <path d="M14 3v5h5" />
                    <path d="M9 13h6" />
                    <path d="M9 17h6" />
                  </svg>
                  Resume
                </a>
              </li>
            </ul>
          </div>
          <div className="about__photo">
            <img src="/projects/about me pic.jpg" alt="Amulya Doss" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
