import Footer from "@/components/layout/Footer";
import { DownloadSection } from "@/pages/Download/DownloadSection";
import { Landscape } from "@/components/marketing/Landscape";
import { HomeCtaButtons } from "../components/HomeCtaButtons";
import { AgentLogos } from "./AgentLogos";
import { UseCasesChapter } from "./UseCases";
import { FeaturesChapter } from "./FeatureTiles";
import { HeroSpace } from "./HeroSpace";
import { HomeFaq } from "./HomeFaq";
import { HomeGoals } from "./HomeGoals";
import { WorkChapter } from "./WorkChapter";
import { useReveal } from "./use_reveal";
import { useMistMotion } from "./use_mist_motion";
import "./midnight.css";

export function MidnightHome() {
  const ref = useMistMotion();
  useReveal(ref);
  return (
    <div ref={ref} className="mist-home">
      <section id="overview" className="mist-hero" aria-labelledby="mist-hero-title" data-mist-scene>
        <Landscape className="mist-hero-landscape" />
        <div className="mist-container mist-hero-copy">
          <h1 id="mist-hero-title">The space for humans and agents</h1>
          <p className="mist-hero-line">
            Bring your agents into one multiplayer platform with shared context, live artifacts, and powerful tools to
            collaborate in real time.
          </p>
          <HomeCtaButtons className="mist-hero-actions justify-center" />
        </div>
        <HeroSpace />
      </section>
      <AgentLogos />
      <div id="features">
        <WorkChapter />
        <FeaturesChapter />
      </div>
      <UseCasesChapter />
      <HomeGoals />
      <HomeFaq />
      <DownloadSection />
      <Footer className="bg-transparent" />
    </div>
  );
}
