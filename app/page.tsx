import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  GitFork,
  Globe,
  Mail,
  MessageCircle,
  Sparkles,
  Trophy,
  UsersRound,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const skills = [
  { name: "HTML", level: 95, mark: "5", color: "orange" },
  { name: "React.js", level: 85, mark: "✳", color: "cyan" },
  { name: "Node.js", level: 80, mark: "⬡", color: "green" },
  { name: "CSS", level: 90, mark: "3", color: "blue" },
  { name: "Next.js", level: 80, mark: "N", color: "white" },
  { name: "Tailwind CSS", level: 90, mark: "≋", color: "cyan" },
  { name: "JavaScript", level: 90, mark: "JS", color: "yellow" },
  { name: "TypeScript", level: 85, mark: "</>", color: "blue" },
  { name: "Git", level: 85, mark: "◆", color: "orange" },
]

const projects = [
  {
    number: "01",
    title: "E-commerce platform",
    description: "A smooth storefront with thoughtful details from product discovery to checkout.",
    category: "Web design · Development",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    className: "project-image-shop",
    url: "https://mabruk-oekr.vercel.app/",
  },
  {
    number: "02",
    title: "Task management app",
    description: "A collaborative workspace that helps small teams focus and get work done.",
    category: "Product · Development",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85",
    className: "project-image-task",
    url: "https://cleint.vercel.app/",
  },
  {
    number: "03",
    title: "Creative studio portfolio",
    description: "A warm, editorial home for a team making thoughtful digital experiences.",
    category: "Brand · Development",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85",
    className: "project-image-studio",
  },
]

const stats = [
  { value: "4+", label: "Years experience", Icon: CalendarDays },
  { value: "50+", label: "Projects completed", Icon: Code2 },
  { value: "30+", label: "Happy clients", Icon: UsersRound },
  { value: "100%", label: "Client satisfaction", Icon: Trophy },
]

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Muhiyadiin Abdirashiid home">
          <span className="brand-code">&lt;/&gt;</span>
          <span>Muhiyadiin.dev<span className="brand-dot">.</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#home">Home</a>
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#skills">Services</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#projects">Blog</a>
          <a className="nav-link" href="#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <a href="#contact" className={buttonVariants({ size: "lg", className: "header-cta" })}>
            Hire me <Sparkles data-icon="inline-end" />
          </a>
        </div>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">I&apos;M A WEB DEVELOPER</span>
          <h1>Hi, I&apos;m <span className="gradient-text">Muhiyadiin Abdirashiid</span></h1>
          <p className="hero-title">I build things for the<br className="desktop-break" /> web.</p>
          <p className="hero-description">
            I&apos;m a passionate web developer specializing in building exceptional digital
            experiences with modern technologies.
          </p>
          <div className="hero-actions">
            <a href="#projects" className={buttonVariants({ size: "lg", className: "primary-cta" })}>
              View my work <ArrowUpRight data-icon="inline-end" />
            </a>
            <a href="/muhiyadiin-abdirashiid-cv.pdf" download="Muhiyadiin-Abdirashiid-CV.pdf" className={buttonVariants({ size: "lg", variant: "outline", className: "download-cta" })}>
              Download CV <ArrowDownToLine data-icon="inline-end" />
            </a>
          </div>
          <div className="tech-stack">
            <p className="mini-label">TECHNOLOGIES I WORK WITH</p>
            <div className="tech-icons" aria-label="HTML, CSS, JavaScript, React, Next.js and Git">
              <span className="tech-icon orange">5</span>
              <span className="tech-icon blue">3</span>
              <span className="tech-icon yellow">JS</span>
              <span className="tech-icon cyan">&lt;/&gt;</span>
              <span className="tech-icon cyan">✳</span>
              <span className="tech-icon white">N</span>
              <span className="tech-icon orange">⌁</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portrait of Muhiyadiin Abdirashiid">
          <div className="portrait-orbit orbit-one" />
          <div className="portrait-orbit orbit-two" />
          <div className="portrait-frame">
            <div className="portrait-photo" role="img" aria-label="Developer portrait" />
          </div>
          <div className="availability"><span /> Available for work</div>
          <span className="hero-sparkle sparkle-one">✦</span>
          <span className="hero-sparkle sparkle-two">✧</span>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><ArrowDown /></a>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner section-shell">
          <div className="about-copy">
            <span className="eyebrow">ABOUT ME</span>
            <h2>I&apos;m passionate about creating<br className="desktop-break" /> modern digital solutions</h2>
            <p>
              With over 4 years of hands-on experience in full-stack web development, I help
              businesses, startups, and individuals bring their ideas to life through clean,
              scalable, and user-friendly digital experiences.
            </p>
            <details className="about-details">
              <summary className={buttonVariants({ variant: "outline", className: "learn-cta" })}>
                Learn more about me <ArrowRight data-icon="inline-end" />
              </summary>
              <div className="about-details-content">
                <p>
                  My name is Muhiyadiin Abdirashiid, and I was born in Hargeisa. I attended
                  Axmed Dhagax Primary and Middle School, then Abu Huraira Secondary School
                  near Gantaalaha. I began my university studies at Golis University in 2024.
                </p>
                <p className="about-skills-label">My skills include:</p>
                <ul>
                  <li>Full-stack development</li>
                  <li>Solar installation</li>
                </ul>
              </div>
            </details>
          </div>
          <div className="stats-grid">
            {stats.map(({ value, label, Icon }) => (
              <div className="stat-card" key={label}>
                <span className="stat-icon"><Icon /></span>
                <div><strong>{value}</strong><span>{label}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section section-shell" id="skills">
        <div className="section-heading">
          <span className="eyebrow">MY SKILLS</span>
          <h2>Technologies I Master</h2>
          <span className="heading-rule" />
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-item" key={skill.name}>
              <div className="skill-topline">
                <div className="skill-name"><span className={`skill-mark ${skill.color}`}>{skill.mark}</span>{skill.name}</div>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-shell projects-inner">
          <div className="section-heading">
            <span className="eyebrow">FEATURED PROJECTS</span>
            <h2>Some of My Recent Work</h2>
            <span className="heading-rule" />
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a href={project.url ?? "#contact"} target={project.url ? "_blank" : undefined} rel={project.url ? "noreferrer" : undefined} className={`project-image ${project.className}`} aria-label={`View ${project.title}`}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-open"><ArrowUpRight /></span>
                  <span className="project-image-overlay" />
                </a>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a className="project-link" href={project.url ?? "#contact"} target={project.url ? "_blank" : undefined} rel={project.url ? "noreferrer" : undefined}>View project <ArrowRight /></a>
                </div>
              </article>
            ))}
          </div>
          <div className="project-pagination" aria-label="Project page 1 of 3"><span className="selected" /><span /><span /></div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-card">
          <div>
            <span className="eyebrow">LET&apos;S WORK TOGETHER</span>
            <h2>Have a project in mind?</h2>
            <p>I&apos;m always open to discussing new projects and creative ideas.</p>
          </div>
          <a href="https://wa.me/252636315723?text=Hello%20Muhiyadiin%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "primary-cta" })}>
            Get in touch <MessageCircle data-icon="inline-end" />
          </a>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand" href="#home"><span className="brand-code">&lt;/&gt;</span><span>Muhiyadiin.dev<span className="brand-dot">.</span></span></a>
        <p>Designed & built with care.</p>
        <div className="social-links">
          <a href="https://github.com" aria-label="GitHub"><GitFork /></a>
          <a href="https://linkedin.com" aria-label="LinkedIn"><Globe /></a>
          <a href="mailto:hello@khubab.dev" aria-label="Email"><BriefcaseBusiness /></a>
        </div>
      </footer>
    </main>
  )
}
