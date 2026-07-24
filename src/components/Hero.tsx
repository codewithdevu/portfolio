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
  {
    icon: Mail,
    href: "mailto:divyanshyadav8302@gmail.com",
    label: "Email",
  },
];
 
const PIPELINE_STAGES = ["upload", "queue", "transcode", "cdn", "live"];
 
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#0A0E14] px-6 pt-24"
    >
      {/* ambient grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#8A94A3 1px, transparent 1px), linear-gradient(90deg, #8A94A3 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
 
      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Left: identity */}
        <div>
          <div className="mb-6 h-20 w-20 overflow-hidden rounded-full border-2 border-[#F5A623]/50 bg-[#10161D]">
            {/* Drop your photo at /public/profile.jpg — swap the src if you use a different name/path */}
            <Image
              src="/profile.jpg"
              alt="Divyansh Yadav"
              width={80}
              height={80}
              className="h-full w-full object-cover"
              priority
            />
          </div>
 
          <p className="font-mono text-sm text-[#4ADE80]">
            <span className="text-[#4A5568]">divyansh@dev</span>
            <span className="text-[#4A5568]">:~$</span> whoami
          </p>
 
          <h1 className="mt-4 font-[Space_Grotesk,sans-serif] text-5xl font-medium leading-[1.05] tracking-tight text-[#E7EAEE] sm:text-6xl lg:text-7xl">
            Divyansh
            <br />
            Yadav
          </h1>
 
          <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-[#F5A623]">
            MERN Stack Software Engineer
          </p>
 
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#8A94A3]">
            I build backend-heavy web systems that hold up under real load —
            async processing pipelines, streaming infrastructure, and
            full-stack products with Next.js, Node.js, and MongoDB at the
            core.
          </p>
 
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-md bg-[#F5A623] px-5 py-3 font-mono text-[13px] font-medium text-[#0A0E14] transition-transform hover:-translate-y-0.5"
            >
              view projects
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="rounded-md border border-[#1E2733] px-5 py-3 font-mono text-[13px] text-[#E7EAEE] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              get in touch
            </a>
          </div>
 
          <div className="mt-10 flex items-center gap-4">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-md border border-[#1E2733] p-2.5 text-[#8A94A3] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
 
        {/* Right: pipeline signature diagram */}
        <div className="relative rounded-xl border border-[#1E2733] bg-[#10161D]/60 p-6 backdrop-blur-sm">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5568]">
            // request lifecycle
          </p>
 
          <div className="relative flex flex-col gap-0">
            {PIPELINE_STAGES.map((stage, i) => (
              <div key={stage} className="relative flex items-center gap-4 pb-9 last:pb-0">
                {i < PIPELINE_STAGES.length - 1 && (
                  <span
                    className="absolute left-[7px] top-4 h-full w-[2px] bg-[#1E2733]"
                    aria-hidden
                  />
                )}
                <span
                  className="relative z-10 h-4 w-4 shrink-0 rounded-full border-2 border-[#F5A623] bg-[#0A0E14]"
                  style={{
                    animation: `pulse-node 2.4s ease-in-out ${i * 0.4}s infinite`,
                  }}
                />
                <span className="font-mono text-sm text-[#E7EAEE]">
                  {stage}
                </span>
                {stage === "live" && (
                  <span className="ml-auto rounded-full bg-[#4ADE80]/10 px-2 py-0.5 font-mono text-[10px] text-[#4ADE80]">
                    200 OK
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
 
      {/* GitHub activity — pulls your real contribution history */}
      <div className="relative mx-auto mt-16 w-full max-w-6xl rounded-xl border border-[#1E2733] bg-[#10161D]/60 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5568]">
            // github activity
          </p>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-[#8A94A3] hover:text-[#F5A623]"
          >
            @{GITHUB_USERNAME}
          </a>
        </div>
        <div className="overflow-x-auto">
          {/* Free public SVG contribution chart, no API key or extra package needed */}
          <img
            src={`https://ghchart.rshah.org/F5A623/${GITHUB_USERNAME}`}
            alt={`${GITHUB_USERNAME} GitHub contribution graph`}
            className="min-w-[640px]"
          />
        </div>
      </div>
 
      <style jsx>{`
        @keyframes pulse-node {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(245, 166, 35, 0.35);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(245, 166, 35, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
 