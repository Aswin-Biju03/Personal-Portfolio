import React, { useState, useEffect } from "react";
import { Github, Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].href.slice(1));
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-2 text-sm font-black text-white hover:text-violet transition-colors">
          <span className="text-violet">⌘</span>
          {profile.name.split(" ")[0]}
        </a>
        <div className="hidden items-center gap-7 text-xs font-bold text-zinc-300 md:flex">
          {navLinks.map((link) => {
            const isCurrent = activeSection === (link.href === "#about" ? "about" : link.href.slice(1));
            return (
              <a
                key={link.label}
                className={`hash-link transition-colors duration-200 ${isCurrent ? "text-violet font-semibold" : "text-zinc-300 hover:text-violet"}`}
                href={link.href}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <a
            className="icon-btn border border-white/10 hover:border-violet/40 text-zinc-300 hover:text-white transition-all flex items-center justify-center"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center border border-white/10 text-zinc-300 hover:border-violet/40 hover:text-white md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="border-b border-white/5 bg-ink/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-4 px-5 py-6 text-sm font-bold text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                className="hash-link w-fit hover:text-violet py-1 transition-colors"
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
