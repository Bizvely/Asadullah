import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import ProofStrip from "../components/sections/ProofStrip";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import Experience from "../components/sections/Experience";
import Skills from "../components/sections/Skills";
import Education from "../components/sections/Education";
import StartProject from "../components/sections/StartProject";
import Footer from "../components/sections/Footer";

// পেজের সেকশনগুলো উপর থেকে নিচে যে ক্রমে সাজানো, এখানে সেই ক্রম
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ProofStrip />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <StartProject />
      <Footer />
    </main>
  );
}
