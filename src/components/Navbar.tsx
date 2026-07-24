"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "home", href: "#home" },
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];

const RESUME_URL = "/Divyansh-Yadav-Resume.pdf";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-[#1E2733] bg-[#0A0E14]/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo — terminal prompt style */}
        <a
          href="#home"
          className="group flex items-center gap-1 font-mono text-sm text-[#E7EAEE]"
        >
          <span className="text-[#F5A623]">~</span>
          <span className="text-[#4A5568]">/</span>
          <span className="transition-colors group-hover:text-[#F5A623]">
            divyansh
          </span>
          <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-[#F5A623]" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 font-mono text-[13px] md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-[#8A94A3] transition-colors hover:bg-[#10161D] hover:text-[#E7EAEE]"
              >
                <span className="text-[#4A5568]">/</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center md:flex">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-md border border-[#F5A623]/40 bg-[#F5A623]/10 px-4 py-2 font-mono text-[13px] text-[#F5A623] transition-colors hover:bg-[#F5A623]/20"
          >
            resume
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex items-center justify-center rounded-md p-2 text-[#E7EAEE] md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-[#1E2733] bg-[#0A0E14] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1 font-mono text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-[#8A94A3] hover:bg-[#10161D] hover:text-[#E7EAEE]"
                >
                  <span className="text-[#4A5568]">/</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-1.5 rounded-md border border-[#F5A623]/40 bg-[#F5A623]/10 px-4 py-2 text-[#F5A623]"
              >
                resume
                <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}