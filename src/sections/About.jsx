import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BriefcaseBusiness, Code2, GraduationCap, Sparkles, Trophy } from "lucide-react";
import { EDUCATION, PROFILE } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const cardRef = useRef(null);
  const statsRef = useRef(null);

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
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { x: 50, opacity: 0, scale: 0.94 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 86%",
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
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#C6EBFD]/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-120px] h-72 w-72 rounded-full bg-[#FCE2DA]/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7AACEB]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#6F91BE] backdrop-blur-md">
            <Sparkles size={15} className="text-[#EF99B4]" />
            About &amp; Education
          </div>

          <h2 className="text-5xl font-bold tracking-tight text-[#24344D] md:text-7xl">
            Who am <span className="gradient-text">I?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#6D7F98] md:text-lg">
            A curious developer turning ideas into responsive, full-stack web experiences.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div ref={textRef}>
            <p className="text-lg leading-8 text-[#526982] md:text-xl">
              I&apos;m <span className="font-semibold text-[#B34F79]">{PROFILE.name}</span>, a{" "}
              <span className="font-semibold text-[#24344D]">
                Computer Science Engineering undergraduate (Class of 2028)
              </span>{" "}
              and Frontend Developer specializing in React.js, JavaScript (ES6+), HTML5, and CSS3,
              with foundational proficiency in SQL, Java, and Python.
            </p>

            <p className="mt-5 text-base leading-8 text-[#71839A] md:text-lg">
              {PROFILE.seeking} I enjoy building clean UI systems with Tailwind CSS, Context API,
              Axios, and React Hook Form while expanding into Node.js, Express.js, and MongoDB.
            </p>

            <div ref={statsRef} className="mt-9 grid gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="glass-card rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-2"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${
                      idx === 0
                        ? "bg-[#C6EBFD] text-[#5D8FCA]"
                        : "bg-[#FCE2DA] text-[#C66A87]"
                    }`}
                  >
                    {idx === 0 ? <GraduationCap size={22} /> : <Code2 size={22} />}
                  </div>

                  <span className="inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#6F91BE]">
                    {edu.year}
                  </span>

                  <h3 className="mt-2 font-bold text-[#24344D]">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-[#526982]">{edu.institution}</p>
                  <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#B34F79]">{edu.score}</span>
                    <span className="text-[#7A8CA1]">{edu.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={cardRef} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-7 shadow-[0_25px_70px_rgba(122,172,235,0.14)] backdrop-blur-xl md:p-9">
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#C6EBFD]/70" />
              <div className="absolute -bottom-24 -left-20 h-48 w-48 rounded-full bg-[#FCE2DA]/70" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0FFFA] text-[#5D8FCA]">
                    <BriefcaseBusiness size={26} />
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FF] px-3.5 py-1.5 text-xs font-bold text-[#6B54A8]">
                    <Trophy size={14} />
                    500+ CodeChef
                  </div>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#24344D] md:text-3xl">
                  My Developer Journey
                </h3>

                <p className="mt-4 leading-7 text-[#71839A]">
                  From mastering responsive frontend interfaces to shipping full-stack MERN
                  applications with AI insights and practicing Java DSA daily.
                </p>

                <div className="mt-7 space-y-5">
                  <div className="flex gap-4">
                    <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-[#7AACEB] shadow-[0_0_0_5px_rgba(122,172,235,0.14)]" />
                    <div>
                      <p className="font-semibold text-[#24344D]">
                        Frontend Engineering Specialty
                      </p>
                      <p className="mt-0.5 text-sm text-[#8191A4]">
                        React.js • JavaScript (ES6+) • Tailwind CSS • Context API • React Hook Form
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-[#EF99B4] shadow-[0_0_0_5px_rgba(239,153,180,0.14)]" />
                    <div>
                      <p className="font-semibold text-[#24344D]">
                        Expanding into Full-Stack Backend
                      </p>
                      <p className="mt-0.5 text-sm text-[#8191A4]">
                        Node.js • Express.js • MongoDB • REST APIs • SQL
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-[#BFAEE4] shadow-[0_0_0_5px_rgba(191,174,228,0.16)]" />
                    <div>
                      <p className="font-semibold text-[#24344D]">
                        DSA &amp; Core CS Foundations
                      </p>
                      <p className="mt-0.5 text-sm text-[#8191A4]">
                        Java DSA (500+ CodeChef) • Python • OOP • OS • DBMS
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
