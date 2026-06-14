import React from "react";
import { ArrowUpRight, FileText, GitCommit } from "lucide-react";
import { profile, timeline } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import RetroButton from "./ui/RetroButton";

export default function About() {
  return (
    <section id="about" className="section-wrap">
      <SectionHeading label="about-me" />
      <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6 text-sm md:text-base leading-relaxed text-zinc-400">
          <p className="text-white text-base md:text-lg font-bold">Hello, I am Aswin.</p>
          <p>
            I am a Full Stack Developer from Kottayam, Kerala, currently working
            at OmniAgentic Innovations.
          </p>
          <p>
            I enjoy building scalable web applications, responsive UIs, RESTful
            APIs, real-time features, and full-stack products that are simple to
            use and clean to maintain.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <RetroButton href={`mailto:${profile.email}`}>
              Message Me <ArrowUpRight size={15} />
            </RetroButton>
            <RetroButton href={profile.resume} target="_blank" rel="noreferrer" muted>
              Download CV <FileText size={15} />
            </RetroButton>
          </div>
        </div>
        <div className="relative pl-8 sm:pl-10 space-y-8 select-none">
          <div className="absolute left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-violet via-fuchsia-500 to-violet/20" />
          {timeline.map((item, index) => (
            <article className="relative group" key={item.title}>
              <div className="absolute -left-[30px] sm:-left-[34px] top-1.5 z-10 flex h-6 w-6 items-center justify-center bg-[#020202] border-2 border-violet rounded-full transition-transform group-hover:scale-125 duration-300">
                <GitCommit size={12} className="text-violet animate-pulse" />
              </div>
              <div className="retro-card p-5 transition-all duration-300 hover:border-violet/40">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-violet font-bold uppercase tracking-wider">
                      commit 0{timeline.length - index}
                    </span>
                    <h3 className="text-base md:text-lg font-black text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-fuchsia-400 font-mono">
                      {item.place}
                    </p>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono bg-white/5 border border-white/5 px-2 py-0.5">
                    {item.time}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-xs md:text-sm text-zinc-400">
                  {item.notes.map((note) => (
                    <li className="flex gap-2.5" key={note}>
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-violet rounded-full" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
