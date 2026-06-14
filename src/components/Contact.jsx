import React, { useState, useRef, useEffect } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Terminal, Sliders, Send } from "lucide-react";
import { profile } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import InfoLine from "./ui/InfoLine";

export default function Contact() {
  const [activeTab, setActiveTab] = useState("gui"); // 'gui' | 'cli'

  const [guiName, setGuiName] = useState("");
  const [guiEmail, setGuiEmail] = useState("");
  const [guiMessage, setGuiMessage] = useState("");
  const [guiStatus, setGuiStatus] = useState("idle"); // 'idle' | 'sending' | 'success'
  const [guiLogs, setGuiLogs] = useState([]);

  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState([
    "Welcome to Aswin's Shell! (v2.0.0)",
    "Type 'help' to see list of active commands.",
    ""
  ]);
  const [promptState, setPromptState] = useState("command"); // 'command' | 'name' | 'email' | 'message'
  const [cliMailData, setCliMailData] = useState({ name: "", email: "", message: "" });
  
  const cliEndRef = useRef(null);

  useEffect(() => {
    if (cliEndRef.current) {
      cliEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [cliHistory]);

  const handleGuiSubmit = (e) => {
    e.preventDefault();
    if (!guiName || !guiEmail || !guiMessage) return;

    setGuiStatus("sending");
    setGuiLogs([]);

    const steps = [
      "Initializing connection to mail agent...",
      "Validating transmission packets...",
      "Encrypting message payload...",
      "Sending package through SMTP stream...",
      "Transmission confirmed by server.",
      "Success! Message sent successfully."
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setGuiLogs((prev) => [...prev, step]);
        if (idx === steps.length - 1) {
          setGuiStatus("success");
          setGuiName("");
          setGuiEmail("");
          setGuiMessage("");
        }
      }, (idx + 1) * 400);
    });
  };

  const handleGuiReset = () => {
    setGuiStatus("idle");
    setGuiLogs([]);
  };

  const handleCliSubmit = (e) => {
    e.preventDefault();
    const cmd = cliInput.trim();
    if (!cmd && promptState === "command") return;

    setCliInput("");

    if (promptState === "name") {
      setCliMailData((prev) => ({ ...prev, name: cmd }));
      setCliHistory((prev) => [
        ...prev,
        `> name: ${cmd}`,
        "",
        "Enter your Email address:"
      ]);
      setPromptState("email");
      return;
    }

    if (promptState === "email") {
      setCliMailData((prev) => ({ ...prev, email: cmd }));
      setCliHistory((prev) => [
        ...prev,
        `> email: ${cmd}`,
        "",
        "Enter your Message:"
      ]);
      setPromptState("message");
      return;
    }

    if (promptState === "message") {
      const fullMail = { ...cliMailData, message: cmd };
      setCliMailData({ name: "", email: "", message: "" });
      setPromptState("command");
      
      setCliHistory((prev) => [
        ...prev,
        `> message: ${cmd}`,
        "",
        "Running connection handler...",
      ]);

      const steps = [
        "Connecting to mail agent at smtp.gmail.com...",
        "Authorizing SSL credentials...",
        "Transmitting data package...",
        "Message delivered! Code 250 - OK.",
        "Thank you! Aswin will respond shortly.",
        "DONE."
      ];

      steps.forEach((step, idx) => {
        setTimeout(() => {
          setCliHistory((prev) => [...prev, step]);
        }, (idx + 1) * 350);
      });
      return;
    }

    setCliHistory((prev) => [...prev, `aswin@portfolio:~$ ${cmd}`]);

    const lowerCmd = cmd.toLowerCase();

    if (lowerCmd === "help") {
      setCliHistory((prev) => [
        ...prev,
        "Available commands:",
        "  help    - view available commands",
        "  info    - print contact details",
        "  mail    - launch interactive email prompt",
        "  clear   - clear the console logs",
        ""
      ]);
    } else if (lowerCmd === "info") {
      setCliHistory((prev) => [
        ...prev,
        `Name:      ${profile.name}`,
        `Location:  ${profile.location}`,
        `Email:     ${profile.email}`,
        `Phone:     ${profile.phone}`,
        `Github:    ${profile.github}`,
        `LinkedIn:  ${profile.linkedin}`,
        ""
      ]);
    } else if (lowerCmd === "clear") {
      setCliHistory([]);
    } else if (lowerCmd === "mail") {
      setPromptState("name");
      setCliHistory((prev) => [
        ...prev,
        "Initializing mail wizard...",
        "Enter your Name:"
      ]);
    } else {
      setCliHistory((prev) => [
        ...prev,
        `bash: command not found: ${cmd}`,
        "Type 'help' to see active command options.",
        ""
      ]);
    }
  };

  return (
    <section id="contact" className="section-wrap pb-12">
      <SectionHeading label="contacts" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        
        <div className="space-y-6 flex flex-col justify-between">
          <p className="max-w-xl text-sm md:text-base leading-relaxed text-zinc-400">
            I am interested in full stack developer positions, internship programs, freelance projects, and custom builds. 
            If you have a project or questions, feel free to use either the GUI form or the CLI console on the right to send me a message directly.
          </p>
          <div className="retro-card p-6 w-full bg-[#08080a] border border-white/5 rounded-xl">
            <p className="mb-4 text-xs font-mono tracking-widest text-zinc-500 uppercase font-black select-none">SYSTEM.PROFILE_INFO</p>
            <div className="space-y-1">
              <InfoLine icon={Mail} text={profile.email} href={`mailto:${profile.email}`} />
              <InfoLine icon={Phone} text={profile.phone} />
              <InfoLine icon={MapPin} text={profile.location} />
            </div>
            <div className="mt-6 flex gap-3 select-none">
              <a className="icon-btn rounded-none border border-white/10 hover:border-violet/40 hover:text-violet transition-all flex items-center justify-center" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a className="icon-btn rounded-none border border-white/10 hover:border-violet/40 hover:text-violet transition-all flex items-center justify-center" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="border border-white/5 bg-[#09090b] rounded-xl flex flex-col overflow-hidden">
          <div className="border-b border-white/5 bg-white/[0.01] flex items-center justify-between px-4 py-2.5 select-none font-mono">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("gui")}
                className={`text-[11px] font-bold px-3 py-1.5 transition-all flex items-center gap-1.5 border rounded-md ${
                  activeTab === "gui"
                    ? "border-violet/30 bg-violet/10 text-violet"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <Sliders size={12} /> GUI Form
              </button>
              <button
                onClick={() => setActiveTab("cli")}
                className={`text-[11px] font-bold px-3 py-1.5 transition-all flex items-center gap-1.5 border rounded-md ${
                  activeTab === "cli"
                    ? "border-violet/30 bg-violet/10 text-violet"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <Terminal size={12} /> CLI Terminal
              </button>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet animate-pulse" />
              <span className="text-[10px] text-zinc-500 uppercase font-black">Agent Online</span>
            </div>
          </div>

          <div className="p-6 min-h-[340px] flex flex-col justify-between">
            {activeTab === "gui" && (
              <>
                {guiStatus === "idle" && (
                  <form onSubmit={handleGuiSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-bold mb-1.5 select-none">Name</label>
                      <input
                        type="text"
                        required
                        value={guiName}
                        onChange={(e) => setGuiName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-zinc-950/80 border border-white/5 focus:border-violet/50 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none transition-all placeholder-zinc-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-bold mb-1.5 select-none">Email</label>
                      <input
                        type="email"
                        required
                        value={guiEmail}
                        onChange={(e) => setGuiEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-zinc-950/80 border border-white/5 focus:border-violet/50 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none transition-all placeholder-zinc-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-bold mb-1.5 select-none">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={guiMessage}
                        onChange={(e) => setGuiMessage(e.target.value)}
                        placeholder="Write your message details..."
                        className="w-full bg-zinc-950/80 border border-white/5 focus:border-violet/50 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none transition-all resize-none placeholder-zinc-700"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-violet/15 hover:bg-violet/25 text-violet border border-violet/30 hover:border-violet/50 rounded-lg font-bold py-2.5 text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      SEND PAYLOAD <Send size={12} />
                    </button>
                  </form>
                )}

                {guiStatus === "sending" && (
                  <div className="font-mono text-xs text-mint space-y-2 py-4 select-none">
                    {guiLogs.map((log, index) => (
                      <p key={index} className="animate-fade-in">{`> `}{log}</p>
                    ))}
                    <p className="inline-block w-1.5 h-3 bg-mint animate-pulse ml-0.5" />
                  </div>
                )}

                {guiStatus === "success" && (
                  <div className="flex flex-col items-center justify-center text-center font-mono py-6 select-none">
                    <p className="text-violet font-bold text-sm tracking-widest uppercase mb-2">Transmission complete</p>
                    <p className="text-xs text-zinc-400 max-w-sm mb-6 leading-relaxed">
                      Your packet has been delivered successfully. Aswin Biju will review your query shortly.
                    </p>
                    <button
                      onClick={handleGuiReset}
                      className="bg-transparent border border-white/10 hover:border-violet/40 text-xs px-4 py-2 text-zinc-300 hover:text-white transition-all font-bold"
                    >
                      WRITE ANOTHER
                    </button>
                  </div>
                )}
              </>
            )}

            {activeTab === "cli" && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex-1 overflow-y-auto max-h-[260px] pr-2 space-y-1.5 font-mono text-xs select-none">
                  {cliHistory.map((line, index) => (
                    <pre key={index} className="whitespace-pre-wrap text-zinc-300 leading-relaxed font-mono">
                      {line}
                    </pre>
                  ))}
                  <div ref={cliEndRef} />
                </div>

                <form onSubmit={handleCliSubmit} className="mt-4 border-t border-white/10 pt-3 flex items-center gap-2 select-none font-mono">
                  <span className="text-violet font-bold text-xs select-none">
                    {promptState === "command"
                      ? "aswin@portfolio:~$"
                      : promptState === "name"
                      ? "Name:"
                      : promptState === "email"
                      ? "Email:"
                      : "Message:"}
                  </span>
                  <input
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    placeholder={
                      promptState === "command"
                        ? "type 'help' or 'mail'..."
                        : promptState === "name"
                        ? "type your name..."
                        : promptState === "email"
                        ? "type your email..."
                        : "type your message..."
                    }
                    className="flex-1 bg-transparent text-xs text-white focus:outline-none font-mono placeholder-zinc-600"
                    autoFocus
                  />
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <footer className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-sm text-zinc-500 font-mono">
        <span className="font-black text-white select-none">⌘ {profile.name}</span>
        <span className="select-none">Built with React + Tailwind CSS</span>
      </footer>
    </section>
  );
}
