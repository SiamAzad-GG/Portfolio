import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/config/site";
import { Background } from "@/components/Background";
import { CinematicDepth } from "@/components/CinematicDepth";
import { BoxBounce } from "@/components/BoxBounce";
import { SignatureMotion } from "@/components/SignatureMotion";
import { CursorGlow } from "@/components/CursorGlow";
import { MotionToggle } from "@/components/MotionToggle";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import { Navbar } from "@/components/Navbar";
import { TVCharacter } from "@/components/TVCharacter";
import { Home } from "@/sections/Home";
import { About } from "@/sections/About";
import { Skill } from "@/sections/Skill";
import { Projects } from "@/sections/Projects";
import { Contact, Footer } from "@/sections/Contact";
gsap.registerPlugin(ScrollTrigger);
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE.title },
      { name: "description", content: SITE.description },
      { property: "og:title", content: SITE.title },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [motion, setMotion] = useState(true);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) setMotion(false);
  }, []);
  useEffect(() => {
    if (!motion) return;
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motion]);
  return (
    <>
      <WelcomeIntro motionEnabled={motion} />
      <Background motion={motion} />
      <CinematicDepth motion={motion} />
      <BoxBounce motion={motion} />
      <SignatureMotion motion={motion} />
      <Navbar />
      <TVCharacter motion={motion} />
      <main>
        <Home />
        <About />
        <Skill />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <MotionToggle enabled={motion} onToggle={() => setMotion((v) => !v)} />
      <CursorGlow enabled={motion} />
    </>
  );
}
