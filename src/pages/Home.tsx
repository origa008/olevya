import { HeroSection } from '../components/home/HeroSection'
import { ProductCarousel } from '../components/home/ProductCarousel'
import { StatsSection } from '../components/home/StatsSection'
import { BannerSection } from '../components/home/BannerSection'
import { SplitSection } from '../components/home/SplitSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'

export function Home() {
  return (
    <>
      <HeroSection />
      <ProductCarousel />
      <StatsSection />
      <BannerSection />
      <SplitSection />
      <TestimonialsSection />
    </>
  )
}
