import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Cpu, Database, Layers, Sparkles, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  frontend: Layers,
  backend: Database,
  languages: Code2,
  tools: Wrench,
};

const MARQUEE_ITEMS = [
  "React.js",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Context API",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "Java (DSA)",
  "Python",
  "SQL",
  "Git & GitHub",
  "Postman",
];

function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);
  const [activeTab, setActiveTab] = useState("all");

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 65, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 55, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(1.25)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="pointer-events-none absolute left-[-150px] top-40 h-96 w-96 rounded-full bg-[#C6EBFD]/45 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-[-130px] h-96 w-96 rounded-full bg-[#FCE2DA]/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7AACEB]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#6F91BE] backdrop-blur-md">
            <Sparkles size={15} className="text-[#EF99B4]" />
            Technical Toolkit
          </div>

          <h2 className="text-5xl font-bold tracking-tight text-[#24344D] md:text-7xl">
            Skills &amp; <span className="gradient-text">Stack</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#6D7F98] md:text-lg">
            Frontend craftsmanship paired with growing full-stack backend skills and strong CS
            fundamentals.
          </p>
        </div>

        <div className="mb-12 overflow-hidden rounded-full border border-white/80 bg-white/60 py-3 shadow-sm backdrop-blur-md">
          <div className="animate-marquee gap-4 px-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#365578] shadow-2xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#EF99B4]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {[
            { id: "all", label: "All Skills" },
            { id: "frontend", label: "Frontend" },
            { id: "backend", label: "Backend & DB" },
            { id: "languages", label: "Languages" },
            { id: "tools", label: "Tools & Core CS" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-[#24344D] text-white shadow-md"
                  : "border border-white/80 bg-white/70 text-[#6D7F98] hover:bg-white hover:text-[#24344D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          ref={cardsRef}
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? "mx-auto max-w-2xl grid-cols-1"
              : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = ICON_MAP[category.id] || Cpu;
            return (
              <div
                key={category.id}
                className="glass-card group rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(122,172,235,0.16)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                      style={{ backgroundColor: category.bg, color: category.color }}
                    >
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#24344D]">{category.title}</h3>
                      <span
                        className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: category.bg, color: category.color }}
                      >
                        {category.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-[#E6EDF5] bg-white/85 px-3.5 py-2 text-sm font-medium text-[#365578] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6EBFD] hover:bg-[#F5FAFE]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
