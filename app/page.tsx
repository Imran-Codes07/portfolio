import AboutStrip from "./components/home/AboutStrip";
import CTA from "./components/home/CTA";
import Hero from "./components/home/Hero";
import Marquee from "./components/home/Marquee";
import Process from "./components/home/Process";
import Receipts from "./components/home/Receipts";
import SelectedWork from "./components/home/SelectedWork";
import Services from "./components/home/Services";
import Statement from "./components/home/Statement";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />
      <SelectedWork />
      <Services />
      <Process />
      <Receipts />
      <AboutStrip />
      <CTA />
    </>
  );
}
