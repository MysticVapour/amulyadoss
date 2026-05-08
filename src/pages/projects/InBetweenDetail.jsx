import LiteDetail from './LiteDetail.jsx'

export default function InBetweenDetail({ project }) {
  return (
    <LiteDetail
      project={project}
      accent="#C9A57B"
      assetBase="/projects/inbetween"
      hero="Copy of joint_sit.jpg"
      heroPosition="center 70%"
      tagline="a fragmented seating installation activated through use"
      meta={[
        { label: 'type', value: 'Studio project' },
        { label: 'duration', value: '2 weeks' },
        { label: 'role', value: 'Research, Ideation, Woodworking' },
      ]}
      overview="In Between is an interactive seating installation where fragmented forms are brought into relationship through human presence, transforming separation into a shared, bodily experience activated through use."
      gallery={[
        {
          src: 'Copy of IMG_7827.jpg',
          layout: 'wide',
          objectPosition: 'center 70%',
        },
        { src: 'Copy of IMG_7845.jpg', layout: 'third' },
        { src: 'Copy of IMG_7864.jpg', layout: 'half' },
        { src: 'Copy of IMG_7870.jpg', layout: 'half' },
        { src: 'Copy of IMG_7881.jpg', layout: 'third' },
        {
          src: 'Copy of IMG_7896.jpg',
          layout: 'wide',
          objectPosition: 'center 88%',
        },
      ]}
    />
  )
}
