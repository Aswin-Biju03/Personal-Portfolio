import React from "react";

export default function SectionHeading({ label, action, href = "#contact" }) {
  return (
    <div className="flex items-center justify-between gap-5 select-none">
      <div className="flex flex-1 items-center gap-4">
        <h2 className="whitespace-nowrap text-xl md:text-2xl font-black text-white tracking-wider">
          <span className="text-violet font-semibold">#</span>{label}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-violet/60 via-violet/20 to-transparent" />
      </div>
      {action && (
        <a
          className="hidden text-xs font-bold text-zinc-300 hover:text-violet sm:inline-flex items-center gap-1 transition-colors duration-200 group"
          href={href}
        >
          {action}{" "}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            ~~&gt;
          </span>
        </a>
      )}
    </div>
  );
}
