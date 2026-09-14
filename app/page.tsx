import { AboutSection } from '@/components/AboutSection'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { StorySection } from '@/components/StorySection'
import { UsersSection } from '@/components/UsersSection'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StorySection />
        <UsersSection />
        <AboutSection />
      </main>
      <footer className="border-t border-border bg-primary py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span className="font-serif text-lg">e-Nirikshan</span>
          <span className="text-primary-foreground/70">Evidence-first legal metrology | SIH 2026</span>
        </div>
      </footer>
    </>
  )
}
