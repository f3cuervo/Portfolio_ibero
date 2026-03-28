import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  function renderContent() {
    return (
      <div className="min-h-screen bg-[var(--color-surface)]">
        <Header />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    )
  }

  return <>{renderContent()}</>
}

export default App
