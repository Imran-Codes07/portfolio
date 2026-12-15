import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Proof from "./components/Proof";
import Work from "./components/Work";
import WorkIndex from "./components/WorkIndex";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Proof />
        <Work />
        <WorkIndex />
        <Approach />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
