import { useTitle } from '../hooks/useTitle'
import Hero from '../components/home/Hero'
import QuickServices from '../components/home/QuickServices'
import { AboutBand, CommunityBand, Facilities, HealthHubPreview, KidneyBand, ScreeningBand, UltrasoundBand } from '../components/home/HomeSections'

export default function Home() {
  useTitle('')
  return (
    <>
      <Hero />
      <QuickServices />
      <UltrasoundBand />
      <KidneyBand />
      <Facilities />
      <CommunityBand />
      <ScreeningBand />
      <AboutBand />
      <HealthHubPreview />
    </>
  )
}
