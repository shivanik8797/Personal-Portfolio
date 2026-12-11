import Hero from '../sections/Hero';
import Highlights from '../sections/Highlights';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import Education from '../sections/Education';
import Certificates from '../sections/Certificates';
import GitHub from '../sections/GitHub';
import Contact from '../sections/Contact';
export default function Home() {
  return <>
    <Hero />
    <Highlights />
    <Projects />
    <About />
    <Skills />
    <Experience />
    <Education />
    <Certificates />
    <GitHub />
    <Contact />
  </>;
}
