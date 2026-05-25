import { Hero } from '@/Sections/Hero'
import { About } from '@/Sections/About'
import { Project } from '@/Sections/Project'
import { Contact } from '@/Sections/Contact'
import { Eduacation } from '@/Sections/Education'
import { NavBar } from '@/layout/NavBar'



function App() {
  return (
    <div>
    <NavBar/>
     <main>
      <Hero/>
      <About/>
      <Project/>
      <Contact/>
      <Eduacation/>
    </main>
    </div>
  )
}

export default App

  