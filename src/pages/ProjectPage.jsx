import { Link, useParams } from 'react-router-dom'
import { getProjectBySlug, PROJECTS } from '../data/projects.js'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import HydroCueDetail from './projects/HydroCueDetail.jsx'
import BedtimeBettyDetail from './projects/BedtimeBettyDetail.jsx'
import SlowReturnDetail from './projects/SlowReturnDetail.jsx'
import InBetweenDetail from './projects/InBetweenDetail.jsx'
import FadedRootsDetail from './projects/FadedRootsDetail.jsx'
import JustBeforeDetail from './projects/JustBeforeDetail.jsx'
import './ProjectPage.css'

const DETAILS = {
  hydrocue: HydroCueDetail,
  'bedtime-betty': BedtimeBettyDetail,
  'slow-return': SlowReturnDetail,
  'in-between': InBetweenDetail,
  'faded-roots': FadedRootsDetail,
  'just-before': JustBeforeDetail,
}

function FallbackDetail({ project }) {
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  return (
    <main className="project">
      <div className="project__inner container">
        <Link to="/#works" className="project__back">
          &larr; Back to works
        </Link>
        <div className="project__head">
          <span className="project__number">{project.number}</span>
          <h1 className="project__title">{project.title}</h1>
          <p className="project__bio">{project.bio}</p>
        </div>
        <div
          className="project__hero"
          style={{ background: project.hoverColor }}
        >
          <img
            className="project__image"
            src={project.image}
            alt={project.title}
          />
        </div>
        <div className="project__placeholder">
          <p>
            Project page placeholder &mdash; details for {project.title} will
            live here soon.
          </p>
        </div>
        <div className="project__nextrow">
          <span className="project__nextlabel">next up</span>
          <Link className="project__nextlink" to={`/works/${next.slug}`}>
            {next.title} &rarr;
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return (
      <div className="page">
        <Header />
        <main className="project">
          <div className="project__inner container">
            <h1 className="project__title">Project not found</h1>
            <Link to="/" className="project__back">
              &larr; Back to works
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const Detail = DETAILS[slug] || FallbackDetail

  return (
    <div className="page">
      <Header />
      <Detail project={project} />
      <Footer />
    </div>
  )
}
