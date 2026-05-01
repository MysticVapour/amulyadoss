import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#top" className="wordmark">
          amulya<span className="wordmark__bold">doss</span>
        </a>
        <nav className="nav">
          <a href="#about">about</a>
          <a href="#works">works</a>
          <a href="#catalog">catalog</a>
        </nav>
      </div>
    </header>
  )
}
