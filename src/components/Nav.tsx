"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur-md bg-bg/70 border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16">
        <a href="#top" className="font-mono text-accent text-lg font-semibold tracking-tight">
          {profile.initials}<span className="text-white">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="text-sm text-muted hover:text-white transition-colors">
              <span className="font-mono text-accent mr-1">0{i + 1}.</span>
              {l.label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost text-xs">
            Resume
          </a>
        </nav>

        <button className="md:hidden text-white" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-bg/95 backdrop-blur">
          <nav className="container-x py-6 flex flex-col gap-4">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-muted hover:text-white"
              >
                <span className="font-mono text-accent mr-2">0{i + 1}.</span>
                {l.label}
              </a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost text-xs w-fit">
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
