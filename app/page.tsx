import { PortfolioEffects } from "../components/PortfolioEffects";
import { SiteHeader } from "../components/SiteHeader";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Philosophy } from "../components/Philosophy";
import { Skills } from "../components/Skills";
import { Process } from "../components/Process";
import { Work } from "../components/Work";
import { Assistnity } from "../components/Assistnity";
import { Homecare } from "../components/Homecare";
import { Journey } from "../components/Journey";
import { Contact } from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="pg">
        <Hero />
        <About />
        <Philosophy />
        <Skills />
        <Process />
        <Work />
        <Assistnity />
        <Homecare />
        <Journey />
        <Contact />
      </main>
      <PortfolioEffects />
    </>
  );
}
