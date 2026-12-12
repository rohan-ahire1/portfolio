import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { IntroWipe } from "@/components/IntroWipe";
import { Nav } from "@/components/Nav";
import { Now } from "@/components/Now";
import { Numbers } from "@/components/Numbers";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Work } from "@/components/Work";
import { MotionConfig } from "framer-motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroWipe />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Numbers />
        <Now />
        <Contact />
      </main>
    </MotionConfig>
  );
}
