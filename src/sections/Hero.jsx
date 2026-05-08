import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Code2,
  Download,
  Sparkles,
  Zap,
  Braces,
  Github,
  Linkedin,
  Mail,
  ChevronDown
} from "lucide-react";

const roles = [
  "AI & GenAI Engineer",
  "Machine Learning Engineer",
  "Backend Developer",
  "Data Scientist",
  "Problem Solver",
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRole = useMemo(() => roles[roleIndex], [roleIndex]);

  // Typing Effect Logic
  useEffect(() => {
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      const nextText = isDeleting
        ? currentRole.slice(0, displayText.length - 1)
        : currentRole.slice(0, displayText.length + 1);

      setDisplayText(nextText);

      if (!isDeleting && nextText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500); // Pause before deleting
      } else if (isDeleting && nextText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section className="relative flex min-h-screen flex-col justify-center bg-[#09090b] pt-28 font-sans md:pt-32">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.1),transparent_40%)]" />
      
      <div className="container relative z-10 mx-auto px-6 pb-24">
        <div className="mx-auto grid max-w-6xl items-center justify-between gap-12 lg:grid-cols-2">
          
          {/* Left Column: Text Content */}
          <div className="animate-in fade-in slide-in-from-bottom-5 space-y-8 duration-1000">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm font-medium text-purple-300 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>Open to Opportunities</span>
            </div>

            {/* Main Headline - UPDATED SECTION */}
            <div className="space-y-4">
              <h1 className="flex flex-col gap-2">
                {/* Hello, Myself - Made much larger */}
                <span className="text-6xl font-extrabold tracking-tight text-white md:text-7xl lg:text-6xl">
                  Hello, Myself
                </span>
                
                {/* Priyanka Kumari - Slightly smaller for visual contrast */}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-4xl lg:text-5xl">
                  Priyanka Kumari
                </span>
              </h1>

              {/* Typing Role Badge */}
              <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-[#2d2b55] bg-[#1a1b2e] px-4 py-2 text-indigo-400">
                <span className="flex items-center justify-center rounded-lg bg-indigo-500/20 p-1">
                  <Code2 className="h-5 w-5" />
                </span>
                <span className="text-xl font-bold tracking-wide md:text-2xl">
                  {displayText}
                  <span className="ml-0.5 animate-pulse text-pink-500">|</span>
                </span>
              </div>

              {/* Description */}
              <p className="max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
                Final-year developer specializing in{" "}
                <span className="font-semibold text-slate-200">
                  AI engineering, full-stack development, and intelligent automation
                </span>
                . Passionate about building scalable applications powered by LLMs, RAG architectures, cloud services, and modern web technologies.
              </p>
            </div>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#9333ea] to-[#ec4899] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/25 transition-all hover:opacity-90 md:text-base"
              >
                <Sparkles className="h-4 w-4" />
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              
              <a
                href="/PRIYANKA_KUMARI.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-slate-700 bg-[#161b22] px-8 py-3.5 text-sm font-bold text-slate-300 transition-colors hover:border-slate-500 hover:text-white md:text-base"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            {/* Social Icons matching the first screenshot */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://github.com/Priyanka9127" target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-[#12141d] text-slate-400 transition-colors hover:border-slate-600 hover:text-white">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/priyanka-kumari-356b892a4/" target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-900/50 bg-[#111827] text-blue-500 transition-colors hover:bg-blue-900/20 hover:text-blue-400">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:priyankasimmi1309@gmail.com" className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-900/50 bg-[#111827] text-rose-500 transition-colors hover:bg-rose-900/20 hover:text-rose-400">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            
          </div>

          {/* Right Column: Image & Floating Elements */}
          <div className="relative mx-auto flex w-full max-w-md justify-center lg:ml-auto lg:mr-0 xl:max-w-lg">
            
            {/* Soft backdrop glow behind image */}
            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-2xl" />
            
            {/* Image Container */}
            <div className="relative z-10 w-full overflow-hidden rounded-[2rem] border border-slate-800 bg-[#161b22] p-2 shadow-2xl">
              <img
                src="/profile-photo.jpg" // Make sure you have your photo here!
                alt="Priyanka Kumari"
                className="h-[28rem] w-full rounded-[1.5rem] object-cover md:h-[30rem]"
              />
            </div>

            {/* Floating Badge: Available for Work */}
            <div className="absolute -bottom-6 left-1/2 z-20 flex -translate-x-1/2 transform items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-slate-200 shadow-xl backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
              </span>
              Available for Work
            </div>

            {/* Floating Glass Icon: Top Right */}
            <div className="absolute -right-6 top-8 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-400 shadow-xl backdrop-blur-md md:-right-8 md:h-20 md:w-20">
              <Braces className="h-8 w-8 md:h-10 md:w-10" />
            </div>

            {/* Floating Glass Icon: Mid Left */}
            <div className="absolute -left-6 top-1/2 z-20 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-purple-400 shadow-xl backdrop-blur-md md:-left-8 md:h-20 md:w-20">
              <Zap className="h-8 w-8 md:h-10 md:w-10" />
            </div>
            
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 animate-bounce flex-col items-center gap-3">
        <span className="text-xs font-bold tracking-widest text-slate-500">SCROLL DOWN</span>
        <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700 text-slate-400 transition-colors hover:border-slate-500 hover:text-white">
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>
      
    </section>
  );
};