import portrait from "../assets/professional.jpg";
import leavesBackground from "../assets/leaves-background.asset.json";
import resume from "../assets/samiul-kabir-resume.pdf.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Moon,
  Sun,
  Terminal,
  X,
  Github,
  Layers,
  Braces,
  Heart,
  Check,
  UserRound,
  BriefcaseBusiness,
  NotebookPen,
  Mail,
  GraduationCap,
  Building2,
  Linkedin,
  Facebook,
  Phone,
  MapPin,
  FileText,
  ExternalLink,
  BookOpen,
  Server,
  Smartphone,
  Sparkles,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaCreditCard,
  FaKey,
  FaServer,
  FaLock,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiStripe,
  SiFirebase,
  SiAxios,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { projects, services, posts, contact, type Project, type Post } from "../data/portfolio";
import { ContactForm } from "../components/contact-form";
import { oppositeTheme, resolveTheme, type Theme } from "../lib/theme";
import { Dock, DockItem, DockIcon, DockLabel } from "../components/ui/dock";
import Timeline, { type TimelineItem } from "../components/ui/timeline-01";
import { BlurText } from "../components/ui/blur-text";
import { CountUp } from "../components/ui/count-up";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samiul Kabir — Full-stack developer" },
      {
        name: "description",
        content:
          "Building thoughtful digital experiences, one pixel and one line of code at a time. The portfolio of full-stack developer Samiul Kabir.",
      },
      { property: "og:title", content: "Samiul Kabir — Full-stack developer" },
      {
        property: "og:description",
        content: "Thoughtful digital experiences, one pixel at a time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

/** Social profiles; an entry without a link stays hidden until the owner supplies it. */
const socials: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "GitHub", href: "https://github.com/nafeesalways", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samiul-kabir-dev", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/samiulkabir.nafeez", icon: Facebook },
  { label: "Email", href: "mailto:samiulnafeez@gmail.com", icon: Mail },
];
function SocialLinks({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <ul
      className={`social-links ${className}`}
      aria-label="Social profiles"
      {...(style ? { style } : {})}
    >
      {socials
        .filter((social) => social.href)
        .map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
    </ul>
  );
}
const journey: TimelineItem[] = [
  {
    title: "B.Sc. in Textile Engineering",
    company: "Textile Engineering College, Chittagong",
    period: "2022 - Present",
    icon: GraduationCap,
    description: [
      "Affiliated with Bangladesh University of Textiles (BUTEX). My programming journey started here, growing from curiosity about websites into building production-ready applications.",
    ],
    technologies: ["C Programming", "Web Development", "Database Systems"],
  },
  {
    title: "Full Stack Developer",
    company: "SofTriple Inc.",
    period: "Jan 2026 - Present",
    icon: Building2,
    description: [
      "Working with the frontend team on FunnelLiner and EcomVac, developing and deploying responsive Next.js applications with a focus on performance.",
      "Collaborating on custom funnel workflows, interactive interfaces, and third-party integrations. Building pixel-perfect Tailwind CSS interfaces with secure authentication and dynamic routing.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Authentication", "Integrations"],
  },
];

const technologies: { name: string; icon: IconType }[] = [
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: FaNodeJs },
  { name: "REST API", icon: FaServer },
  { name: "Axios", icon: SiAxios },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Firebase", icon: SiFirebase },
  { name: "NextAuth", icon: FaLock },
  { name: "JWT", icon: FaKey },
  { name: "Git", icon: FaGitAlt },
  { name: "Figma", icon: FaFigma },
  { name: "Stripe", icon: SiStripe },
  { name: "SSLCommerz", icon: FaCreditCard },
];
const serviceIcons: LucideIcon[] = [MonitorSmartphone, Server, Smartphone, Sparkles];
const footerLinks = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Stack", "#stack"],
  ["Journey", "#journey"],
  ["Projects", "#projects"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
] as const;

const stats = [
  { to: 1, suffix: "+", label: "Years experience" },
  { to: 10, suffix: "+", label: "Projects completed" },
  { to: 10, suffix: "+", label: "Technologies" },
  { to: 100, suffix: "%", label: "Passion level" },
];

/** Order used by the CSS-only banner entrance, so it plays from the first paint without waiting for scripts. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;
function HeroWord({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="hero-word" style={order(i)}>
      {children}
    </span>
  );
}

function Portfolio() {
  const reducedMotion = useReducedMotion();
  const ease = [0.2, 0.7, 0.2, 1] as const;
  const reveal = {
    initial: false as const,
    whileInView: reducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: [0, 1], y: [32, 0], filter: ["blur(6px)", "blur(0px)"] },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reducedMotion ? 0 : 0.65, ease },
  };
  const delayed = (delay: number) => ({
    ...reveal,
    transition: { ...reveal.transition, delay: reducedMotion ? 0 : delay },
  });
  const lift = reducedMotion ? {} : { whileHover: { y: -6 } };
  // Technology tiles: one calm cascade in reading order, triggered once by the grid.
  const tileVariants = {
    shown: (index: number) =>
      reducedMotion
        ? { opacity: 1, y: 0 }
        : {
            opacity: [0, 1],
            y: [14, 0],
            transition: { duration: 0.45, ease, delay: index * 0.035 },
          },
  };
  const tileLift = reducedMotion ? {} : { whileHover: { y: -3, transition: { duration: 0.18 } } };
  const { scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [theme, setTheme] = useState<Theme | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem("portfolio-theme");
      } catch {
        /* browser storage can be unavailable */
      }
      const next = resolveTheme(saved, media.matches);
      setTheme(next);
      document.documentElement.dataset["theme"] = next;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  useEffect(() => {
    if (!selectedProject && !selectedPost) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setSelectedPost(null);
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [selectedProject, selectedPost]);
  function toggleTheme() {
    const next = oppositeTheme(theme ?? "light");
    setTheme(next);
    document.documentElement.dataset["theme"] = next;
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      /* theme still changes without persistence */
    }
  }
  return (
    <div className="portfolio">
      <div className="portfolio-background" aria-hidden="true">
        <img src={leavesBackground.url} alt="" width={440} height={293} fetchPriority="high" />
      </div>
      <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: pageProgress }} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Dock>
        <DockItem className="dock-home">
          <a href="#main" className="dock-control" aria-label="Samiul Kabir home">
            <DockIcon>
              <span className="dock-monogram">
                sk<span>_</span>
              </span>
            </DockIcon>
            <DockLabel>Home</DockLabel>
          </a>
        </DockItem>
        <div className="dock-divider" aria-hidden="true" />
        {[
          { label: "About", href: "#about", icon: <UserRound size={20} /> },
          { label: "Stack", href: "#stack", icon: <Braces size={20} /> },
          { label: "Journey", href: "#journey", icon: <BriefcaseBusiness size={20} /> },
          { label: "Projects", href: "#projects", icon: <Layers size={20} /> },
          { label: "Blog", href: "#blog", icon: <BookOpen size={20} /> },
          { label: "Developer notes", href: "#developer-notes", icon: <NotebookPen size={20} /> },
          { label: "Contact", href: "#contact", icon: <Mail size={20} /> },
        ].map((item) => (
          <DockItem key={item.href}>
            <a href={item.href} className="dock-control" aria-label={item.label}>
              <DockIcon>{item.icon}</DockIcon>
              <DockLabel>{item.label}</DockLabel>
            </a>
          </DockItem>
        ))}
        <div className="dock-divider" aria-hidden="true" />
        <DockItem>
          <button
            className="dock-control dock-theme"
            onClick={toggleTheme}
            disabled={!theme}
            aria-label={theme ? `Switch to ${oppositeTheme(theme)} mode` : "Theme loading"}
          >
            <DockIcon>{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}</DockIcon>
            <DockLabel>
              {theme ? `Switch to ${oppositeTheme(theme)} mode` : "Theme loading"}
            </DockLabel>
          </button>
        </DockItem>
      </Dock>
      <header className="top-nav section-wrap">
        <a className="top-nav-brand" href="#main" aria-label="Samiul Kabir portfolio">
          <img src="/favicon.svg" alt="" width={36} height={36} />
        </a>
        <nav className="top-nav-links" aria-label="Top navigation">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <h1>
              <HeroWord i={0}>I'm</HeroWord> <HeroWord i={1}>Samiul</HeroWord>{" "}
              <HeroWord i={2}>
                Kabir<span className="pixel-period">.</span>
              </HeroWord>
              <br />
              <HeroWord i={3}>I</HeroWord> <HeroWord i={4}>build</HeroWord>{" "}
              <HeroWord i={5}>things</HeroWord>
              <br />
              <HeroWord i={6}>for</HeroWord> <HeroWord i={7}>the</HeroWord>{" "}
              <HeroWord i={8}>
                <span className="hero-highlight">
                  web<span className="pixel-cursor">_</span>
                </span>
              </HeroWord>
            </h1>
            <p className="hero-description hero-rise" style={order(1)}>
              Full Stack Developer based in Bangladesh.
              <br />
              Crafting modern, fast web experiences with React,
              <br className="desktop-break" /> Next.js, and Node.js — one pixel at a time.
            </p>
            <div className="hero-buttons hero-rise" style={order(3)}>
              <a className="pixel-button" href="#projects">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a className="secondary-button" href="#about">
                More about me <ArrowRight size={16} />
              </a>
              <a className="resume-button" href='/resume.pdf' target="_blank" rel="noreferrer">
                <FileText size={16} /> Resume
              </a>
            </div>
            <SocialLinks className="hero-rise" style={order(4)} />
            <div className="hero-footnote hero-rise" style={order(5)}>
              <span className="status-dot" /> OPEN TO WORK{" "}
              <span className="location-text">· &nbsp; BASED IN BANGLADESH</span>
            </div>
          </div>
          <div className="hero-art portrait-art hero-portrait-in">
            <div className="art-window portrait-window">
              <img
                className="hero-portrait"
                src={portrait}
                alt="Samiul Kabir wearing a black suit"
                width={768}
                height={1024}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>
        <div className="ticker" aria-hidden="true">
          <div>
            <span>DESIGN MINDED</span>
            <i>✳</i>
            <span>FULL-STACK POWERED</span>
            <i>✳</i>
            <span>BUILT WITH INTENTION</span>
            <i>✳</i>
            <span>A LITTLE BIT PIXEL</span>
            <i>✳</i>
            <span>A LOT OF POSSIBILITY</span>
            <i>✳</i>
          </div>
        </div>
        <section id="about" className="about-section section-wrap">
          <div className="about-copy">
            <BlurText lines={["Thoughtful design.", "Reliable development"]} accent="." />
            <motion.p {...delayed(0.15)}>
              I’m a creative Full Stack Developer from Bangladesh, crafting modern, fast web
              applications with React, Next.js, Node.js, and modern database technologies.
            </motion.p>
            <motion.p {...delayed(0.25)}>
              My programming journey started during my undergraduate years: curiosity about websites
              grew into a love for building production-ready applications. I enjoy blending
              thoughtful UI/UX, performance, and creative problem-solving with collaborative
              teamwork.
            </motion.p>
            <a href="#contact" className="text-link">
              Let's build something together <ArrowUpRight size={16} />
            </a>
          </div>
          <motion.div
            className="about-terminal"
            {...reveal}
            whileInView={
              reducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: [0, 1], x: [48, 0], filter: ["blur(6px)", "blur(0px)"] }
            }
          >
            <div className="window-bar">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>Profile</span>
              <Code2 size={14} />
            </div>
            <div className="terminal-code">
              <p>
                <span className="code-line">01</span> <i>const</i> developer = {"{"}
              </p>
              <p>
                <span className="code-line">02</span> &nbsp; name: <em>'Samiul Kabir'</em>,
              </p>
              <p>
                <span className="code-line">03</span> &nbsp; role: <em>'Full Stack Developer'</em>,
              </p>
              <p>
                <span className="code-line">04</span> &nbsp; loves: [
              </p>
              <p>
                <span className="code-line">05</span> &nbsp; &nbsp; <em>'Thoughtful design'</em>,
              </p>
              <p>
                <span className="code-line">06</span> &nbsp; &nbsp; <em>'Solving real problems'</em>
                ,
              </p>
              <p>
                <span className="code-line">07</span> &nbsp; &nbsp;{" "}
                <em>'Creative collaboration'</em>
              </p>
              <p>
                <span className="code-line">08</span> &nbsp; ],
              </p>
              <p>
                <span className="code-line">09</span> &nbsp; motto:{" "}
                <em>'Bringing ideas to life'</em>
              </p>
              <p>
                <span className="code-line">10</span> {"}"};
              </p>
              <p className="terminal-comment">// always a work in progress 🌱</p>
            </div>
          </motion.div>
        </section>
        <section id="services" className="services-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["What I offer"]} accent="." />
            </div>
            <span className="section-aside">HOW I CAN HELP</span>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const ServiceIcon = serviceIcons[index] ?? Code2;
              return (
                <motion.article
                  className="service-card"
                  key={service.title}
                  {...delayed(index * 0.1)}
                  {...lift}
                >
                  <span className="service-icon" aria-hidden="true">
                    <ServiceIcon size={22} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </section>
        <section id="stack" className="stack-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["Technologies I work with"]} accent="." />
            </div>
            <span className="section-aside">MY EVERYDAY TOOLKIT</span>
          </div>
          <motion.ul
            className="technology-grid"
            aria-label="Known technologies"
            initial={false}
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
          >
            {technologies.map(({ name, icon: TechIcon }, index) => (
              <motion.li
                className="technology-tile"
                key={name}
                custom={index}
                variants={tileVariants}
                {...tileLift}
              >
                <span className="technology-mark" aria-hidden="true">
                  <TechIcon size={20} />
                </span>
                <span>{name}</span>
                <span className="technology-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </motion.li>
            ))}
          </motion.ul>
          <motion.p className="stack-note" {...reveal}>
            Currently learning: backend development &amp; PostgreSQL. <span>✦</span>
          </motion.p>
        </section>
        <section id="journey" className="journey-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["My journey"]} accent="." />
            </div>
          </div>
          <div className="profile-stats">
            {stats.map((stat, index) => (
              <motion.div key={stat.label} {...delayed(index * 0.08)}>
                <strong>
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
          <motion.div className="timeline-panel" {...reveal}>
            <Timeline items={journey} label="Education and experience timeline" />
          </motion.div>
        </section>
        <section id="projects" className="projects-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["Featured projects"]} accent="." />
            </div>
            <span className="section-aside">
              THINGS I'VE BUILT AND SHIPPED <ArrowDown size={14} />
            </span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                {...delayed((index % 2) * 0.12)}
                {...lift}
                className="project-card"
                key={project.name}
              >
                <button
                  className="project-image-button"
                  aria-label={`View ${project.name} details`}
                  onClick={() => setSelectedProject(project)}
                >
                  <img
                    className="project-photo"
                    src={project.image}
                    alt=""
                    width={900}
                    height={600}
                    loading="lazy"
                  />
                  <span className="project-index">0{index + 1}</span>
                  <span className="preview-icon">
                    <ArrowUpRight size={19} />
                  </span>
                </button>
                <div className="project-info">
                  <div className="project-category">{project.category.toUpperCase()}</div>
                  <button className="project-title" onClick={() => setSelectedProject(project)}>
                    {project.name}
                    <ArrowUpRight size={20} />
                  </button>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.liveLink} target="_blank" rel="noreferrer">
                      Live site <ExternalLink size={14} />
                    </a>
                    <a href={project.githubLink} target="_blank" rel="noreferrer">
                      <Github size={14} /> Code
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
        <section id="blog" className="blog-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["Blog & insights"]} accent="." />
            </div>
            <span className="section-aside">NOTES FROM MY JOURNEY AS A DEVELOPER</span>
          </div>
          <div className="blog-grid">
            {posts.map((post, index) => (
              <motion.article
                className="blog-card"
                key={post.title}
                {...delayed((index % 3) * 0.1)}
                {...lift}
              >
                <button className="blog-card-button" onClick={() => setSelectedPost(post)}>
                  <img src={post.image} alt="" width={900} height={600} loading="lazy" />
                  <span className="blog-category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="blog-read">
                    Read article <ArrowRight size={14} />
                  </span>
                </button>
              </motion.article>
            ))}
          </div>
        </section>
        <section id="developer-notes" className="developer-section section-wrap">
          <div className="section-heading">
            <div>
              <BlurText lines={["More than the code"]} accent="." />
            </div>
          </div>
          <div className="developer-grid">
            <motion.article className="developer-note" {...reveal}>
              <div className="note-heading">
                <Terminal size={18} />
                <span>Current focus</span>
                <span className="status-dot" />
              </div>
              <h3>On my radar</h3>
              <p>
                I’m currently learning backend development and PostgreSQL databases, deepening my
                understanding of the systems behind great web applications. Alongside this, I
                contribute to FunnelLiner and EcomVac at SofTriple Inc.
              </p>
              <span className="draft-label">LEARNING: BACKEND DEVELOPMENT / POSTGRESQL</span>
              <div className="note-code">// always room for a new idea</div>
            </motion.article>
            <motion.article className="developer-note" {...delayed(0.12)}>
              <div className="note-heading">
                <Heart size={18} />
                <span>Interests</span>
              </div>
              <h3>Beyond the keyboard</h3>
              <p>
                Outside coding, I explore design trends, photography, and technology communities.
                Cricket and football keep me active and balanced.
              </p>
              <div className="interest-tags">
                <span>Photography</span>
                <span>Design</span>
                <span>Tech communities</span>
                <span>Cricket</span>
                <span>Football</span>
              </div>
              <div className="note-code">// a human, not just a commit history</div>
            </motion.article>
          </div>
          <motion.div className="faq-panel" {...reveal}>
            <div className="faq-heading">
              <span className="section-kicker">FAQ / A FEW QUICK ANSWERS</span>
              <h3>
                Before you say hello<span>_</span>
              </h3>
            </div>
            <div className="faq-list">
              <details>
                <summary>
                  How can I get in touch?<span>+</span>
                </summary>
                <p>
                  Email <a href="mailto:samiulnafeez@gmail.com">samiulnafeez@gmail.com</a> with a
                  short introduction and what you have in mind.
                </p>
              </details>
              <details>
                <summary>
                  What should I include in my message?<span>+</span>
                </summary>
                <p>
                  A little context about your project or opportunity, what you need help with, and
                  any timeline you have in mind is a great start.
                </p>
              </details>
              <details>
                <summary>
                  Are the featured projects live products?<span>+</span>
                </summary>
                <p>
                  Yes. Each featured project has a live site and its source code linked from its
                  card.
                </p>
              </details>
            </div>
          </motion.div>
        </section>
        <section id="contact" className="contact-section section-wrap">
          <div className="contact-inner">
            <div className="contact-copy">
              <BlurText lines={["Got an idea?", "Let's make it real_"]} highlightLast />
              <p>
                Whether you're interested in collaboration, have a question, or just want to say hi
                — I'm always open to connecting.
              </p>
              <motion.ul className="contact-details" {...delayed(0.15)}>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <span>
                    Email<a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </span>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <span>
                    Phone<a href={contact.phoneHref}>{contact.phone}</a>
                  </span>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span>
                    Location<b>{contact.location}</b>
                  </span>
                </li>
              </motion.ul>
            </div>
            <motion.div className="contact-right" {...delayed(0.2)}>
              <ContactForm />
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="page-footer section-wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#main" className="footer-wordmark">
              Samiul<span>.tech</span>
            </a>
            <p>Full Stack Developer | Problem Solver | Tech Enthusiast</p>
            <SocialLinks />
          </div>
          <nav className="footer-column" aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {footerLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-column">
            <h2>Get in touch</h2>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>{contact.location}</li>
              <li>
                <a href='/resume.pdf' target="_blank" rel="noreferrer">
                  Download resume
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Samiul.tech — All rights reserved</span>
        </div>
      </footer>
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.name} project details`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              autoFocus
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <X size={20} />
            </button>
            <img
              className="dialog-photo"
              src={selectedProject.image}
              alt=""
              width={900}
              height={600}
            />
            <div className="dialog-copy">
              <div className="section-kicker">{selectedProject.category.toUpperCase()} PROJECT</div>
              <h2>{selectedProject.name}</h2>
              <p>{selectedProject.description}</p>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h3>Key features</h3>
              <ul className="dialog-list">
                {selectedProject.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <h3>Challenges</h3>
              <p>{selectedProject.challenges}</p>
              <h3>What's next</h3>
              <p>{selectedProject.futurePlans}</p>
              <div className="project-links dialog-links">
                <a
                  className="pixel-button"
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit live site <ExternalLink size={16} />
                </a>
                <a href={selectedProject.githubLink} target="_blank" rel="noreferrer">
                  <Github size={14} /> {selectedProject.serverGithubLink ? "Client code" : "Code"}
                </a>
                {selectedProject.serverGithubLink && (
                  <a href={selectedProject.serverGithubLink} target="_blank" rel="noreferrer">
                    <Github size={14} /> Server code
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
      {selectedPost && (
        <div className="modal-backdrop" onClick={() => setSelectedPost(null)}>
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPost.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              autoFocus
              className="modal-close"
              aria-label="Close article"
              onClick={() => setSelectedPost(null)}
            >
              <X size={20} />
            </button>
            <img
              className="dialog-photo"
              src={selectedPost.image}
              alt=""
              width={900}
              height={600}
            />
            <div className="dialog-copy">
              <div className="section-kicker">
                {selectedPost.category.toUpperCase()} · BY SAMIUL KABIR
              </div>
              <h2>{selectedPost.title}</h2>
              {selectedPost.sections.map((section) => (
                <div key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.text}</p>
                </div>
              ))}
              <div className="project-tags">
                {selectedPost.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}