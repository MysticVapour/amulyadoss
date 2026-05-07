import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="wordmark">
          amulya<span className="wordmark__bold">doss</span>
        </Link>
        <nav className="nav">
          <Link to="/#works">works</Link>
          <Link to="/#archives">archives</Link>
          <Link to="/#about">about</Link>
        </nav>
      </div>
    </header>
  )
}
