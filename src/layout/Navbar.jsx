import { Menu, Settings, X } from "lucide-react";
import { useEffect, useState } from "react";

// Updated order: Home -> About -> Skills -> Projects -> Contact
const navLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-sans transition-all duration-300 ${
        isScrolled
          ? "border-b border-slate-800/80 bg-[#09090b]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Updated Logo with .ai and Gradient */}
        <a href="#" className="text-2xl font-bold tracking-tight text-white md:text-3xl">
          Priyanka
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            .ai
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white md:text-base"
            >
              {link.label}
            </a>
          ))}
          
          {/* Admin Button Styled to match the theme */}
          <a
            href="#contact"
            className="ml-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#161b22] px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            <Settings className="h-4 w-4" />
            Admin
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="rounded-xl border border-slate-800 bg-[#161b22] p-2 text-slate-300 transition-colors hover:text-white md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-b border-slate-800/50 bg-[#09090b]/95 px-6 pb-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition-colors hover:bg-[#161b22] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-4 py-3 text-sm font-bold text-white shadow-lg"
            >
              <Settings className="h-4 w-4" />
              Admin
            </a>
          </div>
        </div>
      )}
    </header>
  );
};