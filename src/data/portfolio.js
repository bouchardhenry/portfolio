// The words on the front page. This is the only file you need to open to change them.
// The long case study texts are still in projects.js.

export const LABYRINT = 'https://www.labyrintstudio.com/'

// The projects come from LABYRINT (see useWorks.js), so to add or change one, do it there.
// This list is the reserve: it shows until LABYRINT has answered, and stays if it doesn't.
// The most recent first. The font has no É, so names are written without it.
// slug: the last part of the project's address on LABYRINT, labyrintstudio.com/portfolio/slug. It has to be the same as in content.js there.
// link: for a project that has no page on LABYRINT yet. Then the name leads straight to the real site.
export const WORKS = [
  { name: 'Fortnox', link: 'https://www.fortnox.se' },
  { name: 'Fox in the Snow', link: 'https://foxinthesnow.se' },
  { name: 'Sveavaccin', slug: 'sveavaccin' },
  { name: 'Sole Search', slug: 'sole-search' },
  { name: 'Newly', slug: 'newly' },
  { name: 'Pokedex Explorer', slug: 'pokedex-explorer' },
  { name: 'Madreema', slug: 'madreema' },
  { name: 'Halo Mind', slug: 'halo-mind' },
  { name: 'Prisjakt', slug: 'prisjakt' },
  { name: 'A Collective', slug: 'a-collective' },
  { name: 'BLG Entertainment', slug: 'blg-entertainment' },
].map(({ name, slug, link }) => ({ name, link: slug ? `${LABYRINT}portfolio/${slug}` : link }))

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
