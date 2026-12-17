
import Skills from "./pages/Skills";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import "./style.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <div id="about">
        <About />
      </div>

      <div id="blog">
        <Blog />
      </div>

      <div id="skills">
        <Skills />
      </div>

      <div id="projects">
        <Projects />
      </div>

      <div id="contact">
        <Contact />
      </div>
    </>
  );
}

export default App;
