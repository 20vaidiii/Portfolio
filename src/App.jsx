import React, { useEffect, useState } from "react";
import { ArrowUp, Code2, Heart } from "lucide-react";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Credentials from "./sections/Credentials";
import Contact from "./sections/Contact";

export default function App() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 500);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);
  return (
    <div className="page-background min-h-screen overflow-x-clip">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <CustomCursor />
      <Navbar />
      <main><Hero /><About /><Skills /><Projects /><Credentials /><Contact /></main>
      <footer className="site-footer">
        <a href="#home" className="footer-brand" aria-label="Back to home">
          <span className="footer-brand-icon"><Code2 size={17} /></span>
          <span>Vaidehi<span className="gradient-text">.dev</span></span>
        </a>
        <p>Designed with <Heart size={14} fill="currentColor" aria-label="love" /> and built with React, GSAP &amp; Express.</p>
        <span>© {new Date().getFullYear()} Vaidehi Gour · All rights reserved</span>
      </footer>
      <button type="button" className={`back-to-top ${showTop ? "is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" tabIndex={showTop ? 0 : -1}>
        <ArrowUp size={19} />
      </button>
    </div>
  );
}
