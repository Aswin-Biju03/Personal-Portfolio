import React from "react";

export default function RetroButton({
  children,
  href,
  onClick,
  muted = false,
  download = false,
  className = "",
  ...props
}) {
  // Base CSS classes from our styling sheet
  const baseClass = `retro-btn ${muted ? "muted" : ""} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={baseClass}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={baseClass}
      {...props}
    >
      {children}
    </button>
  );
}
