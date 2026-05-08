import LiteDetail from './LiteDetail.jsx'

export default function JustBeforeDetail({ project }) {
  return (
    <LiteDetail
      project={project}
      accent="#D9C2A6"
      assetBase="/projects/justbefore"
      hero="1.JPG"
      tagline="a chair that holds the moment just before sitting"
      meta={[
        { label: 'type', value: 'Junior year' },
        { label: 'duration', value: '1 month' },
        { label: 'team', value: 'Individual Project' },
      ]}
      overview='A study in anticipation, the "Just-Before" chair holds the instant before sitting as its core form, capturing the quiet tension between movement and rest.'
      gallery={[
        { src: '2.JPG', layout: 'half' },
        { src: '4.JPG', layout: 'half' },
        { src: '6E8A9953.JPG', layout: 'third' },
        { src: '6E8A9958.JPG', layout: 'third' },
        { src: '6E8A9973.JPG', layout: 'third' },
        { src: '5.JPG', layout: 'full' },
      ]}
    />
  )
}
