import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function Projects() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const featuredRef = useRef(null);

  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 70, opacity: 0 },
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

      if (featuredRef.current) {
        gsap.fromTo(
          featuredRef.current,
          { y: 70, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featuredRef.current,
              start: "top 82%",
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
      id="projects"
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="pointer-events-none absolute left-[-160px] top-40 h-96 w-96 rounded-full bg-[#C6EBFD]/45 blur-3xl" />
      <div className="pointer-events-none absolute right-[-150px] top-[45%] h-96 w-96 rounded-full bg-[#FCE2DA]/55 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7AACEB]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#6F91BE] backdrop-blur-md">
            <Sparkles size={15} className="text-[#EF99B4]" />
            Things I&apos;ve built
          </div>

          <h2 className="text-5xl font-bold tracking-tight text-[#24344D] md:text-7xl">
            Selected <span className="gradient-text">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#6D7F98] md:text-lg">
            Full-stack applications crafted with React, Node.js, Express, and MongoDB.
          </p>
        </div>

        {featuredProject && (
          <div
            ref={featuredRef}
            className="mb-10 overflow-hidden rounded-[2.25rem] border border-white/85 bg-white/80 shadow-[0_25px_75px_rgba(122,172,235,0.16)] backdrop-blur-xl"
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="p-7 md:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#E0FFFA] px-3.5 py-1 text-xs font-bold text-[#3D7D6A]">
                    {featuredProject.status}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-[#7AACEB]">
                    FEATURED FULL-STACK PROJECT
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-bold text-[#24344D] md:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-1 text-base font-medium text-[#B34F79]">
                  {featuredProject.subtitle}
                </p>

                <p className="mt-4 leading-7 text-[#5E728D]">{featuredProject.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {featuredProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A5E78]">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#7AACEB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {featuredProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-xl border border-[#E6EDF5] bg-[#F8FBFF] px-3 py-1.5 text-xs font-semibold text-[#365578]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={featuredProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn group inline-flex items-center gap-2 rounded-full border border-[#7AACEB]/35 bg-gradient-to-r from-[#C6EBFD] to-[#E0FFFA] px-6 py-3 text-sm font-semibold text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span>Live Demo</span>
                    <ExternalLink
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>

                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8E5F3] bg-white px-6 py-3 text-sm font-semibold text-[#24344D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7AACEB]"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div
                className={`relative flex min-h-[280px] flex-col justify-between bg-gradient-to-br ${featuredProject.gradient} p-8 md:p-10`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-5xl font-black text-[#24344D]/15">
                    {featuredProject.number}
                  </span>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#24344D] backdrop-blur-sm">
                    MERN + AI Insights
                  </span>
                </div>

                <div className="my-6 space-y-3">
                  <div className="glass-card rounded-2xl p-4">
                    <p className="text-xs font-semibold text-[#71839A]">Architecture</p>
                    <p className="mt-1 text-sm font-bold text-[#24344D]">
                      React Context API → Axios → Node/Express → MongoDB
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl p-4">
                    <p className="text-xs font-semibold text-[#71839A]">Security &amp; AI</p>
                    <p className="mt-1 text-sm font-bold text-[#24344D]">
                      Google Sign-In • Email OTP Reset • Unusual Spend Alerts
                    </p>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#526982]">
                  Deployed on Vercel: spendwise-student.vercel.app
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
