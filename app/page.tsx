// Lighthouse (desktop, production build, targets: Perf >= 90, A11y >= 95, BP = 100, SEO = 100)
//   Performance:    TBD - run `npm run build && npm start`, then Chrome DevTools > Lighthouse
//   Accessibility:  TBD
//   Best Practices: TBD
//   SEO:            TBD

import dynamic from "next/dynamic";
import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import SelectedProjects from "./components/SelectedProjects";
import Skills from "./components/Skills";

const UpdaterCase = dynamic(() => import("./components/UpdaterCase"));
const PlacefyCase = dynamic(() => import("./components/PlacefyCase"));

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <UpdaterCase />
      <PlacefyCase />
      <SelectedProjects />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
