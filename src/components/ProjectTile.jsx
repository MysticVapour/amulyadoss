import './ProjectTile.css'

export default function ProjectTile({ number, title, color, image }) {
  return (
    <a className="tile" href="#works">
      <div className="tile__swatch" style={{ background: color }}>
        {image ? (
          <img className="tile__image" src={image} alt={title} loading="lazy" />
        ) : null}
      </div>
      <div className="tile__meta">
        <span className="tile__number">{number}</span>
        <span className="tile__title">{title}</span>
      </div>
    </a>
  )
}
