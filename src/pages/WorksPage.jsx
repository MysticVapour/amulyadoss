import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import ProjectTile from '../components/ProjectTile.jsx'
import { PROJECTS } from '../data/projects.js'
import './WorksPage.css'

export default function WorksPage() {
  return (
    <div className="page">
      <Header />
      <main className="works">
        <div className="works__inner container">
          <div className="works__rule" />
          <div className="works__grid">
            {PROJECTS.map((p) => (
              <ProjectTile key={p.slug} {...p} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
