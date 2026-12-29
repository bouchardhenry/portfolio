import { useEffect, useState } from 'react'
import { WORKS } from './portfolio'

// LABYRINT keeps the list of projects and hands it out as data. A new project there shows up here by itself.
// It has to be www: without it the address only redirects, and the browser stops a redirect between two sites.
const API = import.meta.env.VITE_WORKS_API ?? 'https://www.labyrintstudio.com/api/projects'

// url: the project's page on LABYRINT. Without a page of its own there, the name leads straight to the real site.
const toRow = ({ name, url, site }) => ({ name, link: url.includes('/portfolio/') ? url : site ?? url })

export function useWorks() {
  // Start with the list we already have, so the page is never empty while we wait
  const [works, setWorks] = useState(WORKS)

  useEffect(() => {
    const stop = new AbortController()
    async function load() {
      try {
        const answer = await fetch(API, { signal: stop.signal })
        // fetch only fails by itself when nobody answers. An error page counts as an answer, so we have to check.
        if (!answer.ok) throw new Error(`LABYRINT answered ${answer.status}`)
        const projects = await answer.json()
        if (projects.length) setWorks(projects.map(toRow))
      } catch (error) {
        // No answer? Then the list we started with stays, and every name still leads somewhere.
        if (error.name !== 'AbortError') console.warn('Showing the saved list of projects:', error.message)
      }
    }
    load()
    return () => stop.abort()       // you left the page before the answer came: stop waiting for it
  }, [])

  return works
}
