import Navbar from "./Navbars";
import Background from "./Background";
import Home from "./Home";
import About from "./About";
import Skills from "./skills";
import Projects from "./Projects";
import Educationjourney from "./edujourney";
import Contact from "./Contact";

export default function App() {
  return (
    <div className="app-shell">
      <a href="#Home" className="skip-link">
        Skip to main content
      </a>
      <Background />
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Educationjourney />
      </main>
      <Contact />
    </div>
  );
}
