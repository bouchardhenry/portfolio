// The words on the front page. This is the only file you need to open to change them.

export const LABYRINT = 'https://www.labyrintstudio.com/'

// The projects come from LABYRINT with their text and picture (see useWorks.js), so to add or change one, do it there.
// This list is the reserve: only the names. It shows until LABYRINT has answered, and stays if it doesn't.
// The most recent first. Spelled as on LABYRINT, whose font has no É.
export const WORKS = [
  'Crapule OS',
  'Fortnox',
  'Fox in the Snow',
  'Sveavaccin',
  'Sole Search',
  'Newly',
  'Pokedex Explorer',
  'Madreema',
  'Halo Mind',
  'Prisjakt',
  'A Collective',
  'BLG Entertainment',
].map((name) => ({ name }))

// What this site adds by itself, for a project that LABYRINT has no text or picture for yet, or doesn't have at all.
// When it gets a page there, take it away here. film: plays without sound. image: the still that shows until it does.
// seen: what is in the picture, for those who can't see it.
export const OWN = {
  'Crapule OS': {
    slug: 'crapule-os',
    text: 'An Android launcher built around productivity.',
    image: '/works/crapule-os/plate.webp',
    seen: 'The name Crapule OS in white on a plate of black ink',
  },
  Fortnox: {
    slug: 'fortnox',
    text: 'Under a non-disclosure agreement for now.',
    image: '/works/fortnox/nda.webp',
    seen: 'The letters NDA in white on a plate of black ink',
  },
  'Fox in the Snow': {
    slug: 'fox-in-the-snow',
    text: 'A logo in motion: a fox walks through the snow and leaves the name behind.',
    film: '/works/fox-in-the-snow/film.mp4',
    image: '/works/fox-in-the-snow/film.webp',
    seen: 'A fox walks through falling snow in the dark, and its trail turns into the name Fox in the Snow',
  },
}

// About, one line per paragraph
export const ABOUT = [
  'Developer and designer, guided by aesthetics, visual identity and long-term vision.',
  'My work takes shape between design, code and intention. Stockholm and Paris.',
]

export const CONTACT = [
  { name: 'bouchardhenry@gmail.com', link: 'mailto:bouchardhenry@gmail.com' },
  { name: '+46 70 357 76 57', link: 'tel:+46703577657' },
  { name: 'GitHub', link: 'https://github.com/bouchardhenry' },
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/henry-bouchard/' },
]
