import { useState, useEffect, useRef } from 'react'
import profilePhoto from './imports/photo.jpg'
import mendixBadge from './imports/Mendix_Advanced_Developer.jpg'
import revolutioCert from './imports/Revolutio_.jpg'
import revolutio101Cert from './imports/Revolutio_101_Certificate_page-0001.jpg'

const NAV_LINKS = ['About', 'Experience', 'Skills', 'Certifications', 'Contact']

const EXPERIENCE = [
  {
    id: 1,
    company: 'ERGO Technology and Services',
    role: 'Senior Software Engineer – BSI Developer',
    period: 'March 2026 – Present',
    color: '#c8ff00',
    bullets: [
      'Architect and integrate low-code BSI solutions into existing enterprise systems.',
      'Manage end-to-end development including UI/UX design, API data workflows, and lead generation optimization.',
    ],
  },
  {
    id: 2,
    company: 'Jonosfero International LLP',
    role: 'Associate – Product Design and Development',
    period: 'April 2025 – March 2026',
    color: '#7c3aed',
    bullets: [
      'Built Affinisio — Compliance Management & Governance Software on Revolutio no-code platform; designed intuitive UI/UX and automated governance workflows for enterprise clients.',
      'Developed Work.IS hybrid workplace suite on Revolutio; created user-centric Figma prototypes, reducing deployment time by 50% through rapid iteration.',
    ],
  },
  {
    id: 3,
    company: 'Expleo India',
    role: 'Mendix Application Developer · Teamcenter Developer · QA Engineer',
    period: 'April 2022 – March 2025',
    color: '#ff6b35',
    bullets: [
      'Designed and developed scalable Mendix Studio Pro applications — data models, microflows, and custom widgets to streamline enterprise workflows.',
      'Mentored 15+ team members to achieve Mendix certifications and led end-to-end client requirement workshops.',
      'Customized Teamcenter (v6.3) via BMIDE; automated test cases using Selenium-Java-TestNG for on-time product releases.',
      'Designed client videos, flyers, and infographics using Figma and Canva for enterprise brand engagement.',
    ],
  },
]

const PROJECTS = [
  {
    id: 1,
    title: 'Affinisio',
    category: 'Compliance Governance · No-Code',
    year: '2025–26',
    desc: 'Comprehensive Compliance Management & Governance Software built on the Revolutio no-code platform. Designed intuitive UI/UX and automated governance workflows to streamline regulatory reporting for enterprise clients.',
    tags: ['Revolutio', 'Figma', 'UI/UX', 'Governance'],
    accent: '#c8ff00',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format',
    link: 'https://affinisio.com',
  },
  {
    id: 2,
    title: 'Work.IS',
    category: 'Hybrid Workplace · Low-Code',
    year: '2025–26',
    desc: 'Unified hybrid workplace software suite built on Revolutio. Created user-centric Figma prototypes and integrated seamless collaboration features — reducing deployment time by 50% through rapid iteration.',
    tags: ['Revolutio', 'Figma', 'Prototyping', 'SaaS'],
    accent: '#7c3aed',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop&auto=format',
    link: 'https://work.is',
  },
  {
    id: 3,
    title: 'Mendix Enterprise Apps',
    category: 'Enterprise SaaS · Low-Code',
    year: '2022–25',
    desc: 'Architected scalable Mendix Studio Pro applications with custom data models, microflows, nanoflows, and REST/SOAP integrations. Delivered high-impact POC applications through client requirement workshops.',
    tags: ['Mendix', 'Microflows', 'REST API', 'Widgets'],
    accent: '#00b4e6',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&auto=format',
    link: '#',
  },
  {
    id: 4,
    title: 'Teamcenter Automation Suite',
    category: 'PLM · Automation & Customization',
    year: '2022–25',
    desc: 'Customized Teamcenter PLM (v6.3) via BMIDE — custom objects, workflows, and configurations. Automated end-to-end regression testing with Selenium-Java-TestNG for accelerated product releases.',
    tags: ['Teamcenter', 'Selenium', 'TestNG', 'BMIDE'],
    accent: '#ff6b35',
    img: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=500&fit=crop&auto=format',
    link: '#',
  },
]

const SKILLS_TECHNICAL = [
  { label: 'Mendix Studio Pro', level: 95 },
  { label: 'Revolutio (No-Code)', level: 90 },
  { label: 'BSI Low-Code', level: 85 },
  { label: 'Figma & Prototyping', level: 93 },
  { label: 'REST / SOAP Integrations', level: 88 },
  { label: 'Selenium-Java TestNG', level: 82 },
]

const SKILLS_SOFT = [
  { label: 'UI/UX Design & User Research', level: 92 },
  { label: 'Requirement Gathering', level: 95 },
  { label: 'Team Mentoring & Leadership', level: 90 },
  { label: 'Agile Project Management', level: 88 },
]

const TOOLS_MARQUEE = [
  'Mendix', 'Revolutio', 'BSI', 'Figma', 'Canva', 'BeeFree',
  'Siemens Teamcenter', 'Selenium', 'Python', 'GitHub',
  'Azure', 'Jira', 'Agile Scrum', 'SQL', 'JavaScript',
]

const ACHIEVEMENTS = [
  { year: '2022 & 2023', title: 'Bold Minds Award', org: 'Expleo' },
  { year: '2023', title: 'Rising Star of Pune', org: 'Expleo' },
  { year: '2024', title: 'Applause Award', org: 'Expleo' },
  { year: '2024', title: 'Standing Ovation Award', org: 'Expleo' },
  { year: '2015–16', title: 'Best All-Rounder Student', org: 'Academic' },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCert, setActiveCert] = useState<number | null>(null)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      const sections = ['about', 'experience', 'skills', 'certifications', 'contact']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) setActiveSection(id)
      }
      if (window.scrollY < 80) setActiveSection('hero')
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const handler = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      setMousePos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
    }
    hero.addEventListener('mousemove', handler)
    return () => hero.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-500"
        style={{
          background: scrollY > 60 ? 'rgba(6,6,15,0.92)' : 'transparent',
          backdropFilter: scrollY > 60 ? 'blur(20px)' : 'none',
          borderBottom: scrollY > 60 ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <a href="#" style={{ fontFamily: "'Fraunces', Georgia, serif", fontStyle: 'italic', fontSize: '1.4rem', fontWeight: 700, color: '#c8ff00', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          Shweta Naik
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase',
                color: activeSection === link.toLowerCase() ? '#c8ff00' : 'rgba(238,234,248,0.55)',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { if (activeSection !== link.toLowerCase()) (e.target as HTMLElement).style.color = '#eeeaf8' }}
              onMouseLeave={(e) => { if (activeSection !== link.toLowerCase()) (e.target as HTMLElement).style.color = 'rgba(238,234,248,0.55)' }}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            style={{ fontSize: '0.85rem', fontWeight: 600, padding: '0.5rem 1.25rem', background: '#c8ff00', color: '#06060f', borderRadius: '100px', textDecoration: 'none', transition: 'transform 0.2s, box-shadow 0.2s' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = 'translateY(-1px)'; (e.target as HTMLElement).style.boxShadow = '0 8px 24px rgba(200,255,0,0.3)' }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = 'none'; (e.target as HTMLElement).style.boxShadow = 'none' }}
          >
            Hire Me
          </a>
        </div>
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ display: 'block', width: '22px', height: '2px', background: '#c8ff00', borderRadius: '2px', transition: 'transform 0.3s, opacity 0.3s', transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)' : menuOpen && i === 1 ? 'scaleX(0)' : menuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none', opacity: menuOpen && i === 1 ? 0 : 1 }} />
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden" style={{ background: 'rgba(6,6,15,0.98)', backdropFilter: 'blur(20px)' }}>
          {[...NAV_LINKS, 'Hire Me'].map((link) => (
            <a key={link} href={`#${link === 'Hire Me' ? 'contact' : link.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: '2rem', fontWeight: 700, color: link === 'Hire Me' ? '#c8ff00' : '#eeeaf8', textDecoration: 'none' }}>
              {link}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section ref={heroRef} id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ padding: '7rem 1.5rem 4rem' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', width: '60vw', height: '60vw', maxWidth: '700px', maxHeight: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,255,0,0.1) 0%, transparent 70%)', top: `${mousePos.y * 0.3}%`, left: `${mousePos.x * 0.3 - 10}%`, transform: 'translate(-50%, -50%)', transition: 'top 1.4s ease-out, left 1.4s ease-out' }} />
          <div style={{ position: 'absolute', width: '45vw', height: '45vw', maxWidth: '500px', maxHeight: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 70%)', bottom: '10%', right: '5%', animation: 'float-b 8s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        </div>

        <div className="relative max-w-6xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
            {/* Left: Text */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-8" style={{ animation: 'fade-up 0.6s ease-out both' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#c8ff00', boxShadow: '0 0 12px #c8ff00', display: 'inline-block', animation: 'pulse-ring 2s ease-out infinite' }} />
                <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c8ff00' }}>
                  Available · Pune, Maharashtra
                </span>
              </div>

              <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(3rem, 9vw, 7.5rem)', fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.03em', margin: '0 0 1.5rem', animation: 'fade-up 0.7s 0.1s ease-out both' }}>
                <span style={{ display: 'block', color: '#eeeaf8' }}>Shweta</span>
                <span style={{ display: 'block', fontStyle: 'italic', color: '#c8ff00', textShadow: '0 0 80px rgba(200,255,0,0.25)' }}>Naik.</span>
              </h1>

              <p style={{ fontSize: '1.1rem', fontWeight: 500, color: 'rgba(238,234,248,0.75)', marginBottom: '0.75rem', animation: 'fade-up 0.7s 0.15s ease-out both', letterSpacing: '0.01em' }}>
                Senior Software Engineer · Low-Code/No-Code Expert
              </p>
              <p style={{ maxWidth: '440px', fontSize: '1rem', lineHeight: 1.75, color: 'rgba(238,234,248,0.5)', marginBottom: '2.5rem', animation: 'fade-up 0.7s 0.2s ease-out both' }}>
                4+ years architecting enterprise platforms on BSI, Mendix & Revolutio — bridging UI/UX design with powerful low-code engineering.
              </p>

              <div className="flex items-center gap-4 flex-wrap" style={{ animation: 'fade-up 0.7s 0.25s ease-out both' }}>
                <a href="#experience" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: '#c8ff00', color: '#06060f', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', borderRadius: '100px', textDecoration: 'none', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px) scale(1.02)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(200,255,0,0.4)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
                  View My Work
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="mailto:naikshweta.2310@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', padding: '0.875rem 2rem', border: '1px solid rgba(255,255,255,0.15)', color: '#eeeaf8', fontWeight: 600, fontSize: '0.9rem', borderRadius: '100px', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#c8ff00'; (e.currentTarget as HTMLElement).style.color = '#c8ff00' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'; (e.currentTarget as HTMLElement).style.color = '#eeeaf8' }}>
                  Get in Touch
                </a>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-14 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.07)', animation: 'fade-up 0.7s 0.3s ease-out both' }}>
                {[
                  { num: '4+', label: 'Years Experience' },
                  { num: '3', label: 'Companies' },
                  { num: '6', label: 'Certifications' },
                  { num: '5', label: 'Awards Won' },
                ].map(({ num, label }) => (
                  <div key={label}>
                    <div style={{ fontFamily: "'Fraunces', serif", fontSize: '2.25rem', fontWeight: 900, color: '#eeeaf8', lineHeight: 1 }}>{num}</div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(238,234,248,0.4)', marginTop: '0.3rem', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Photo */}
            <div className="hidden lg:block flex-shrink-0" style={{ position: 'relative' }}>
              <div style={{ position: 'relative', width: '320px', height: '400px', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(200,255,0,0.15)' }}>
                <img src={profilePhoto} alt="Shweta Naik — Senior Software Engineer" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(6,6,15,0.7) 100%)' }} />
              </div>
              {/* Floating tag */}
              <div style={{ position: 'absolute', bottom: '-1rem', left: '-2rem', background: '#c8ff00', color: '#06060f', padding: '0.875rem 1.25rem', borderRadius: '14px', fontWeight: 700, fontSize: '0.85rem', lineHeight: 1.4, boxShadow: '0 16px 50px rgba(200,255,0,0.3)' }}>
                <div style={{ fontSize: '0.7rem', opacity: 0.6, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.1rem' }}>Currently at</div>
                <div>ERGO Tech</div>
              </div>
              {/* MX badge */}
              <div style={{ position: 'absolute', top: '-1.25rem', right: '-1.25rem', width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '3px solid #06060f', boxShadow: '0 8px 30px rgba(0,180,230,0.4)' }}>
                <img src={mendixBadge} alt="Mendix Advanced Developer Certified" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2" style={{ transform: 'translateX(-50%)', animation: 'float-a 3s ease-in-out infinite' }}>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, transparent, #c8ff00)', margin: '0 auto' }} />
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '1rem 0', background: 'rgba(200,255,0,0.02)' }}>
        <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 22s linear infinite' }}>
          {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '1.5rem', padding: '0 2rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: i % 4 === 0 ? '#c8ff00' : 'rgba(238,234,248,0.3)' }}>
              {tool}
              <span style={{ color: 'rgba(238,234,248,0.15)', fontSize: '1rem' }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 md:px-12 py-28 md:py-36">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel>About Me</SectionLabel>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#eeeaf8', margin: '1rem 0 2rem' }}>
              Engineer who{' '}
              <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>designs.</span>
              <br />
              Designer who{' '}
              <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>ships.</span>
            </h2>
            <p style={{ color: 'rgba(238,234,248,0.65)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '1rem' }}>
              Senior Software Engineer with 4+ years of experience architecting high-impact enterprise platforms using low-code/no-code ecosystems — BSI, Mendix, and Revolutio.
            </p>
            <p style={{ color: 'rgba(238,234,248,0.65)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '1rem' }}>
              Proven in leading end-to-end product engineering lifecycles, integrating AI-driven tools to accelerate development, and translating complex requirements into scalable compliance governance and hybrid workplace solutions.
            </p>
            <p style={{ color: 'rgba(238,234,248,0.65)', lineHeight: 1.85, fontSize: '1rem' }}>
              Expert mentor who has trained 15+ engineers toward certifications while ensuring 100% on-time delivery across cross-functional agile teams.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {['Pune, Maharashtra', 'Open to Remote', 'Agile / Scrum', 'B.E. IT · 2022'].map((tag) => (
                <span key={tag} style={{ padding: '0.4rem 1rem', border: '1px solid rgba(200,255,0,0.25)', borderRadius: '100px', fontSize: '0.78rem', fontWeight: 500, color: '#c8ff00', letterSpacing: '0.04em' }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '1.25rem' }}>Core Competencies</div>
            <div className="flex flex-col gap-3">
              {[
                'Product Design & Development (Low-Code/No-Code)',
                'UI/UX Design, Prototyping & User Research (Figma)',
                'Requirement Gathering & Client Interaction',
                'Team Management & Mentoring',
                'On-Time Delivery & Agile Project Management',
                'Quick Learning of New Technologies & Domains',
              ].map((comp) => (
                <div key={comp} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.875rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', transition: 'border-color 0.2s, background 0.2s', cursor: 'default' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,255,0,0.2)'; (e.currentTarget as HTMLElement).style.background = 'rgba(200,255,0,0.03)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)' }}>
                  <span style={{ color: '#c8ff00', marginTop: '1px', flexShrink: 0 }}>◈</span>
                  <span style={{ fontSize: '0.9rem', color: 'rgba(238,234,248,0.75)', lineHeight: 1.5 }}>{comp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-20 md:py-32" style={{ background: 'rgba(255,255,255,0.012)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <SectionLabel>Professional Experience</SectionLabel>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#eeeaf8', margin: '1rem 0 4rem' }}>
            Where I have{' '}
            <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>worked.</span>
          </h2>

          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '0', top: 0, bottom: 0, width: '1px', background: 'rgba(255,255,255,0.07)' }} className="hidden md:block" />
            <div className="flex flex-col gap-12 md:pl-10">
              {EXPERIENCE.map((exp) => (
                <ExperienceCard key={exp.id} exp={exp} />
              ))}
            </div>
          </div>

          {/* Projects grid below experience */}
          <div className="mt-20">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <SectionLabel>Featured Projects</SectionLabel>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#eeeaf8', margin: '1rem 0 0' }}>
                  Things I have{' '}
                  <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>built.</span>
                </h3>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.map((p) => (
                <ProjectCard key={p.id} project={p} isHovered={hoveredProject === p.id} onHover={setHoveredProject} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 md:px-12 py-28 md:py-36">
        <SectionLabel>Technical Capabilities</SectionLabel>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#eeeaf8', margin: '1rem 0 3rem' }}>
          What I do{' '}
          <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>well.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '2rem' }}>
              Technical Skills
            </div>
            <div className="flex flex-col gap-6">
              {SKILLS_TECHNICAL.map((s) => <SkillBar key={s.label} label={s.label} level={s.level} />)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '2rem' }}>
              Professional Skills
            </div>
            <div className="flex flex-col gap-6">
              {SKILLS_SOFT.map((s) => <SkillBar key={s.label} label={s.label} level={s.level} accent="#7c3aed" />)}
            </div>

            {/* Tech tag cloud */}
            <div style={{ marginTop: '3rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '1rem' }}>All Tools & Platforms</div>
              <div className="flex flex-wrap gap-2">
                {['BSI', 'Mendix Studio Pro', 'Revolutio', 'Figma', 'Canva', 'BeeFree', 'Teamcenter', 'Selenium', 'TestNG', 'Python', 'JavaScript', 'HTML5', 'CSS3', 'SQL', 'GitHub', 'Azure', 'Jira', 'TCL Scripting', 'REST API', 'SOAP'].map((tool) => (
                  <span key={tool} style={{ padding: '0.3rem 0.75rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 500, color: 'rgba(238,234,248,0.55)', letterSpacing: '0.03em', transition: 'border-color 0.2s, color 0.2s', cursor: 'default' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,255,0,0.3)'; (e.currentTarget as HTMLElement).style.color = '#c8ff00' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = 'rgba(238,234,248,0.55)' }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-20 md:py-32" style={{ background: 'rgba(255,255,255,0.012)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <SectionLabel>Credentials</SectionLabel>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#eeeaf8', margin: '1rem 0 3rem' }}>
            Certifications &{' '}
            <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>Achievements.</span>
          </h2>

          {/* Certificate gallery */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { img: mendixBadge, title: 'Mendix Advanced Development', issuer: 'Mendix / Siemens', date: '2024', isBadge: true },
              { img: revolutioCert, title: 'Revolutio Fundamentals', issuer: 'Acies LightHouse', date: 'April 2, 2025', isBadge: false },
              { img: revolutio101Cert, title: 'Revolutio 101 – No-Code Fundamentals', issuer: 'Acies LightHouse', date: 'September 19, 2025', isBadge: false },
            ].map((cert, i) => (
              <div
                key={i}
                onClick={() => setActiveCert(activeCert === i ? null : i)}
                style={{ cursor: 'pointer', borderRadius: '16px', overflow: 'hidden', border: '1px solid', borderColor: activeCert === i ? 'rgba(200,255,0,0.4)' : 'rgba(255,255,255,0.07)', background: '#0d0d1a', transition: 'border-color 0.3s, transform 0.3s', transform: activeCert === i ? 'translateY(-4px)' : 'none' }}
                onMouseEnter={(e) => { if (activeCert !== i) (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,255,0,0.2)' }}
                onMouseLeave={(e) => { if (activeCert !== i) (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)' }}
              >
                <div style={{ position: 'relative', height: cert.isBadge ? '160px' : '180px', background: cert.isBadge ? '#1a2540' : '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src={cert.img} alt={cert.title} style={{ width: cert.isBadge ? '120px' : '100%', height: cert.isBadge ? '120px' : '100%', objectFit: cert.isBadge ? 'contain' : 'cover', objectPosition: 'center top' }} />
                  {!cert.isBadge && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(13,13,26,0.95) 100%)' }} />}
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#c8ff00', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{cert.issuer}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#eeeaf8', lineHeight: 1.4 }}>{cert.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(238,234,248,0.4)', marginTop: '0.4rem' }}>{cert.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Other certs list */}
          <div className="grid md:grid-cols-2 gap-4 mb-16">
            {[
              { title: 'Google UX Design Professional Certificate', issuer: 'Google' },
              { title: 'Agile Project Management Certification', issuer: 'PMI' },
              { title: 'Fundamentals of C++ Programming', issuer: 'Coursera' },
              { title: 'ChatGPT & AI Tools Workshop Certificate', issuer: 'Workshop' },
              { title: 'Expleo In-House Teamcenter Training', issuer: 'Expleo India' },
            ].map((cert) => (
              <div key={cert.title} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', transition: 'border-color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,255,0,0.2)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'}>
                <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🏅</span>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#eeeaf8' }}>{cert.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(238,234,248,0.4)', marginTop: '0.2rem' }}>{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '1.5rem' }}>Awards & Recognition</div>
            <div className="flex flex-wrap gap-4">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.title} style={{ padding: '0.875rem 1.25rem', background: 'rgba(200,255,0,0.04)', border: '1px solid rgba(200,255,0,0.15)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '0.7rem', color: '#c8ff00', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{a.year} · {a.org}</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#eeeaf8' }}>{a.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: 'linear-gradient(135deg, rgba(200,255,0,0.05) 0%, rgba(124,58,237,0.05) 100%)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-28 md:py-36">
          <div className="max-w-2xl">
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.03em', color: '#eeeaf8', margin: '1rem 0 1.5rem' }}>
              Let"s build{' '}
              <span style={{ fontStyle: 'italic', color: '#c8ff00' }}>something</span>{' '}
              great.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'rgba(238,234,248,0.6)', lineHeight: 1.7, marginBottom: '3rem' }}>
              Open to full-time roles, freelance projects, and collaborations. Reach out and let"s talk.
            </p>

            <ContactForm />

            <div className="flex flex-wrap gap-8 mt-12 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              {[
                { label: 'Email', value: 'naikshweta.2310@gmail.com', href: 'mailto:naikshweta.2310@gmail.com' },
                { label: 'Phone', value: '+91 93707 02906', href: 'tel:+919370702906' },
                { label: 'Location', value: 'Pune, Maharashtra', href: '#' },
              ].map(({ label, value, href }) => (
                <div key={label}>
                  <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(238,234,248,0.35)', marginBottom: '0.3rem' }}>{label}</div>
                  <a href={href} style={{ color: '#c8ff00', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'opacity 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.opacity = '0.7'}
                    onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.opacity = '1'}>
                    {value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '2rem 3rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontWeight: 700, color: '#c8ff00', fontSize: '1.1rem' }}>Shweta Naik</span>
        <span style={{ fontSize: '0.8rem', color: 'rgba(238,234,248,0.3)' }}>© 2025 · Senior Software Engineer · Pune, India</span>
        <a href="#hero" style={{ width: '40px', height: '40px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(238,234,248,0.5)', textDecoration: 'none', fontSize: '1rem', transition: 'border-color 0.2s, color 0.2s' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#c8ff00'; (e.currentTarget as HTMLElement).style.color = '#c8ff00' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = 'rgba(238,234,248,0.5)' }}>
          ↑
        </a>
      </footer>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span style={{ width: '24px', height: '1px', background: '#c8ff00', display: 'inline-block' }} />
      <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c8ff00' }}>{children}</span>
    </div>
  )
}

function ExperienceCard({ exp }: { exp: typeof EXPERIENCE[0] }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ position: 'relative', paddingLeft: '0' }}>
      <div className="md:absolute md:-left-[2.6rem]" style={{ width: '12px', height: '12px', borderRadius: '50%', background: exp.color, boxShadow: `0 0 16px ${exp.color}60`, flexShrink: 0, marginBottom: '0.5rem' }} />
      <div style={{ border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', overflow: 'hidden', transition: 'border-color 0.2s' }}
        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}33`}
        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'}>
        <div className="flex items-start justify-between gap-4 p-6 cursor-pointer" onClick={() => setOpen(!open)}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: exp.color, marginBottom: '0.4rem' }}>{exp.period}</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', fontWeight: 800, color: '#eeeaf8', marginBottom: '0.25rem' }}>{exp.role}</div>
            <div style={{ fontSize: '0.9rem', color: 'rgba(238,234,248,0.5)' }}>{exp.company}</div>
          </div>
          <span style={{ color: 'rgba(238,234,248,0.4)', fontSize: '1rem', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', flexShrink: 0, marginTop: '4px' }}>▾</span>
        </div>
        {open && (
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {exp.bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'rgba(238,234,248,0.6)', lineHeight: 1.65 }}>
                  <span style={{ color: exp.color, marginTop: '3px', flexShrink: 0, fontSize: '0.6rem' }}>◆</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

function SkillBar({ label, level, accent = '#c8ff00' }: { label: string; level: number; accent?: string }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setAnimated(true) }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-2">
        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#eeeaf8' }}>{label}</span>
        <span style={{ fontSize: '0.8rem', color: accent, fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: animated ? `${level}%` : '0%', background: `linear-gradient(90deg, ${accent}, ${accent}99)`, borderRadius: '2px', transition: 'width 1.2s cubic-bezier(0.25, 1, 0.5, 1)', transitionDelay: '0.1s' }} />
      </div>
    </div>
  )
}

function ProjectCard({ project, isHovered, onHover }: { project: typeof PROJECTS[0]; isHovered: boolean; onHover: (id: number | null) => void }) {
  return (
    <div
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', border: '1px solid', borderColor: isHovered ? `${project.accent}40` : 'rgba(255,255,255,0.07)', transition: 'border-color 0.3s, transform 0.3s', transform: isHovered ? 'translateY(-4px)' : 'none', cursor: 'pointer', background: '#0d0d1a' }}
    >
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: '#111120' }}>
        <img src={project.img} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', transform: isHovered ? 'scale(1.05)' : 'scale(1)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(13,13,26,0.95) 100%)' }} />
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.3rem 0.75rem', borderRadius: '100px', background: 'rgba(6,6,15,0.7)', backdropFilter: 'blur(8px)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(238,234,248,0.7)' }}>{project.year}</div>
      </div>
      <div style={{ padding: '1.5rem' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: project.accent, marginBottom: '0.5rem' }}>{project.category}</div>
        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.4rem', fontWeight: 800, color: '#eeeaf8', margin: '0 0 0.75rem', letterSpacing: '-0.01em' }}>{project.title}</h3>
        <p style={{ fontSize: '0.875rem', color: 'rgba(238,234,248,0.55)', lineHeight: 1.65, margin: '0 0 1.25rem' }}>{project.desc}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.04)', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 500, color: 'rgba(238,234,248,0.5)', letterSpacing: '0.04em' }}>{tag}</span>
          ))}
        </div>
      </div>
      {project.link !== '#' && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', width: '36px', height: '36px', borderRadius: '50%', background: project.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06060f', opacity: isHovered ? 1 : 0, transform: isHovered ? 'scale(1)' : 'scale(0.7)', transition: 'opacity 0.3s, transform 0.3s', textDecoration: 'none' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      )}
    </div>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true) }

  const inputStyle = { width: '100%', padding: '0.875rem 1rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#eeeaf8', fontSize: '0.95rem', fontFamily: "'Outfit', system-ui, sans-serif", outline: 'none', transition: 'border-color 0.2s' } as React.CSSProperties

  if (sent) return (
    <div style={{ padding: '2rem', border: '1px solid rgba(200,255,0,0.3)', borderRadius: '16px', background: 'rgba(200,255,0,0.05)', textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✦</div>
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.5rem', fontWeight: 800, color: '#c8ff00', marginBottom: '0.5rem' }}>Message sent!</div>
      <div style={{ color: 'rgba(238,234,248,0.6)', fontSize: '0.95rem' }}>Shweta will get back to you shortly.</div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <input type="text" placeholder="Your name" required value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} style={inputStyle} onFocus={(e) => (e.target.style.borderColor = 'rgba(200,255,0,0.4)')} onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
        <input type="email" placeholder="Email address" required value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} style={inputStyle} onFocus={(e) => (e.target.style.borderColor = 'rgba(200,255,0,0.4)')} onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
      </div>
      <textarea placeholder="Tell me about the opportunity or project..." required rows={5} value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })} style={{ ...inputStyle, resize: 'none' }} onFocus={(e) => (e.target.style.borderColor = 'rgba(200,255,0,0.4)')} onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
      <button type="submit" style={{ alignSelf: 'flex-start', padding: '0.9rem 2.5rem', background: '#c8ff00', color: '#06060f', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', border: 'none', borderRadius: '100px', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', fontFamily: "'Outfit', system-ui, sans-serif" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(200,255,0,0.35)' }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
        Send Message →
      </button>
    </form>
  )
}
