import styles from './PixelLogo.module.css'

// The LABYRINT logo, the same drawing as in the loader on labyrintstudio.com. # is a pixel, . is empty.
const DRAWING = `
...#########...
..#.........#..
.#..#######..#.
#..#.......#..#
#.#..#####..#.#
#.#.#.....#.#.#
#.#.#.###.#.#.#
#.#.#.#.#.#.#.#
#.#.#.#.#.#.#.#
#.#...#...#.#.#
#..#######..#.#
.#....#....#..#
..###.#.###..#.
......#.....#..
.......#####...
`.trim().split('\n')

// From text to a list of pixels. ring: how many steps from the middle it is, which decides when it lights up.
// This runs once, when the file loads, and not every time React draws the component: the logo never changes.
const PIXELS = DRAWING.flatMap((row, y) =>
  [...row].flatMap((sign, x) => (sign === '#' ? [{ x, y, ring: Math.round(Math.hypot(x - 7, y - 7)) }] : [])),
)

export default function PixelLogo({ href }) {
  // The tab has a name, so a second click on the logo goes to the same tab instead of opening one more
  return (
    <a className={styles.link} href={href} target="labyrint" aria-label="Enter LABYRINT">
      {/* crispEdges: no soft edges, a pixel should be a hard square */}
      <svg viewBox="0 0 15 15" shapeRendering="crispEdges" aria-hidden="true">
        {PIXELS.map(({ x, y, ring }) => (
          // --ring is handed over to the CSS, which turns it into a delay
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" style={{ '--ring': ring }} />
        ))}
      </svg>
    </a>
  )
}
