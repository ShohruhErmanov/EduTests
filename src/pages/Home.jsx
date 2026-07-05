import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Statistics from '../components/Statistics'
import HowItWorks from '../components/HowItWorks'
import RankingTable from '../components/RankingTable'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Statistics />
        <HowItWorks />
        <RankingTable />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
