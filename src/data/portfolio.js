// The words on the front page. This is the only file you need to open to change them.
// The long case study texts are still in projects.js.

export const NAME = 'HENRY BOUCHARD'

// The studio. Everything after # is a place inside the page: LABYRINT reads it and opens Works by itself.
export const LABYRINT = 'https://www.labyrintstudio.com/'

// The most recent first. Every project leads to Works on LABYRINT, so here it is enough to write the name.
// The font has no É, so names are written without it.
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
].map((name) => ({ name, link: `${LABYRINT}#works` }))

export const CONTACT = [
  { name: 'bouchardhenry@gmail.com', link: 'mailto:bouchardhenry@gmail.com' },
  { name: 'GitHub', link: 'https://github.com/bouchardhenry' },
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/henry-bouchard/' },
  { name: 'See more on labyrintstudio.com', link: LABYRINT },
]
