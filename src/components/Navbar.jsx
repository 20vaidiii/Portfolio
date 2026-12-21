import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Credentials", id: "credentials" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      ".navbar-container",
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    ).fromTo(
      ".nav-item",
      { y: -15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
      "-=0.4"
    );
    return () => tl.kill();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      let currentSection = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 180;
        if (window.scrollY >= sectionTop) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "px-4 pt-3 md:px-8" : "px-4 pt-5 md:px-10"
      }`}
    >
      <div
        className={`navbar-container mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 md:px-6 ${
          scrolled
            ? "border-white/80 bg-white/85 shadow-[0_10px_40px_rgba(122,172,235,0.15)] backdrop-blur-xl"
            : "border-transparent bg-white/50 backdrop-blur-md"
        }`}
      >
        <button
          onClick={() => handleNavigation("home")}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#7AACEB] shadow-md shadow-[#7AACEB]/20 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
            <span className="text-lg font-black text-white">V</span>
            <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-[#EF99B4] opacity-80" />
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-bold leading-none text-[#24344D]">Vaidehi Gour</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#71839A]">
              Full-Stack Dev
            </p>
          </div>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`nav-item relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeSection === item.id
                  ? "text-[#24344D]"
                  : "text-[#71839A] hover:bg-[#F5FAFE] hover:text-[#24344D]"
              }`}
            >
              {item.name}
              {activeSection === item.id && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#EF99B4]" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5FAFE] text-[#24344D] transition-all duration-300 hover:bg-[#EAF5FC] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-xl backdrop-blur-xl transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "max-h-[500px] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-3 opacity-0"
        }`}
      >
        <div className="space-y-1 p-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                activeSection === item.id
                  ? "bg-[#E0FFFA] text-[#24344D]"
                  : "text-[#71839A] hover:bg-[#F5FAFE] hover:text-[#24344D]"
              }`}
            >
              <span>{item.name}</span>
              {activeSection === item.id && (
                <span className="h-2 w-2 rounded-full bg-[#EF99B4]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
