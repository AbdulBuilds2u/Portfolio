import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    return true;
  });

  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      document.body.className = 'bg-cyan-smoke text-slate-100 antialiased selection:bg-[#00e5ff] selection:text-slate-950 transition-colors duration-300';
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      document.body.className = 'bg-cyan-smoke text-slate-900 antialiased selection:bg-[#00e5ff] selection:text-slate-950 transition-colors duration-300';
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-cyan-smoke text-slate-100 transition-colors duration-300">
      {/* Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-4">
        {/* Hero Section (framed container with glowing cyan liquid blob avatar, typewriter role, socials, and KPI strip) */}
        <Hero
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenProject={(id) => setSelectedProjectId(id)}
        />

        {/* About & Skills Section */}
        <AboutSection
          onOpenResume={() => setResumeModalOpen(true)}
        />

        {/* Portfolio / Selected Projects Bento Grid */}
        <ProjectShowcase
          selectedProjectId={selectedProjectId}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />

        {/* Client Testimonials Carousel */}
        <TestimonialsSection />

        {/* Contact & Inquiry Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer & Download Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
