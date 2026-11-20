import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { BackToTop, DevBanner, Footer } from "./components/Footer";

// Below-the-fold sections are code-split to keep the first paint fast.
const Venture = lazy(() => import("./components/Venture").then((m) => ({ default: m.Venture })));
const Projects = lazy(() => import("./components/projects/Projects").then((m) => ({ default: m.Projects })));
const Skills = lazy(() => import("./components/Skills").then((m) => ({ default: m.Skills })));
const Approach = lazy(() => import("./components/Sections").then((m) => ({ default: m.Approach })));
const Innovation = lazy(() => import("./components/Sections").then((m) => ({ default: m.Innovation })));
const Education = lazy(() => import("./components/Sections").then((m) => ({ default: m.Education })));
const Contact = lazy(() => import("./components/Contact").then((m) => ({ default: m.Contact })));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Venture />
          <Projects />
          <Skills />
          <Approach />
          <Innovation />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <DevBanner />
    </MotionConfig>
  );
}
