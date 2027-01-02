import { StrictMode, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Experience } from "./Experience";
import { Contributions } from "./Contributions";
import { Skills } from "./Skills";
import { Benchmark } from "./Benchmark";
import { About } from "./About";
import { Contact } from "./Contact";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.85 },
        });
        timeline
          .from(".intro > *", { y: 25, opacity: 0, stagger: 0.09 })
          .from(".stage img", { opacity: 0, y: 20 }, 0.18)
          .from(".glass", { opacity: 0, stagger: 0.08 }, 0.4);
        gsap.to(".threads", {
          yPercent: 15,
          rotation: 3,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
        gsap.utils
          .toArray<HTMLElement>("h2,article,.pr,.plot,.skill-row,.email")
          .forEach((el) => {
            gsap.from(el, {
              y: 26,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: el, start: "top 98%", once: true },
            });
          });
      },
      root,
    );
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      mm.revert();
    };
  }, []);
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div ref={root} id="home">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Contributions />
        <Benchmark />
        <Skills />
        <About />
      </main>
      <Contact />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Portfolio />
    </MotionConfig>
  </StrictMode>,
);
