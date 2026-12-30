import { useEffect, useState } from 'react'
import { OWN, WORKS } from './portfolio'

// LABYRINT keeps the list of projects and hands it out as data. A new project there shows up here by itself.
// It has to be www: without it the address only redirects, and the browser stops a redirect between two sites.
const API = import.meta.env.VITE_WORKS_API ?? 'https://www.labyrintstudio.com/api/projects'

// Only what the page shows. slug is the last part of the project's address on LABYRINT, and here it becomes #works/slug.
// A project without a picture has nothing to show yet, so it gets no slug and is only a name.
// Data from outside can always lack something, so we check before we use it: one broken project should not take the others with it.
const toWork = ({ name, text, image, seen, url }) => ({ name, text, image, seen, slug: image && url ? url.split('/').pop() : undefined })

// ... opens an object and pours it out. The last one wins, so what this site adds goes on top.
const withOwn = (work) => ({ ...work, ...OWN[work.name] })

export function useWorks() {
  // Start with the list we already have, so the page is never empty while we wait
  const [works, setWorks] = useState(() => WORKS.map(withOwn))
  // A fetch has three outcomes: waiting, success and failure. This is the first one: true until we know which of the others it was.
  const [waiting, setWaiting] = useState(true)

  useEffect(() => {
    const stop = new AbortController()
    const patience = setTimeout(() => setWaiting(false), 4000)      // a very slow answer: show what we have, and let it come later
    async function load() {
      try {
        const answer = await fetch(API, { signal: stop.signal })
        // fetch only fails by itself when nobody answers. An error page counts as an answer, so we have to check.
        if (!answer.ok) throw new Error(`LABYRINT answered ${answer.status}`)
        const projects = await answer.json()
        const named = projects.filter((project) => project?.name)
        // Some projects are only on this site, so LABYRINT doesn't send them. They go first.
        const onlyHere = WORKS.filter(({ name }) => OWN[name] && !named.some((project) => project.name === name))
        if (named.length) setWorks([...onlyHere, ...named.map(toWork)].map(withOwn))
      } catch (error) {
        // No answer? Then the list we started with stays, so the names are there, but nothing opens.
        if (error.name !== 'AbortError') console.warn('Showing the saved list of projects:', error.message)
      }
      if (!stop.signal.aborted) setWaiting(false)
    }
    load()
    // You left the page before the answer came: stop waiting for it
    return () => { stop.abort(); clearTimeout(patience) }
  }, [])

  return { works, waiting }
}
