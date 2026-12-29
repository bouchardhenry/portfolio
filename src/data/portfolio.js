// The words on the front page. This is the only file you need to open to change them.
// The long case study texts are still in projects.js.

export const LABYRINT = 'https://www.labyrintstudio.com/'

// The projects come from LABYRINT with their text and picture (see useWorks.js), so to add or change one, do it there.
// This list is the reserve: only the names. It shows until LABYRINT has answered, and stays if it doesn't.
// The most recent first. The font has no É, so names are written without it.
export const WORKS = [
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

// A word after the name, for a project that can't be shown. With a note here it never opens, whatever LABYRINT sends.
// Take the line away when the secret is out.
export const NOTES = {
  Fortnox: 'NDA',
}

// What this site adds by itself, for a project that LABYRINT has no text or picture for yet.
// When it gets a page there, take it away here. film: plays without sound. image: the still that shows until it does.
export const OWN = {
  'Fox in the Snow': {
    slug: 'fox-in-the-snow',
    text: 'A logo in motion: a fox walks through the snow and leaves the name behind.',
    film: '/works/fox-in-the-snow/film.mp4',
    image: '/works/fox-in-the-snow/film.webp',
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
