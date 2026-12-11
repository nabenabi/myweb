import { useState, type ReactElement } from "react";
import { motion as Motion, type MotionProps } from "framer-motion";

interface ProfileItem {
  readonly icon: string;
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

interface ExperienceItem {
  readonly title: string;
  readonly description: string;
  readonly meta: string;
}

interface ProjectItem {
  readonly name: string;
  readonly description: string;
  readonly tag: string;
  readonly href: string;
}

const CONTACT_EMAIL = "admin@nabenabi.com";

const fadeUp: MotionProps = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.4, ease: "easeOut" },
};

const PROFILE_ITEMS: readonly ProfileItem[] = [
  {
    icon: "/icon/user.svg",
    label: "Name",
    value: "Gilho Lee (Nabe)",
  },
  {
    icon: "/icon/location.svg",
    label: "Location",
    value: "Fukuoka, Japan",
  },
  {
    icon: "/icon/pen.svg",
    label: "Education",
    value: "Kyushu Sangyo University",
  },
  {
    icon: "/icon/mail.svg",
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
];

const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: ["C", "C++", "Python", "TypeScript", "JavaScript", "SQL", "Swift", "Rust"],
  },
  {
    label: "Focus & Web",
    items: ["Cybersecurity", "Artificial Intelligence", "React", "Vite"],
  },
];

const EXPERIENCES: readonly ExperienceItem[] = [
  {
    title: "Kyushu Sangyo University",
    description: "Undergraduate Student · Japan",
    meta: "2024.04 — Present",
  },
  {
    title: "KIISC",
    description: "Student Member · Korea Institute of Information Security & Cryptology",
    meta: "Membership",
  },
  {
    title: "KSU International Student Association",
    description: "Executive Officer / President",
    meta: "Leadership",
  },
  {
    title: "KSU Electrical Engineering Research Club & Robotics Club",
    description: "Active Member",
    meta: "Activity",
  },
  {
    title: "JPHACKS 2024",
    description: "Sponsor Award",
    meta: "2024",
  },
  {
    title: "Jungwon High School",
    description: "South Korea",
    meta: "2020 — 2022",
  },
];

const PROJECTS: readonly ProjectItem[] = [
  {
    name: "KISA-ALERT-DISCORD",
    description: "Discord alert integration tool for tracking KISA security advisories.",
    tag: "Security · Automation",
    href: "https://github.com/nabenabi/KISA-ALERT-DISCORD",
  },
  {
    name: "GS-BASIC Web",
    description:
      "Browser-based retro 8-bit BASIC interpreter recreating the 1983 GoldStar FC-100 & SANYO PHC-25 with KR/JP dot fonts, graphics, and 3-channel PSG sound.",
    tag: "Retro · BASIC · Web",
    href: "https://gs-basic.nabenabi.com/",
  },
  {
    name: "Classic Startup",
    description:
      "Interactive classic Macintosh startup simulator in the browser featuring floppy boot selection, Finder UI, virtual keyboard, and a multilingual CLI terminal.",
    tag: "Retro UI · CLI · Web",
    href: "https://cli.nabenabi.com/",
  },
  {
    name: "nabenabi.com",
    description: "Personal website, portfolio, and security research notes.",
    tag: "Web · Portfolio",
    href: "https://nabenabi.com",
  },
];

export default function Home(): ReactElement {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <div id="top" className="container">
      <Motion.section
        className="hero"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="hero-badge">
          <span className="hero-dot" aria-hidden="true" />
          <span>Cybersecurity &amp; AI</span>
        </div>

        <h1 className="hero-title">
          Gilho Lee{" "}
          <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>/ Nabe</span>
        </h1>

        <p className="hero-subtitle">
          A creator and developer based in Japan. Focused on cybersecurity,
          artificial intelligence, and turning ideas into simple, dependable software.
        </p>

        <div className="hero-actions">
          <a href="#about" className="btn btn-primary">
            About me
          </a>
          <a
            href="https://github.com/nabenabi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub ↗
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact
          </a>
        </div>
      </Motion.section>

      <Motion.section id="about" className="section" {...fadeUp}>
        <div className="section-header">
          <h2 className="section-title">About</h2>
        </div>

        <div className="info-grid">
          {PROFILE_ITEMS.map((item) => {
            const content = (
              <>
                <span className="info-icon" aria-hidden="true">
                  <img src={item.icon} alt="" />
                </span>
                <div>
                  <div className="info-label">{item.label}</div>
                  <div className="info-value">{item.value}</div>
                </div>
              </>
            );

            return item.href ? (
              <a key={item.label} href={item.href} className="info-card">
                {content}
              </a>
            ) : (
              <div key={item.label} className="info-card">
                {content}
              </div>
            );
          })}
        </div>
      </Motion.section>

      <Motion.section id="skills" className="section" {...fadeUp}>
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
        </div>

        <div className="skills-groups">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skill-group">
              <div className="skill-group-label">{group.label}</div>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Motion.section>

      <Motion.section id="experience" className="section" {...fadeUp}>
        <div className="section-header">
          <h2 className="section-title">Experience &amp; Activities</h2>
        </div>

        <div className="list">
          {EXPERIENCES.map((exp) => (
            <div key={exp.title} className="list-item">
              <div className="list-item-main">
                <span className="list-item-title">{exp.title}</span>
                <span className="list-item-desc">{exp.description}</span>
              </div>
              <span className="list-item-meta">{exp.meta}</span>
            </div>
          ))}
        </div>
      </Motion.section>

      <Motion.section id="work" className="section" {...fadeUp}>
        <div className="section-header">
          <h2 className="section-title">Selected Work</h2>
        </div>

        <div className="project-grid">
          {PROJECTS.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <div>
                <div className="project-head">
                  <span className="project-name">{project.name}</span>
                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="project-desc">{project.description}</p>
              </div>
              <span className="project-tag">{project.tag}</span>
            </a>
          ))}
        </div>
      </Motion.section>

      <Motion.section id="contact" className="section" {...fadeUp}>
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
        </div>

        <div className="contact-box">
          <p className="contact-text">
            Feel free to reach out for collaboration, security topics, or a quick hello.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">
              Send Email
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCopyEmail}
            >
              {copied ? "Copied!" : "Copy Email"}
            </button>
          </div>
        </div>
      </Motion.section>
    </div>
  );
}
