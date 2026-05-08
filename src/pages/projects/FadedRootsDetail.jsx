import LiteDetail from './LiteDetail.jsx'

export default function FadedRootsDetail({ project }) {
  return (
    <LiteDetail
      project={project}
      accent="#F7C8A0"
      assetBase="/projects/fadedroots"
      hero="Copy of AMULYA1 (1).png"
      tagline="an interactive lighting installation about humanity's fading bond with nature"
      meta={[
        { label: 'type', value: 'Studio project' },
        { label: 'duration', value: '2 weeks' },
        { label: 'role', value: 'Research, Ideation, Laser Cutting' },
      ]}
      overview="Faded Roots is an interactive lighting installation where users adjust light opacity, symbolizing humanity's weakening bond with nature through a gradual shift from vibrant harmony to complete severance."
      gallery={[
        { src: 'Copy of AMULYA2.png', layout: 'half' },
        { src: 'Copy of AMULYA3.png', layout: 'half' },
        { src: 'Copy of AMULYA4.png', layout: 'wide' },
        { src: 'Copy of AMULYA5.png', layout: 'third' },
      ]}
    />
  )
}
