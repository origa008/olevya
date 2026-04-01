import { HeroSection } from '../components/home/HeroSection'
import { RoutineSection } from '../components/home/RoutineSection'
import { FreshCollectionSection } from '../components/home/FreshCollectionSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'

export function Home() {
  return (
    <>
      <HeroSection />
      <RoutineSection />
      <FreshCollectionSection />
      <TestimonialsSection />
    </>
  )
}
