import PageTransition from '@/components/layout/PageTransition'
import Seo from '@/components/seo/Seo'
import Hero from '@/components/home/Hero'
import FeaturedShowcase from '@/components/home/FeaturedShowcase'
import MoreGames from '@/components/home/MoreGames'
import AboutPreview from '@/components/home/AboutPreview'
import LatestNews from '@/components/home/LatestNews'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <PageTransition className="bg-night text-studio-copy">
      <Seo
        title="Titara Studios"
        description="Titara Studios is a founder-led indie game studio from India making mobile games for Android with Unity."
        path="/"
      />
      <Hero />
      <FeaturedShowcase />
      <MoreGames />
      <AboutPreview />
      <LatestNews />
      <CTASection />
    </PageTransition>
  )
}
