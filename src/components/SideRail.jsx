import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function SideRail() {
  return (
    <aside className="fixed left-6 bottom-0 z-40 hidden flex-col items-center gap-6 text-zinc-400 lg:flex select-none">
      <div className="flex flex-col gap-5">
        <a
          className="rail-icon hover:-translate-y-1 hover:text-violet transition-all duration-300"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Github size={18} />
        </a>
        <a
          className="rail-icon hover:-translate-y-1 hover:text-violet transition-all duration-300"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin size={18} />
        </a>
        <a
          className="rail-icon hover:-translate-y-1 hover:text-violet transition-all duration-300"
          href={`mailto:${profile.email}`}
          aria-label="Email"
        >
          <Mail size={18} />
        </a>
      </div>
      <div className="h-24 w-px bg-gradient-to-t from-violet/80 to-transparent" />
    </aside>
  );
}
