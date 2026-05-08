import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/50 bg-[#09090b] py-10 font-sans text-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        
        {/* Logo */}
        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tight md:text-3xl">
          Priyanka
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            .ai
          </span>
        </a>
        
        {/* Copyright */}
        <p className="text-sm font-medium text-slate-500">
          © {new Date().getFullYear()} Priyanka Kumari. All rights reserved.
        </p>
        
        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Priyanka9127"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#12141d] text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/priyanka-kumari-356b892a4/"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-900/50 bg-[#111827] text-blue-500 transition-colors hover:bg-blue-900/20 hover:text-blue-400"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:priyankasimmi1309@gmail.com"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-900/50 bg-[#111827] text-rose-500 transition-colors hover:bg-rose-900/20 hover:text-rose-400"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
};