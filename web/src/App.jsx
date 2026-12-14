import { Route, Routes } from 'react-router-dom'
import { BookingProvider } from './context/BookingContext'
import Layout from './components/layout/Layout'
import StableCare from './components/assistant/StableCare'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServicePage from './pages/ServicePage'
import Screening from './pages/Screening'
import FacilitiesPage from './pages/FacilitiesPage'
import CommunityImpact from './pages/CommunityImpact'
import HealthHub from './pages/HealthHub'
import Article from './pages/Article'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/health-screening" element={<Screening />} />
          <Route path="services/:slug" element={<ServicePage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="community-impact" element={<CommunityImpact />} />
          <Route path="health-hub" element={<HealthHub />} />
          <Route path="health-hub/:slug" element={<Article />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <StableCare />
    </BookingProvider>
  )
}
