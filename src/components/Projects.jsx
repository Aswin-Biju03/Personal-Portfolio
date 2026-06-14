import React, { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/portfolioData";
import ProjectPreview from "./ProjectPreview";
import SectionHeading from "./ui/SectionHeading";

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section id="projects" className="section-wrap">
      <SectionHeading label="projects" action="View all" href="#contact" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const isHovered = hoveredProject === project.name;
          return (
            <article
              key={project.name}
              className="retro-card project-card flex flex-col justify-between overflow-hidden"
              onMouseEnter={() => setHoveredProject(project.name)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                boxShadow: isHovered ? `8px 8px 0 ${project.color}22` : undefined,
                borderColor: isHovered ? project.color : undefined
              }}
            >
              <div>
                <ProjectPreview command={project.command} isHovered={isHovered} />
                <div className="border-y border-white/5 bg-white/[0.01] px-4 py-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 border border-white/5 bg-white/[0.03] text-zinc-400 uppercase select-none"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-mono tracking-widest text-violet font-bold uppercase">
                    {project.type}
                  </p>
                  <h3 className="mt-2 text-lg font-black text-white tracking-wide">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-0 flex flex-wrap gap-2.5">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="mini-link flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 bg-zinc-900 border border-violet text-white font-bold hover:bg-violet/10 transition-colors"
                  >
                    Live <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="mini-link disabled flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 border border-white/10 text-zinc-500 font-bold select-none cursor-not-allowed">
                    Case Study
                  </span>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mini-link flex-1 py-1.5 text-center flex items-center justify-center gap-1.5 border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white font-bold transition-all"
                  >
                    Github <Github size={13} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
