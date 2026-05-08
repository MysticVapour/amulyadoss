import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import './ArchivesPage.css'

const ARCHIVES = '/projects/archives'
const enc = (path, name) => `${path}/${encodeURI(name)}`

const ITEMS = [
  enc(ARCHIVES, 'eeb32374-4aeb-44c7-96da-f30bdac05daa.jpg'),
  enc(ARCHIVES, 'DSC7946-1240x1778.jpg'),
  enc(ARCHIVES, 'BookDesign.gif'),
  enc(ARCHIVES, 'IMG_8153-1-1536x995.jpg'),
  '/projects/inbetween/Copy of IMG_7864.jpg',
  enc(ARCHIVES, 'IMG_6465.jpg'),
  enc(ARCHIVES, 'unnamed (14).jpg'),
  '/projects/fadedroots/Copy of AMULYA3.png',
  enc(ARCHIVES, 'IMG_6969.JPG'),
  enc(ARCHIVES, 'unnamed (15).jpg'),
  enc(ARCHIVES, 'IMG_0665.jpg'),
  enc(ARCHIVES, 'unnamed (16).jpg'),
  '/projects/justbefore/6E8A9958.JPG',
  enc(ARCHIVES, 'IMG_6310.jpg'),
  enc(ARCHIVES, '2A3831FA-024C-4DC2-BDD4-E4473E375351.jpg'),
]

export default function ArchivesPage() {
  return (
    <div className="page">
      <Header />
      <main className="archives">
        <div className="archives__inner container">
          <header className="archives__head">
            <h1 className="archives__title">Archives</h1>
            <p className="archives__sub">
              Sketches, studies, and side experiments &mdash; pieces that live
              outside the main projects.
            </p>
          </header>
          <div className="archives__rule" />
          <div className="archives__grid">
            {ITEMS.map((src, i) => (
              <div key={`${src}-${i}`} className="archives__cell">
                <img src={src} alt={`Archive ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
