import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import './ArchivesPage.css'

const ARCHIVES = '/projects/archives'
const enc = (path, name) => `${path}/${encodeURI(name)}`

const ITEMS = [
  { src: enc(ARCHIVES, 'eeb32374-4aeb-44c7-96da-f30bdac05daa.jpg'), label: 'Mixed-Media' },
  { src: enc(ARCHIVES, 'DSC7946-1240x1778.jpg'), label: 'Fashion Design' },
  { src: enc(ARCHIVES, 'BookDesign.gif'), label: 'Book Design' },
  { src: enc(ARCHIVES, 'IMG_8153-1-1536x995.jpg'), label: 'Mixed-Media' },
  { src: '/projects/inbetween/Copy of IMG_7864.jpg', label: 'Furniture Design' },
  { src: enc(ARCHIVES, 'IMG_6465.jpg'), label: 'Watercolor Painting' },
  { src: enc(ARCHIVES, 'unnamed (14).jpg'), label: 'Relief Carving' },
  { src: '/projects/fadedroots/Copy of AMULYA3.png', label: 'Lighting Design' },
  { src: enc(ARCHIVES, 'IMG_6969.JPG'), label: 'Mixed-Media' },
  { src: enc(ARCHIVES, 'unnamed (15).jpg'), label: 'Screenprinting' },
  { src: enc(ARCHIVES, 'IMG_0665.jpg'), label: 'Kerala Mural Painting' },
  { src: enc(ARCHIVES, 'unnamed (16).jpg'), label: 'Lithography' },
  { src: '/projects/justbefore/6E8A9958.JPG', label: 'Furniture Design' },
  { src: enc(ARCHIVES, 'IMG_6310.jpg'), label: 'Color Pencil on Paper' },
  { src: enc(ARCHIVES, '2A3831FA-024C-4DC2-BDD4-E4473E375351.jpg'), label: 'Acrylic Painting' },
]

export default function ArchivesPage() {
  return (
    <div className="page">
      <Header />
      <main className="archives">
        <div className="archives__inner container">
          <header className="archives__head">
            {/* <h1 className="archives__title">archives</h1>
            <p className="archives__sub">
              Sketches, studies, and side experiments &mdash; pieces that live
              outside the main projects.
            </p> */}
          </header>
          <div className="archives__rule" />
          <div className="archives__grid">
            {ITEMS.map((item, i) => (
              <div key={`${item.src}-${i}`} className="archives__cell">
                <img src={item.src} alt={item.label} loading="lazy" />
                <div className="archives__overlay">
                  <span className="archives__label">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
