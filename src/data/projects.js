export const PROJECTS = [
  {
    slug: 'bedtime-betty',
    number: '01',
    title: 'Bedtime Betty',
    bio: "Turns a child's day into calming, personalized bedtime stories",
    hoverColor: '#FCE4E4',
    image: '/projects/bedtime-betty.png',
    objectPosition: '83% center',
  },
  {
    slug: 'hydrocue',
    number: '02',
    title: 'HydroCue',
    bio: 'A sweat-responsive patch that changes color to remind you to hydrate',
    hoverColor: '#E1ECF8',
    image: '/projects/hydrocue.png',
    scale: 1.35,
  },
  {
    slug: 'slow-return',
    number: '03',
    title: 'Slow Return',
    bio: 'A sleep collection that gently transitions you from stress to rest',
    hoverColor: '#EFEFEF',
    image: '/projects/slow-return.png',
  },
]

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug)
}
