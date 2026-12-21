import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardRef = useRef(null);

  const [apiOnline, setApiOnline] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Internship / Job Opportunity",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.ok) setApiOnline(true);
      })
      .catch(() => setApiOnline(false));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 70, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Could not send your message. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          text: data.message || "Message saved! I will get back to you soon.",
        });
        setForm({
          name: "",
          email: "",
          topic: "Internship / Job Opportunity",
          message: "",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Backend server unreachable right now — you can email me directly at ${PROFILE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#C6EBFD]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#FCE2DA]/60 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-[#E0FFFA]/70 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div ref={headingRef} className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C6EBFD] bg-white/75 px-4 py-2 text-sm font-medium text-[#6D7F98] shadow-sm backdrop-blur-md">
            <Sparkles size={16} className="text-[#EF99B4]" />
            Let&apos;s connect
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#24344D] md:text-5xl lg:text-6xl">
            Let&apos;s create something{" "}
            <span className="gradient-text">amazing.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6D7F98] md:text-lg">
            Open to Software Development / Frontend Internships, Junior Developer roles, and
            full-stack collaborations.
          </p>
        </div>

        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[2rem] border border-white/75 bg-white/80 p-6 shadow-[0_25px_80px_rgba(122,172,235,0.18)] backdrop-blur-xl md:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C6EBFD]/60 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#FCE2DA]/70 blur-2xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0FFFA] text-[#24344D] shadow-sm">
                    <Send size={22} />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      apiOnline
                        ? "bg-[#E5F7EF] text-[#2F7A57]"
                        : "bg-[#F3F6FA] text-[#6D7F98]"
                    }`}
                  >
                    <Server size={12} />
                    {apiOnline ? "Express API Live" : "Direct Contact"}
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-[#24344D]">Get in touch</h3>
                <p className="mt-3 leading-7 text-[#6D7F98]">
                  Send a message right here (stored via the Node.js + Express backend) or reach me
                  directly via email or phone.
                </p>

                <div className="mt-7 space-y-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center justify-between rounded-2xl border border-[#E6EDF5] bg-white/85 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6EBFD] hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCE2DA] text-[#B34F79]">
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#71839A]">Email</p>
                        <p className="text-sm font-semibold text-[#24344D]">{PROFILE.email}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={18} className="text-[#7AACEB]" />
                  </a>

                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="group flex items-center justify-between rounded-2xl border border-[#E6EDF5] bg-white/85 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6EBFD] hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6EBFD] text-[#4776AE]">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#71839A]">Phone</p>
                        <p className="text-sm font-semibold text-[#24344D]">+91 {PROFILE.phone}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={18} className="text-[#7AACEB]" />
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#E6EDF5] bg-white/85 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0FFFA] text-[#4F927D]">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#71839A]">Location</p>
                      <p className="text-sm font-semibold text-[#24344D]">{PROFILE.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#E6EDF5] bg-white/90 p-6 shadow-sm md:p-7"
            >
              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#365578]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Ananya Sharma"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE6F2] bg-[#FAFBFD] px-4 py-2.5 text-sm text-[#24344D] outline-none transition focus:border-[#7AACEB] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#365578]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE6F2] bg-[#FAFBFD] px-4 py-2.5 text-sm text-[#24344D] outline-none transition focus:border-[#7AACEB] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-bold text-[#365578]">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#DCE6F2] bg-[#FAFBFD] px-4 py-2.5 text-sm text-[#24344D] outline-none transition focus:border-[#7AACEB] focus:bg-white"
                  >
                    <option>Internship / Job Opportunity</option>
                    <option>Full-Stack Project Collaboration</option>
                    <option>Freelance / UI Inquiry</option>
                    <option>Just Saying Hello</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-[#365578]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or idea..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#DCE6F2] bg-[#FAFBFD] px-4 py-2.5 text-sm text-[#24344D] outline-none transition focus:border-[#7AACEB] focus:bg-white"
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    className={`flex items-start gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                      status.type === "success"
                        ? "bg-[#E5F7EF] text-[#2F7A57]"
                        : "bg-[#FFF0F3] text-[#B34F79]"
                    }`}
                  >
                    {status.type === "success" && <CheckCircle2 size={16} className="shrink-0" />}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-[#24344D] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#344967] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={16} />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
