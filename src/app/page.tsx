import { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Hero from '@/components/sections/Hero'
import AnnouncementBar from '@/components/sections/AnnouncementBar'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import HostelIntroduction from '@/components/sections/HostelIntroduction'
import FeaturedRooms from '@/components/sections/FeaturedRooms'
import AmenitiesPreview from '@/components/sections/AmenitiesPreview'
import GalleryPreview from '@/components/sections/GalleryPreview'
import VideoShowcase from '@/components/sections/VideoShowcase'
import Reviews from '@/components/sections/Reviews'
import Testimonials from '@/components/sections/Testimonials'
import Statistics from '@/components/sections/Statistics'
import EnrollmentCTA from '@/components/sections/EnrollmentCTA'
import FAQ from '@/components/sections/FAQ'
import Location from '@/components/sections/Location'
import FinalCTA from '@/components/sections/FinalCTA'

export const metadata: Metadata = {
  title: 'Ammara Girls Hostel - Safe & Premium Accommodation for Female Students',
  description: 'Ammara Girls Hostel provides safe, comfortable, and premium accommodation for female students and working professionals. 24/7 security, modern amenities, and a supportive community.',
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <HostelIntroduction />
      <FeaturedRooms />
      <AmenitiesPreview />
      <GalleryPreview />
      <VideoShowcase />
      <Reviews />
      <Testimonials />
      <Statistics />
      <EnrollmentCTA />
      <FAQ />
      <Location />
      <FinalCTA />
      <Footer />
    </main>
  )
}