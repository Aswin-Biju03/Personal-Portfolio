import React, { useState, useEffect } from "react";

export default function DeveloperStage() {
  const codeLines = [
    "const developer = {",
    "  name: 'Aswin Biju',",
    "  role: 'MERN Stack Developer',",
    "  skills: ['React', 'Node', 'MongoDB'],",
    "  passion: 'clean UX + robust APIs'",
    "};"
  ];

  const [visibleLines, setVisibleLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex >= codeLines.length) return;

    const currentLine = codeLines[currentLineIndex];
    const timeout = setTimeout(() => {
      if (currentCharIndex < currentLine.length) {
        setVisibleLines((prev) => {
          const updated = [...prev];
          if (!updated[currentLineIndex]) {
            updated[currentLineIndex] = "";
          }
          updated[currentLineIndex] += currentLine[currentCharIndex];
          return updated;
        });
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        setTimeout(() => {
          setCurrentLineIndex((prev) => prev + 1);
          setCurrentCharIndex(0);
        }, 150);
      }
    }, 30);

    return () => clearTimeout(timeout);
  }, [currentLineIndex, currentCharIndex]);

  return (
    <div className="developer-stage relative select-none">
      {/* Decorative elements */}
      <div className="corner-grid right-0 top-0" />
      <div className="corner-grid bottom-12 left-0" />
      <div className="wire-square one" />
      <div className="wire-square two" />

      {/* Profile photo — blended into the dark background */}
      <div className="profile-photo-wrap">
        <div className="profile-photo-glow" />
        <img
          src="/aswin-profile.png"
          alt="Aswin Biju"
          className="profile-photo"
          draggable="false"
        />
      </div>

      {/* Terminal card */}
      <div className="stage-terminal">
        <div className="terminal-bar">
          <span />
          <span />
          <span />
          <p>aswin@portfolio:~/src</p>
        </div>
        <div className="space-y-2 p-4 font-mono">
          {visibleLines.map((line, index) => (
            <p className="flex gap-3 text-xs" key={index}>
              <span className="text-zinc-600 select-none">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-zinc-200">
                {line}
                {index === currentLineIndex && (
                  <span className="inline-block w-1.5 h-4 ml-0.5 bg-violet animate-pulse align-middle" />
                )}
              </span>
            </p>
          ))}
          {currentLineIndex < codeLines.length && !visibleLines[currentLineIndex] && (
            <p className="flex gap-3 text-xs">
              <span className="text-zinc-600 select-none">
                {String(currentLineIndex + 1).padStart(2, "0")}
              </span>
              <span className="inline-block w-1.5 h-4 bg-violet animate-pulse" />
            </p>
          )}
        </div>
      </div>

      {/* Status strip */}
      <div className="stage-status">
        <span className="status-dot" />
        Currently working on <strong>Portfolio v2</strong>
      </div>
    </div>
  );
}
