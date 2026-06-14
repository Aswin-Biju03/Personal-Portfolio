import React from "react";

export default function InfoLine({ icon: Icon, text, href }) {
  const content = (
    <>
      <Icon size={16} className="text-violet flex-shrink-0 transition-transform group-hover:scale-110 duration-200" />
      <span className="truncate">{text}</span>
    </>
  );

  if (href) {
    return (
      <a
        className="info-line group flex items-center gap-3 py-2 text-zinc-300 hover:text-violet transition-colors duration-200"
        href={href}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="info-line flex items-center gap-3 py-2 text-zinc-300 select-all">
      {content}
    </div>
  );
}
