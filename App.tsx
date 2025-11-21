import React, { useState, useEffect, FormEvent } from 'react';
import { Menu, X, Github, Linkedin, Mail, ChevronRight, Eye, Clock, Smile, Send, Gamepad2, FileText, PenTool, Code, Phone, User, MessageSquare } from 'lucide-react';
import { Background } from './components/Background';
import { GlassCard } from './components/GlassCard';
import { AIChat } from './components/AIChat';
import { Resume } from './components/Resume';
import { NAV_LINKS, EXPERIENCES, SKILLS, PROJECTS, CONTACT_CONFIG } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [viewingResume, setViewingResume] = useState(false);
  
  // Contact Form State
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Handle Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(link => link.name.toLowerCase());
      const scrollPosition = window.scrollY + 150; // Offset for header detection

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth Scroll Handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    // If we are in resume view, go back to main view first
    if (viewingResume) {
      setViewingResume(false);
      // Allow state update to flush before scrolling
      setTimeout(() => {
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      setIsMenuOpen(false);
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      // Update URL hash without jumping
      window.history.pushState(null, '', href);
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const { publicKey, serviceId, templateId } = CONTACT_CONFIG.emailjs;

    // OPTION 1: EmailJS (Background Sending)
    if (publicKey && serviceId && templateId && serviceId !== 'YOUR_SERVICE_ID') {
      try {
        const emailData = {
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: formState.name,
            from_email: formState.email,
            message: formState.message,
            to_name: 'Jeevitha S'
          }
        };

        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(emailData),
        });

        if (response.ok) {
          setSubmitStatus('success');
          setFormState({ name: '', email: '', message: '' });
        } else {
          throw new Error('EmailJS failed to send');
        }
      } catch (error) {
        console.error("EmailJS Error, falling back to mailto:", error);
        fallbackToMailto();
      }
    } 
    // OPTION 2: Fallback (Mailto) if ID's are missing or request fails
    else {
      // Add a small delay to simulate processing
      await new Promise(resolve => setTimeout(resolve, 600));
      fallbackToMailto();
    }
    
    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const fallbackToMailto = () => {
    const subject = `Portfolio Contact from ${formState.name}`;
    const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`;
    const mailtoLink = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
    
    setSubmitStatus('success');
    setFormState({ name: '', email: '', message: '' });
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Clock': return <Clock size={24} className="text-cyan-400" />;
      case 'Smile': return <Smile size={24} className="text-yellow-400" />;
      case 'Send': return <Send size={24} className="text-green-400" />;
      case 'Gamepad2': return <Gamepad2 size={24} className="text-purple-400" />;
      case 'FileText': return <FileText size={24} className="text-orange-400" />;
      case 'PenTool': return <PenTool size={24} className="text-pink-400" />;
      default: return <Code size={24} className="text-gray-400" />;
    }
  };

  return (
    <>
      {/* Resume Modal Overlay */}
      {viewingResume && (
        <Resume onClose={() => setViewingResume(false)} />
      )}

      {/* Main Portfolio Content - Hidden when viewing resume to prevent scroll issues */}
      <div className={viewingResume ? 'hidden' : 'block'}>
        <Background />
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-40 px-4 md:px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="px-4 md:px-6 py-3 flex justify-between items-center !rounded-full">
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, '#home')}
                className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm shadow-lg shadow-purple-500/30">JS</div>
                <span className="inline">Portfolio</span>
              </a>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`text-sm font-medium transition-colors duration-300 hover:text-purple-400 ${
                      activeSection === link.name.toLowerCase() ? 'text-purple-400' : 'text-gray-300'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact" 
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm font-medium cursor-pointer"
                >
                  Let's Talk
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </GlassCard>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="absolute top-24 left-4 right-4 md:hidden z-50 animate-fade-in">
              <GlassCard className="p-6 flex flex-col gap-4 bg-[#0f172a]/95 backdrop-blur-xl">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`text-lg font-medium text-center py-2 border-b border-white/5 last:border-0 transition-colors ${
                      activeSection === link.name.toLowerCase() ? 'text-purple-400' : 'text-gray-200 hover:text-purple-400'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="text-lg font-medium text-center text-purple-300 hover:text-purple-200 py-2"
                >
                  Let's Talk
                </a>
              </GlassCard>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 md:px-6 pt-24 pb-20 space-y-24 md:space-y-32">
          
          {/* Home / Hero Section */}
          <section id="home" className="min-h-[85vh] flex flex-col items-center justify-center relative perspective-1000 scroll-mt-32 text-center">
            <div className="max-w-4xl mx-auto space-y-8 z-10">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                  Hi, I'm
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-lg py-2">
                  Jeevitha S
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
                An AI & Data Science student and aspiring UI/UX Designer and Frontend Developer. I create clean, intuitive, and user-focused digital experiences.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 items-center justify-center">
                <a 
                  href="#projects" 
                  onClick={(e) => handleNavClick(e, '#projects')}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-purple-900/50 transition-transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
                >
                  Explore Work <ChevronRight size={18} />
                </a>
                <a 
                  href="#about" 
                  onClick={(e) => handleNavClick(e, '#about')}
                  className="px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold backdrop-blur-md transition-transform hover:scale-105 text-center cursor-pointer w-full sm:w-auto"
                >
                  About Me
                </a>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="relative scroll-mt-32">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
              <div className="w-20 h-1 bg-purple-500 rounded-full"></div>
            </div>

            <GlassCard className="p-8 md:p-12 hoverEffect max-w-4xl mx-auto">
              <div className="flex flex-col items-center text-center space-y-10">
                <div className="space-y-6 text-gray-300 leading-8 text-base md:text-lg max-w-3xl">
                  <p>
                    I am a passionate <strong className="text-white font-semibold">B.Tech Artificial Intelligence & Data Science</strong> student with experience in UI/UX design, frontend development, and creative content writing. I enjoy transforming ideas into visually appealing and functional digital experiences using Figma, HTML, JavaScript, and React.js.
                  </p>
                  <p>
                    Through internships and self-driven projects, I’ve gained strong foundations in teamwork, design thinking, and modern development practices. I continuously refine my skills to build user-centered solutions that solve real-world problems.
                  </p>
                </div>
                
                <div className="pt-4">
                    <button 
                      onClick={() => setViewingResume(true)}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold transition-all hover:scale-105 hover:border-purple-500/50 shadow-lg hover:shadow-purple-500/20"
                    >
                      <Eye size={20} /> View My Resume
                    </button>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Experience Section */}
          <section id="experience" className="scroll-mt-32">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
              <div className="w-20 h-1 bg-purple-500 rounded-full"></div>
            </div>

            <div className="space-y-8 max-w-4xl mx-auto">
              {EXPERIENCES.map((exp, idx) => (
                <GlassCard key={idx} className="p-6 md:p-8 group" hoverEffect>
                  <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 justify-between mb-4">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{exp.role}</h3>
                      <p className="text-indigo-300 font-medium text-sm md:text-base">{exp.company}</p>
                    </div>
                    {exp.duration && (
                      <span className="self-start px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 whitespace-nowrap">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed border-l-2 border-white/10 pl-4 group-hover:border-purple-500 transition-colors">
                    {exp.description}
                  </p>
                </GlassCard>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="scroll-mt-32">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills</h2>
              <div className="w-20 h-1 bg-purple-500 rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {SKILLS.map((category, idx) => (
                <GlassCard key={idx} className="p-6 text-center" hoverEffect>
                  <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">{category.title}</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {category.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-white/5 border border-white/10 text-xs md:text-sm text-gray-300 hover:bg-purple-500/20 hover:text-purple-200 hover:border-purple-500/30 transition-all cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="scroll-mt-32">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <div className="w-20 h-1 bg-purple-500 rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project, idx) => (
                <GlassCard key={idx} className="p-6 flex flex-col h-full" hoverEffect>
                  <div className="mb-4 p-3 bg-gradient-to-br from-white/5 to-white/10 w-fit rounded-xl border border-white/10">
                    {project.icon ? getIcon(project.icon) : <Code />}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-1 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-4 mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="text-xs text-indigo-300 bg-indigo-900/30 px-2 py-1 rounded border border-indigo-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors pt-4 border-t border-white/10"
                      >
                        <Github size={16} /> 
                        <span className="text-xs font-medium">View Code</span>
                      </a>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="max-w-5xl mx-auto scroll-mt-32">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Me</h2>
              <div className="w-20 h-1 bg-purple-500 rounded-full"></div>
            </div>

            <GlassCard className="overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* Contact Info */}
                <div className="p-8 md:p-12 bg-gradient-to-br from-purple-900/40 to-indigo-900/40 flex flex-col justify-between gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-white">Let's discuss your project</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-purple-400">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Email me</p>
                        <a href={`mailto:${CONTACT_CONFIG.email}`} className="text-white font-medium hover:text-purple-400 transition">{CONTACT_CONFIG.email}</a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-indigo-400">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Call me</p>
                        <a href="tel:+919629976192" className="text-white font-medium hover:text-indigo-400 transition">+91 9629976192</a>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all hover:scale-110">
                      <Github size={20} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all hover:scale-110">
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="p-8 md:p-12 bg-white/5">
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-3.5 text-gray-500" size={18} />
                        <input 
                          type="text" 
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({...formState, name: e.target.value})}
                          className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-gray-500" size={18} />
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({...formState, email: e.target.value})}
                          className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-3.5 text-gray-500" size={18} />
                        <textarea 
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                          className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                          placeholder="Tell me about your project..."
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`w-full py-4 rounded-xl font-bold text-white transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2
                        ${submitStatus === 'success' 
                          ? 'bg-green-500 hover:bg-green-600' 
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-purple-900/30'
                        }
                        ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}
                      `}
                    >
                      {isSubmitting ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : submitStatus === 'success' ? (
                        <>Message Sent! <Smile size={20} /></>
                      ) : (
                        <>Send Message <Send size={18} /></>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Footer */}
          <footer className="text-center text-gray-500 text-sm pb-8 border-t border-white/5 pt-8">
            <p>© 2025 Jeevitha S. All rights reserved. Crafted with modern web technologies.</p>
          </footer>

        </main>

        <AIChat />
      </div>
    </>
  );
};

export default App;
