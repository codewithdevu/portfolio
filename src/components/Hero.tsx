"use client";

import Image from "next/image";
import {  Mail,  ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";

const GITHUB_USERNAME = "codewithdevu";
 
const SOCIALS = [
  { icon: FaGithub, href: "https://github.com/codewithdevu", label: "GitHub" },
  { icon: FaTwitter, href: "https://x.com/divyansh_devv", label: "X" },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/divyansh-yadav-08649b322/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:divyanshyadav8302@gmail.com", label: "Email" },
];
 
export default function Hero() {
  return (
    <section id="home" className="relative bg-[#0A0E14]">
      {/* Full-bleed video/gradient banner */}
      <div className="relative flex h-[70vh] min-h-[480px] w-full items-center justify-center overflow-hidden">
        {/* Swap this for a <video> tag once you have banner footage:
            <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40">
              <source src="/banner.mp4" type="video/mp4" />
            </video>
        */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E14] via-[#12181f] to-[#0A0E14]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(#8A94A3 1px, transparent 1px), linear-gradient(90deg, #8A94A3 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E14] via-transparent to-transparent" />
      </div>
 
      {/* Centered identity block, overlapping the banner */}
      <div className="relative z-10 mx-auto -mt-28 flex max-w-2xl flex-col items-center px-6 text-center">
        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-[#0A0E14] bg-[#10161D] shadow-xl">
          {/* Drop your photo at /public/profile.jpg */}
          <Image
            src="/profile.jpg"
            alt="Divyansh Yadav"
            width={128}
            height={128}
            className="h-full w-full object-cover"
            priority
          />
        </div>
 
        <h1 className="mt-6 font-[Space_Grotesk,sans-serif] text-4xl font-medium tracking-tight text-[#E7EAEE] sm:text-5xl">
          Divyansh Yadav
        </h1>
 
        <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-[#F5A623]">
          MERN Stack Software Engineer
        </p>
 
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#8A94A3]">
          I build backend-heavy web systems that hold up under real load —
          async processing pipelines, streaming infrastructure, and
          full-stack products with Next.js, Node.js, and MongoDB at the core.
        </p>
 
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="group flex items-center gap-2 rounded-full bg-[#F5A623] px-6 py-3 font-mono text-[13px] font-medium text-[#0A0E14] transition-transform hover:-translate-y-0.5"
          >
            Hire Me Now
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#projects"
            className="rounded-full border border-[#1E2733] px-6 py-3 font-mono text-[13px] text-[#E7EAEE] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
          >
            View Projects
          </a>
        </div>
 
        <div className="mt-8 flex items-center justify-center gap-4">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-full border border-[#1E2733] p-2.5 text-[#8A94A3] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
 
      {/* GitHub Contributions — own section, same as the reference site */}
      <div className="relative z-10 mx-auto mt-20 max-w-4xl px-6 pb-24 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5568]">
          GitHub Contributions
        </p>
        <h2 className="mt-2 font-[Space_Grotesk,sans-serif] text-2xl font-medium text-[#E7EAEE]">
          A year of commits
        </h2>
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#1E2733] bg-[#10161D]/60 p-6">
          <img
            src={`https://ghchart.rshah.org/F5A623/${GITHUB_USERNAME}`}
            alt={`${GITHUB_USERNAME} GitHub contribution graph`}
            className="mx-auto min-w-[640px]"
          />
        </div>
      </div>
    </section>
  );
}