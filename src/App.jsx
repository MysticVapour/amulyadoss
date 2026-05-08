import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import WorksPage from './pages/WorksPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ArchivesPage from './pages/ArchivesPage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/archives" element={<ArchivesPage />} />
        <Route path="/works/:slug" element={<ProjectPage />} />
        <Route
          path="/projects/:slug"
          element={<Navigate to="/works/:slug" replace />}
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
