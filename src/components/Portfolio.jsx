import ProjectTile from './ProjectTile.jsx'
import './Portfolio.css'

const PROJECTS = [
  {
    number: '01',
    title: 'Bedtime Betty',
    color: '#F4D6D6',
    image: '/projects/bedtime-betty.png',
  },
  {
    number: '02',
    title: 'Slow Return',
    color: '#EDEAE3',
    image: '/projects/slow-return.png',
  },
  {
    number: '03',
    title: 'HydroCue',
    color: '#CFE0EC',
    image: '/projects/hydrocue.png',
  },
  {
    number: '04',
    title: 'In Between',
    color: '#D9C5A8',
    image: '/projects/in-between.png',
  },
]

export default function Portfolio() {
  return (
    <section id="works" className="portfolio">
      <div className="portfolio__inner container">
        <div className="portfolio__rule" />
        <div className="portfolio__grid">
          {PROJECTS.map((p) => (
            <ProjectTile key={p.number} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
