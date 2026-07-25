import { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import AboutHero from '@/components/about/AboutHero'
import WelcomeMessage from '@/components/about/WelcomeMessage'
import OurStory from '@/components/about/OurStory'
import Mission from '@/components/about/Mission'
import Vision from '@/components/about/Vision'
import CoreValues from '@/components/about/CoreValues'
import OwnersMessage from '@/components/about/OwnersMessage'
import WhyParentsTrustUs from '@/components/about/WhyParentsTrustUs'
import HostelEnvironment from '@/components/about/HostelEnvironment'
import SafetySecurity from '@/components/about/SafetySecurity'
import FacilitiesPreview from '@/components/about/FacilitiesPreview'
import StudentTestimonials from '@/components/about/StudentTestimonials'
import OurLocation from '@/components/about/OurLocation'
import AboutFAQ from '@/components/about/AboutFAQ'
import AboutFinalCTA from '@/components/about/AboutFinalCTA'

export const metadata: Metadata = {
  title: 'About Us - Ammara Girls Hostel',
  description: 'Learn about Ammara Girls Hostel\'s story, mission, and commitment to providing safe, comfortable accommodation for female students since 2015.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <WelcomeMessage />
      <OurStory />
      <Mission />
      <Vision />
      <CoreValues />
      <OwnersMessage />
      <WhyParentsTrustUs />
      <HostelEnvironment />
      <SafetySecurity />
      <FacilitiesPreview />
      <StudentTestimonials />
      <OurLocation />
      <AboutFAQ />
      <AboutFinalCTA />
      <Footer />
    </main>
  )
}