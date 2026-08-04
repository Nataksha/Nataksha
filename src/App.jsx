import About from "./components/about";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Project from "./components/project"; // ✅ import this
import Skills from "./components/skills";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Project /> {/* ✅ use Project */}
      <Contact />
      <Footer />
    </>
  );
}

export default App;
