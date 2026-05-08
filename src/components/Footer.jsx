import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner container">
        <div className="footer__contact">
          <a
            className="footer__link"
            href="https://www.linkedin.com/in/amulya-doss/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg
              className="footer__icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.25 8h4.5v14h-4.5V8zm7.5 0h4.32v1.92h.06c.6-1.13 2.07-2.32 4.26-2.32 4.56 0 5.4 3 5.4 6.9V22h-4.5v-6.36c0-1.52-.03-3.48-2.12-3.48-2.12 0-2.45 1.66-2.45 3.37V22h-4.5V8z" />
            </svg>
          </a>
          <a
            className="footer__link"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=dossa887@newschool.edu"
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
          >
            <svg
              className="footer__icon"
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
          </a>
          <span className="footer__cta">Let&rsquo;s connect!</span>
        </div>
        <div className="footer__copy">&copy; 2026 Amulya Doss</div>
      </div>
    </footer>
  )
}
