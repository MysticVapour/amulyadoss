import { Link } from 'react-router-dom'
import './ProjectTile.css'

export default function ProjectTile({
  slug,
  number,
  title,
  bio,
  hoverColor,
  image,
  objectPosition = 'center',
  scale = 1,
}) {
  return (
    <Link
      className="tile"
      to={`/works/${slug}`}
      style={{ '--tile-hover': hoverColor }}
    >
      <div className="tile__swatch">
        {image ? (
          <img
            className="tile__image"
            src={image}
            alt={title}
            loading="lazy"
            style={{
              objectPosition,
              transform: scale !== 1 ? `scale(${scale})` : undefined,
            }}
          />
        ) : null}
      </div>
      <div className="tile__meta">
        <span className="tile__number">{number}</span>
        <span className="tile__title">{title}</span>
        {bio ? <span className="tile__bio">{bio}</span> : null}
      </div>
    </Link>
  )
}
