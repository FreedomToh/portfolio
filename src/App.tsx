import { Header } from './Pages/Landing/Header/Header.tsx'
import { BaseInfo } from './Pages/Landing/BaseInfo/BaseInfo.tsx'
import { About } from './Pages/Landing/About/About.tsx'
import { Experience } from './Pages/Landing/Experience/Experience.tsx'
import { Skills } from './Pages/Landing/Skills/Skills.tsx'
import { Contacts } from './Pages/Landing/Contacts/Contacts.tsx'
import { Footer } from './Pages/Landing/Footer/Footer.tsx'

function App() {
  return (
    <div className="app" id="top">
      <Header />
      <main className="page-shell">
        <BaseInfo />
        <About />
        <Experience />
        <Skills />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}

export default App
