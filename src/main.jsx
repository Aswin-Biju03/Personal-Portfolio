import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

// Layout & Section Components
import SideRail from "./components/SideRail";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuoteBlock from "./components/QuoteBlock";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-zinc-100 relative">
      <div className="noise-layer" />
      <div className="scanline-layer" />
      <SideRail />
      <Navbar />
      <Hero />
      <QuoteBlock />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
