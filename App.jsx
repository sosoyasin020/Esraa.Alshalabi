import Footer from "./components/footer/Footer"
import NavBar from "./components/global/NavBar/NavBar"
import Hero from "./components/hero/Hero"
import NewLetter from "./components/NewLetter/NewLetter"
import Projects from "./components/Projects/Projects"
import Skills from "./components/Skills/Skills"
import TopNav from "./components/topBar/TopNav"







function App() {
 

  return (
    <>
    <TopNav/>
      <NavBar/>
      <Hero/>
      <Skills/>
      <Projects/>
      <NewLetter/>
      <Footer/>
    </>
  )
}

export default App
