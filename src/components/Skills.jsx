import React, { useState } from "react";
import {
  Flame,
  Database,
  FileCode2,
  Layers,
  Braces,
  Atom,
  TerminalSquare,
  Wind,
  GitBranch,
  Terminal
} from "lucide-react";
import { skills } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";

const SKILL_DETAILS = {
  HTML: { icon: FileCode2, color: "#e34c26", glow: "rgba(227, 76, 38, 0.25)" },
  CSS: { icon: Layers, color: "#264de4", glow: "rgba(38, 77, 228, 0.25)" },
  JavaScript: { icon: Braces, color: "#f7df1e", glow: "rgba(247, 223, 30, 0.2)" },
  "React.js": { icon: Atom, color: "#61dafb", glow: "rgba(97, 218, 251, 0.25)" },
  "Node.js": { icon: Terminal, color: "#339933", glow: "rgba(51, 153, 51, 0.25)" },
  "Express.js": { icon: Braces, color: "#ffffff", glow: "rgba(255, 255, 255, 0.2)" },
  MongoDB: { icon: Database, color: "#47a248", glow: "rgba(71, 162, 72, 0.25)" },
  MySQL: { icon: Database, color: "#00758f", glow: "rgba(0, 117, 143, 0.25)" },
  Python: { icon: TerminalSquare, color: "#3776ab", glow: "rgba(55, 118, 171, 0.25)" },
  Flask: { icon: Flame, color: "#ffffff", glow: "rgba(255, 255, 255, 0.2)" },
  Tailwind: { icon: Wind, color: "#06b6d4", glow: "rgba(6, 182, 212, 0.25)" },
  Git: { icon: GitBranch, color: "#f05032", glow: "rgba(240, 80, 50, 0.25)" }
};

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="section-wrap">
      <SectionHeading label="skills" />
      <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {skills.map((skill) => {
          const detail = SKILL_DETAILS[skill] || { icon: Terminal, color: "#c65dff", glow: "rgba(198, 93, 255, 0.25)" };
          const Icon = detail.icon;
          const isHovered = hoveredSkill === skill;

          return (
            <div
              className="skill-tile flex flex-col items-center justify-center p-5 cursor-default transition-all duration-300 hover:-translate-y-1.5"
              key={skill}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                borderColor: isHovered ? detail.color : "rgba(255, 255, 255, 0.15)",
                boxShadow: isHovered ? `0 0 25px ${detail.glow}` : undefined,
                color: isHovered ? detail.color : undefined
              }}
            >
              <span className="skill-glyph flex items-center justify-center transition-transform duration-300" style={{ color: detail.color }}>
                <Icon size={28} />
              </span>
              <span className="mt-3 text-xs md:text-sm font-semibold tracking-wider font-mono text-zinc-300 transition-colors uppercase">
                {skill.toLowerCase()}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
