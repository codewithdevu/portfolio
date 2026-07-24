"use client";

import { useState } from "react";
import { Mail, Phone, Check, Copy } from "lucide-react";
import { FaGithub , FaLinkedin , FaTwitter } from "react-icons/fa6";

const EMAIL = "divyanshyadav8302@gmail.com";
const PHONE = "+91-8302949280";
const LINKEDIN = "https://www.linkedin.com/in/divyansh-yadav-08649b322/";

const SOCIALS = [
  { icon: FaGithub, href: "https://github.com/codewithdevu", label: "GitHub" },
  { icon: FaLinkedin, href: "https://x.com/divyansh_devv", label: "X" },
  { icon: FaTwitter, href: LINKEDIN, label: "LinkedIn" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — mailto link below still works
    }
  };

  return (
    <section id="contact" className="bg-[#0A0E14] px-6 py-28">
      <div className="mx-auto max-w-3xl text-center">
        {/* CTA banner, matching the "Ready to start on a project?" pattern */}
        <div className="relative overflow-hidden rounded-2xl border border-[#1E2733] bg-[#10161D] px-8 py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(#8A94A3 1px, transparent 1px), linear-gradient(90deg, #8A94A3 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <p className="relative font-mono text-sm text-[#F5A623]">// contact</p>
          <h2 className="relative mt-3 font-[Space_Grotesk,sans-serif] text-3xl font-medium tracking-tight text-[#E7EAEE] sm:text-4xl">
            Ready to start on a project?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#8A94A3]">
            Open to MERN / Next.js roles and freelance builds — especially
            anything touching real-time data, queues, or media pipelines.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#1E2733] px-6 py-3 font-mono text-[13px] text-[#E7EAEE] transition-colors hover:border-[#F5A623]/50 hover:text-[#F5A623]"
            >
              Connect on LinkedIn
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 rounded-full bg-[#F5A623] px-6 py-3 font-mono text-[13px] font-medium text-[#0A0E14] transition-transform hover:-translate-y-0.5"
            >
              <Mail size={15} />
              Message Me
            </a>
          </div>
        </div>

        {/* Direct details */}
        <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 rounded-xl border border-[#1E2733] bg-[#10161D] p-6 text-left font-mono text-[13px]">
          <div className="flex items-center justify-between gap-3 text-[#8A94A3]">
            <span className="flex items-center gap-3">
              <Mail size={14} className="text-[#4ADE80]" />
              <a href={`mailto:${EMAIL}`} className="hover:text-[#E7EAEE]">
                {EMAIL}
              </a>
            </span>
            <button
              onClick={copyEmail}
              aria-label="Copy email"
              className="text-[#4A5568] hover:text-[#F5A623]"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <div className="flex items-center gap-3 text-[#8A94A3]">
            <Phone size={14} className="text-[#4ADE80]" />
            <a href={`tel:${PHONE}`} className="hover:text-[#E7EAEE]">
              {PHONE}
            </a>
          </div>
          <div className="flex items-center gap-3 text-[#8A94A3]">
            <span className="ml-[1px] h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            <span>Ajmer, Rajasthan, India</span>
          </div>
        </div>

        <div className="mt-9 flex items-center justify-center gap-4">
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
    </section>
  );
}