import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import About             from './components/About'
import SystemArchitecture from './components/SystemArchitecture'
import Methodology       from './components/Methodology'
import Milestones        from './components/Milestones'
import Resources         from './components/Resources'
import Team              from './components/Team'
import Contact           from './components/Contact'
import Footer            from './components/Footer'

export default function App() {
  return (
    <div className="bg-primary text-white min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <SystemArchitecture />
        <Methodology />
        <Milestones />
        <Resources />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
