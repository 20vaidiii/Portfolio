import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowRight,
  Code2,
  Database,
  FileText,
  Heart,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Trophy,
  UserRound,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import ResumeModal from "../components/ResumeModal";

const ROLES = [
  "Frontend Developer (React.js)",
  "Aspiring Full-Stack Engineer",
  "MERN Stack Builder",
  "Java DSA Problem Solver",
];

function Hero() {
  const heroRef = useRef(null);
  const badgeRefs = useRef([]);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);
  const socialRef = useRef(null);
  const imageRef = useRef(null);
  const decorationsRef = useRef(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [kudos, setKudos] = useState(24);
  const [kudosAnimating, setKudosAnimating] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch("/api/kudos")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.kudos === "number") {
          setKudos(data.kudos);
        }
      })
      .catch(() => {});
  }, []);

  const handleSendKudos = async () => {
    setKudosAnimating(true);
    setKudos((prev) => prev + 1);
    setTimeout(() => setKudosAnimating(false), 450);

    try {
      const res = await fetch("/api/kudos", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.kudos === "number") setKudos(data.kudos);
      }
    } catch {
      // Optimistic update already applied
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .fromTo(titleRef.current, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95 })
        .fromTo(subtitleRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "-=0.55")
        .fromTo(descriptionRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "-=0.4")
        .fromTo(buttonsRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "-=0.4")
        .fromTo(socialRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.4")
        .fromTo(imageRef.current, { x: 70, scale: 0.92, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 1.05 }, "-=0.95")
        .fromTo(
          badgeRefs.current.filter(Boolean),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, stagger: 0.1, ease: "back.out(1.7)" },
          "-=0.65"
        )
        .fromTo(decorationsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.9 }, "-=0.8");

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;
        gsap.to(badge, {
          y: index % 2 === 0 ? -10 : 10,
          duration: 2.6 + index * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.2,
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen overflow-hidden px-6 pb-20 pt-32 md:px-10 lg:px-16"
    >
      <div ref={decorationsRef} className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-28 h-72 w-72 rounded-full bg-[#C6EBFD]/55 blur-3xl" />
        <div className="absolute right-[-120px] top-40 h-80 w-80 rounded-full bg-[#FCE2DA]/65 blur-3xl" />
        <div className="absolute bottom-[-180px] left-[35%] h-96 w-96 rounded-full bg-[#E0FFFA]/75 blur-3xl" />
        <div
          className="absolute right-5 top-32 hidden h-28 w-28 opacity-40 md:block"
          style={{
            backgroundImage: "radial-gradient(#7AACEB 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-150px)] max-w-7xl items-center">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2">
          {/* Left Column */}
          <div className="relative">
            <div
              ref={(el) => {
                badgeRefs.current[0] = el;
              }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#EF99B4]/35 bg-white/75 px-4 py-2 text-xs font-semibold text-[#B34F79] shadow-sm backdrop-blur-md sm:text-sm"
            >
              <Sparkles size={15} className="text-[#EF99B4]" />
              <span>B.Tech CSE &apos;28</span>
              <span className="text-[#EF99B4]">•</span>
              <span>React &amp; Full-Stack Developer</span>
            </div>

            <div ref={titleRef}>
              <p
                ref={subtitleRef}
                className="mb-2 text-2xl font-medium tracking-tight text-[#24344D] md:text-3xl"
              >
                Hello, I&apos;m
              </p>

              <h1 className="gradient-text text-[4rem] font-bold leading-[0.92] tracking-[-0.06em] sm:text-[5.5rem] md:text-[6.5rem] lg:text-[7rem]">
                {PROFILE.firstName}
                <span className="text-[#EF99B4]">.</span>
              </h1>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-2xl border border-[#7AACEB]/30 bg-[#E7F5FF]/70 px-4 py-2 text-base font-semibold text-[#3C6FA8] shadow-sm backdrop-blur-sm transition-all duration-500 md:text-lg">
                <Code2 size={18} className="text-[#7AACEB]" />
                <span key={roleIndex}>{ROLES[roleIndex]}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-2xl border border-white/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-[#6D7F98] backdrop-blur-sm">
                <MapPin size={14} className="text-[#EF99B4]" />
                {PROFILE.location}
              </span>
            </div>

            <p
              ref={descriptionRef}
              className="mt-6 max-w-xl text-base leading-7 text-[#5E728D] md:text-lg"
            >
              {PROFILE.objective}
            </p>

            {/* Action Buttons */}
            <div ref={buttonsRef} className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="shimmer-btn group flex items-center gap-2.5 rounded-full bg-[#EF99B4] px-7 py-3.5 font-semibold text-white shadow-[0_12px_30px_rgba(239,153,180,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e887a8] hover:shadow-[0_18px_35px_rgba(239,153,180,0.38)]"
              >
                View My Projects
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#about"
                className="flex items-center gap-2 rounded-full border border-[#BFAEE4] bg-white/75 px-6 py-3.5 font-semibold text-[#24344D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#BFAEE4] hover:text-white"
              >
                <UserRound size={18} />
                About Me
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="shimmer-btn flex items-center gap-2 rounded-full border border-[#C6EBFD] bg-gradient-to-r from-[#E7F5FF] to-[#FCE2DA]/70 px-6 py-3.5 font-semibold text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7AACEB] hover:shadow-md"
              >
                <FileText size={18} className="text-[#5D8FCA]" />
                Resume
              </button>

              <button
                type="button"
                onClick={handleSendKudos}
                aria-label="Send appreciation sparkle"
                className={`group flex items-center gap-2 rounded-full border border-[#FCE2DA] bg-white/85 px-4 py-3.5 text-sm font-semibold text-[#B34F79] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF99B4] hover:bg-[#FFF3F6] ${
                  kudosAnimating ? "scale-105" : ""
                }`}
              >
                <Heart
                  size={16}
                  className={`transition-transform duration-300 ${
                    kudosAnimating ? "scale-125 fill-[#EF99B4] text-[#EF99B4]" : "text-[#EF99B4]"
                  }`}
                />
                <span>{kudos}</span>
              </button>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 items-center justify-center rounded-full border border-[#E5DFF0] bg-white/75 px-4 text-xs font-bold text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF99B4] hover:bg-[#FCE2DA] hover:text-[#B34F79]"
              >
                GitHub
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 items-center justify-center rounded-full border border-[#E5DFF0] bg-white/75 px-4 text-xs font-bold text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7AACEB] hover:bg-[#C6EBFD] hover:text-[#4776AE]"
              >
                LinkedIn
              </a>

              <a
                href={PROFILE.socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeChef"
                className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#E5DFF0] bg-white/75 px-4 text-xs font-bold text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BFAEE4] hover:bg-[#EFE9FF] hover:text-[#6B54A8]"
              >
                <Trophy size={14} />
                CodeChef (500+)
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Vaidehi"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DFF0] bg-white/75 text-[#24344D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7AACEB] hover:bg-[#C6EBFD] hover:text-[#4776AE]"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div
            ref={imageRef}
            className="relative mx-auto flex w-full max-w-xl items-center justify-center"
          >
            <div className="absolute h-[330px] w-[330px] rounded-[45%_55%_60%_40%] bg-[#EF99B4]/20 blur-[1px] md:h-[460px] md:w-[460px]" />
            <div className="absolute -right-4 top-4 h-[280px] w-[280px] rounded-[60%_40%_45%_55%] bg-[#C6EBFD]/80 md:h-[380px] md:w-[380px]" />

            <div className="relative z-10 flex h-[360px] w-[290px] items-center justify-center overflow-hidden rounded-[48%_48%_42%_42%] border-[8px] border-white bg-gradient-to-br from-[#C6EBFD] via-[#E0FFFA] to-[#FCE2DA] shadow-[0_25px_70px_rgba(122,172,235,0.22)] md:h-[490px] md:w-[380px]">
              <img
                src="/profile.jpg"
                alt="Vaidehi Gour"
                className="h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center bg-gradient-to-br from-[#C6EBFD] via-[#E0FFFA] to-[#FCE2DA] text-center">
                <Code2 size={70} strokeWidth={1.2} className="text-[#7AACEB]" />
                <p className="mt-3 text-lg font-semibold text-[#5D7696]">Vaidehi Gour</p>
              </div>
            </div>

            <div
              ref={(el) => {
                badgeRefs.current[1] = el;
              }}
              className="glass-card absolute -left-2 top-12 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C6EBFD] text-[#4776AE]">
                <Code2 size={16} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#24344D]">React.js &amp; Tailwind</p>
                <p className="text-[11px] text-[#71839A]">Frontend Specialty</p>
              </div>
            </div>

            <div
              ref={(el) => {
                badgeRefs.current[2] = el;
              }}
              className="glass-card absolute -right-2 bottom-20 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E0FFFA] text-[#4F927D]">
                <Server size={16} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#24344D]">Node, Express &amp; MongoDB</p>
                <p className="text-[11px] text-[#71839A]">Full-Stack APIs</p>
              </div>
            </div>

            <div
              ref={(el) => {
                badgeRefs.current[3] = el;
              }}
              className="glass-card absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FCE2DA] text-[#B34F79]">
                <Database size={14} />
              </span>
              <span className="text-xs font-bold text-[#24344D]">500+ CodeChef • 7.47 CGPA</span>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}

export default Hero;
