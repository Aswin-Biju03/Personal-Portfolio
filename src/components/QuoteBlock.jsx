import React from "react";

export default function QuoteBlock() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-10 lg:px-8">
      <div className="quote-box relative overflow-hidden group border border-white/10 hover:border-violet/40 transition-colors duration-300">
        <span className="quote-mark left text-violet/40 select-none">“</span>
        <p className="relative z-10 text-center text-zinc-100 font-mono italic">
          Clean code is not decoration. It is how good ideas survive real users.
        </p>
        <span className="quote-mark right text-violet/40 select-none">”</span>
      </div>
    </section>
  );
}
