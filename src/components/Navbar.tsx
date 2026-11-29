import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Portfolio', href: '#work', id: 'work' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300 bg-[#050b14]/85 dark:bg-[#050b14]/85 bg-white/90 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Left: Brand "Portfolio" / "Abdul Ghani" */}
        <a
          href="#home"
          className="text-xl sm:text-2xl font-black tracking-tight text-white dark:text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 group"
        >
          <span>Abdul Ghani</span>
          <span className="text-xs font-mono font-medium text-[#00e5ff] tracking-widest hidden md:inline ml-1">
            / Portfolio
          </span>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#00e5ff] font-semibold'
                    : 'text-slate-300 hover:text-[#00e5ff]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00e5ff] rounded-full shadow-[0_0_8px_#00e5ff]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Dark/Light Pill Switch & Coral "Download CV" Button */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Theme Pill Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative w-14 h-7 rounded-full p-1 bg-slate-800/80 border border-cyan-500/40 flex items-center transition-colors cursor-pointer hover:border-cyan-400"
            title="Toggle theme"
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 ${
                darkMode
                  ? 'translate-x-7 bg-[#00e5ff] text-slate-950 shadow-[0_0_8px_#00e5ff]'
                  : 'translate-x-0 bg-amber-400 text-slate-900'
              }`}
            >
              {darkMode ? <Moon className="w-3 h-3 fill-current" /> : <Sun className="w-3 h-3 fill-current" />}
            </div>
          </button>

          {/* Coral / Rose Download CV Button (matching the reference) */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#ff3b69] hover:bg-[#e02d58] text-white shadow-lg shadow-rose-950/40 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Download CV</span>
            <Download className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-cyan-500/20 bg-[#0c1524] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.id);
                  setMobileMenuOpen(false);
                }}
                className="text-base font-medium py-1 text-slate-200 hover:text-[#00e5ff] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#ff3b69] text-white shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
