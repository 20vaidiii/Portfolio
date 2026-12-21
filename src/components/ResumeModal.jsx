import React, { useEffect } from "react";
import { Download, ExternalLink, Mail, MapPin, Phone, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const project = PROJECTS[0];

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#24344D]/40 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vaidehi Gour Resume"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/80 bg-[#fffaf8] p-6 shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Actions */}
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#E6EDF5] pb-4 print:hidden">
          <span className="rounded-full bg-[#E7F5FF] px-3.5 py-1 text-xs font-bold text-[#3C6FA8]">
            Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6EBFD] bg-gradient-to-r from-[#E7F5FF] to-[#E0FFFA] px-4 py-2 text-xs font-semibold text-[#24344D] shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Download size={14} />
              Save / Print PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#24344D] shadow-2xs transition hover:bg-[#FCE2DA]"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="border-b border-[#E6EDF5] pb-5">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#24344D]">
            {PROFILE.name}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#B34F79]">
            Frontend Developer (React) | Aspiring Full-Stack Developer | B.Tech CSE
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#526982]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-[#7AACEB]" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone size={13} className="text-[#7AACEB]" />
              {PROFILE.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail size={13} className="text-[#7AACEB]" />
              {PROFILE.email}
            </span>
          </div>
        </div>

        {/* Career Objective */}
        <div className="mt-5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
            Career Objective
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#4A5E78]">
            {PROFILE.objective} {PROFILE.seeking}
          </p>
        </div>

        {/* Education */}
        <div className="mt-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
            Education
          </h3>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-[#E6EDF5] bg-white/85 p-3.5"
              >
                <p className="text-sm font-bold text-[#24344D]">{edu.degree}</p>
                <p className="text-xs text-[#526982]">{edu.institution}</p>
                <p className="mt-1 text-xs font-semibold text-[#B34F79]">
                  {edu.year} • {edu.score}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mt-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
            Technical Skills
          </h3>
          <div className="mt-2.5 space-y-2 text-xs text-[#4A5E78]">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id} className="leading-5">
                <strong className="text-[#24344D]">{cat.title}: </strong>
                {cat.skills.join(", ")}
              </p>
            ))}
          </div>
        </div>

        {/* Project */}
        {project && (
          <div className="mt-6">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
              Project
            </h3>
            <div className="mt-2.5 rounded-2xl border border-[#E6EDF5] bg-white/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#24344D]">
                  {project.title} — {project.subtitle}
                </p>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#548bd1] hover:underline"
                  >
                    Live Demo <ExternalLink size={12} />
                  </a>
                )}
              </div>
              <p className="mt-1 text-xs font-medium text-[#71839A]">
                Tech Stack: {project.tech.join(", ")}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-[#4A5E78]">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Certifications & Achievements */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
              Certifications
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[#4A5E78]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong className="text-[#24344D]">{c.title}</strong> — {c.issuer} ({c.year})
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#548bd1]">
              Achievements
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[#4A5E78]">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  <strong className="text-[#24344D]">
                    {a.metric} {a.title}
                  </strong>{" "}
                  — {a.subtitle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
