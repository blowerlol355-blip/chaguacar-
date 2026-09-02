import { Header, Hero, Services, Symptoms, Gallery, About, Contact, Faq, InstagramFeed, Footer } from "@/components/sections"

export default function Home() {
  return (
    <div className="min-h-screen bg-background antialiased">
      <Header />
      <Hero />
      <Services />
      <Symptoms />
      <Gallery />
      <About />
      <Contact />
      <Faq />
      <InstagramFeed />
      <Footer />
    </div>
  )
}