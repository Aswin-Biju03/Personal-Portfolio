import React from "react";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { profile } from "../data/portfolioData";
import DeveloperStage from "./DeveloperStage";
import RetroButton from "./ui/RetroButton";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-7xl items-start gap-12 px-5 pb-20 pt-36 lg:grid-cols-[0.95fr_1.05fr] lg:px-8"
    >
      <div className="relative z-10">
        <p className="mb-6 text-xs font-mono text-zinc-400 select-none">
          ~/portfolio <span className="text-violet">main</span> $ whoami
        </p>
        <h1 className="max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl tracking-tight">
          Hi, I am <span className="text-violet">{profile.name}</span>, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet via-fuchsia-400 to-purple-400 font-extrabold">Full Stack Developer</span>.
        </h1>
        <p className="mt-7 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          I build high-performance user interfaces, RESTful APIs, real-time channels, and full-stack software products using React, Node.js, Express, MongoDB, Flask, and SQL.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <RetroButton href="#projects">
            Scroll Down <ArrowDown size={15} className="animate-bounce" />
          </RetroButton>
          <RetroButton href={profile.resume} target="_blank" rel="noreferrer" muted>
            Resume.pdf <FileText size={15} />
          </RetroButton>
          <RetroButton href="#contact" muted>
            Let's Talk <Mail size={15} />
          </RetroButton>
        </div>
      </div>
      <DeveloperStage />
    </section>
  );
}
