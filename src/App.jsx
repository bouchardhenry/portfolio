import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Canvas from './pages/Canvas/Canvas'
import ProjectDetail from './pages/Projects/ProjectDetail/ProjectDetail'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The front page stands alone. The menu and footer in MainLayout are only for the pages below. */}
        <Route path="/" element={<Canvas />} />
        <Route element={<MainLayout />}>
          <Route path="digital-experience/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
