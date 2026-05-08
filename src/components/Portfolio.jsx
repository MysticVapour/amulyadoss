import ProjectTile from './ProjectTile.jsx'
import { PROJECTS } from '../data/projects.js'
import './Portfolio.css'

export default function Portfolio() {
  return (
    <section id="works" className="portfolio">
      <div className="portfolio__inner container">
        <div className="portfolio__rule" />
        <div className="portfolio__grid">
          {PROJECTS.slice(0, 3).map((p) => (
            <ProjectTile key={p.slug} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
