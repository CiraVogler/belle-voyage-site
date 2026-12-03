"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeTransition() {
  const bridge = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const contact = document.querySelector<HTMLElement>(".ct");
    const section = bridge.current;
    if (!hero || !contact || !section) return;
    const rail = hero.querySelector<HTMLElement>(".home-hero-rail");
    if (!rail) return;
    const syncJoin = () => {
      const railBox = rail.getBoundingClientRect();
      const heroBox = hero.getBoundingClientRect();
      const right = Math.max(0, window.innerWidth - railBox.right);
      hero.style.setProperty("--contact-exit-length", `${Math.max(0, heroBox.bottom - railBox.top - 8)}px`);
      section.style.setProperty("--contact-thread-right", `${right}px`);
      contact.style.setProperty("--contact-thread-right", `${right}px`);
    };
    const observer = new ResizeObserver(syncJoin);
    observer.observe(hero);
    observer.observe(rail);
    syncJoin();
    window.addEventListener("resize", syncJoin);
    const ctx = gsap.context(() => {
      gsap.to(hero, {
        backgroundPosition: "center 62%",
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".home-hero-content", {
        y: -55, opacity: 0.45, ease: "none",
        scrollTrigger: { trigger: hero, start: "45% top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".home-park path, .home-park rect", { strokeDasharray: "1", strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: section, start: "top 92%", end: "bottom 65%", scrub: true },
      });
      // Keep the connector visible through the entire bridge; a scaleY reveal
      // previously left an apparent gap before its scroll trigger began.
      gsap.fromTo(".ct-inner", { y: 48, opacity: 0.65 }, {
        y: 0, opacity: 1, ease: "power2.out", duration: 1,
        scrollTrigger: { trigger: contact, start: "top 85%", toggleActions: "play none none reverse" },
      });
    });
    return () => {
      ctx.revert();
      observer.disconnect();
      window.removeEventListener("resize", syncJoin);
    };
  }, []);
  return (
    <section className="home-transition" ref={bridge} aria-hidden="true">
      <div className="home-transition-glow" />
      <div className="home-transition-line" />
      <div style={{ position: "absolute", inset: "0 52px 0 20px", display: "grid", placeItems: "center", pointerEvents: "none" }}>
        <svg className="home-park" viewBox="0 0 360 150" style={{ width: "100%", maxWidth: 440, height: "90%", overflow: "visible" }} fill="none" stroke="#d9b985" strokeWidth=".85" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M0 123 Q90 114 180 123 T360 123 M0 143 Q90 132 180 140 T360 140" />
          <path pathLength="1" d="M69 120 V39 M69 76 L47 54 M69 63 L89 40 M69 13 C34 -3 13 32 32 54 C16 81 51 96 69 81 C95 98 126 70 109 52 C127 22 93 0 69 13Z" />
          <path pathLength="1" d="M292 122 V50 M292 86 L276 66 M292 75 L310 50 M292 20 C260 4 239 40 255 64 C239 90 275 102 292 88 C322 104 346 71 326 59 C344 29 317 5 292 20Z" />
          <rect pathLength="1" x="125" y="56" width="110" height="39" rx="2" />
          <path pathLength="1" d="M125 69 H235 M125 82 H235 M116 101 H244 V106 H116 Z M133 95 V101 M227 95 V101 M133 106 V122 M227 106 V122" />
          <path pathLength="1" d="M221 90 L220 87 L222.5 89 L224 86 L225.5 89 L228 87 L227 90 Z M221 92 H227" strokeWidth=".45" opacity=".8" />
        </svg>
      </div>

    </section>
  );
}
