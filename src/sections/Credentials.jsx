import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, BadgeCheck, Sparkles, Trophy } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function Credentials() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const certsRef = useRef(null);
  const achievementsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      if (certsRef.current) {
        gsap.fromTo(
          certsRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: certsRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (achievementsRef.current) {
        gsap.fromTo(
          achievementsRef.current.children,
          { y: 50, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "back.out(1.25)",
            scrollTrigger: {
              trigger: achievementsRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#C6EBFD]/45 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#FCE2DA]/55 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7AACEB]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#6F91BE] backdrop-blur-md">
            <Sparkles size={15} className="text-[#EF99B4]" />
            Milestones &amp; Learning
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#24344D] md:text-6xl">
            Certifications &amp; <span className="gradient-text">Achievements</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#6D7F98] md:text-lg">
            Verified credentials in Generative AI and Python alongside consistent algorithmic
            problem solving.
          </p>
        </div>

        <div ref={achievementsRef} className="mb-8 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="glass-card flex items-center gap-6 rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div
                className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-3xl"
                style={{ backgroundColor: item.bg, color: item.accent }}
              >
                <Trophy size={20} className="mb-1" />
                <span className="text-xl font-black leading-none">{item.metric}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#24344D]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#6D7F98]">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div ref={certsRef} className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="glass-card group rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(122,172,235,0.14)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: cert.bg, color: cert.accent }}
                >
                  <Award size={23} />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-[#365578] shadow-2xs">
                  <BadgeCheck size={14} className="text-[#7AACEB]" />
                  {cert.issuer} • {cert.year}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#24344D]">{cert.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6D7F98]">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Credentials;
