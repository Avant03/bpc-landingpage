import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import ProgramsSection from '@/components/programs'
import PipelineSection from '@/components/pipeline'
import WhyBpcSection from '@/components/why-bpc'
import StudyActivitySection from '@/components/study-activity'
import TestimonialsSection from '@/components/testimonials'
import BranchesSection from '@/components/branches'
import FaqSection from '@/components/faq'
import CtaSection from '@/components/cta'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProgramsSection />
      <PipelineSection />
      <WhyBpcSection />
      <StudyActivitySection />
      <TestimonialsSection />
      <BranchesSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </>
  )
}
