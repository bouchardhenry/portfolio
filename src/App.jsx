import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import MainLayout from './layouts/MainLayout'
import Portfolio from './pages/Portfolio/Portfolio'
import ProjectDetail from './pages/Projects/ProjectDetail/ProjectDetail'
import NotFound from './pages/NotFound/NotFound'

function HashScroll() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [hash, pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <HashScroll />
      <Routes>
        {/* The front page stands alone. The menu and footer in MainLayout are only for the pages below. */}
        <Route path="/" element={<Portfolio />} />
        <Route element={<MainLayout />}>
          <Route path="digital-experience/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
