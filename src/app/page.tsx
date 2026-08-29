import { Header, Hero, Services, Gallery, About, Contact, InstagramFeed, Footer } from "@/components/sections"

export default function Home() {
  return (
    <div className="min-h-screen bg-background antialiased">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Contact />
      <InstagramFeed />
      <Footer />
    </div>
  )
}