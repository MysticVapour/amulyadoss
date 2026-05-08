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
  {
    slug: 'in-between',
    number: '04',
    title: 'In Between',
    bio: 'In Between transforms fragmented forms into a shared interactive experience',
    hoverColor: '#C9A57B',
    image: '/projects/InBetween.jpg',
  },
  {
    slug: 'faded-roots',
    number: '05',
    title: 'Faded Roots',
    bio: "Faded Roots explores humanity's fading connection to nature through interactive light",
    hoverColor: '#F7C8A0',
    image: '/projects/FadedRoots.png',
  },
  {
    slug: 'just-before',
    number: '06',
    title: 'Just Before',
    bio: 'A study in anticipation, this chair captures the quiet moment between movement and rest',
    hoverColor: '#D9C2A6',
    image: '/projects/JustBeforeChair.JPG',
  },
]

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug)
}
