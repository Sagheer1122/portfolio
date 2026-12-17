import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Lock,
  List,
  Sparkles,
  Github,
} from "lucide-react";

const projects = [
  {
    n: "01",
    title: "The TaxMan’s Capital – CA & Finance Career Portal",
    tag: "React · Node.js · Express · MySQL · Google Gemini AI",
    desc: "A live CA & finance career portal for Pakistan with job listings, firm inductions, and 3 Gemini AI tools: Study Tutor, ATS Resume Optimizer, and Mock Interview.",
    year: "2026",
    category: "EdTech & Career Ecosystem",
    gradient: "from-amber-600/20 via-orange-500/10 to-transparent",
    href: "https://thetaxmanscapital.com",
  },
  {
    n: "02",
    title: "WASEER Dawa Khana — Herbal Hair Oil Online Store",
    tag: "Next.js 14 · MongoDB Atlas · TypeScript · Tailwind · Zustand",
    desc: "Live online store for herbal hair oil with a product catalogue, cash-on-delivery (COD) ordering, and 1-click WhatsApp checkout, plus a secure admin portal.",
    year: "2026",
    category: "E-Commerce",
    gradient: "from-emerald-600/20 via-teal-500/10 to-transparent",
    href: "https://waseerdawakhana.com",
  },
  {
    n: "03",
    title: "Falah e Ummah Foundation — Charity Website",
    tag: "Next.js · MySQL · Prisma · Cloudinary",
    desc: "Live charity website built for Falah e Ummah Foundation with donation campaigns, Quick Donate via Bank Alfalah / Raast, and 6 welfare programs.",
    year: "2026",
    category: "Charity & Donations",
    gradient: "from-teal-600/20 via-emerald-500/10 to-transparent",
    href: "https://falaheummah.org.pk",
  },
  {
    n: "04",
    title: "CampusConnect",
    tag: "MongoDB · Express · React · Node.js · WebSockets",
    desc: "A collaborative student networking platform built on the MERN stack featuring real-time group study rooms, academic forums, interactive feeds, and peer resource sharing.",
    year: "2026",
    category: "Full-Stack Web App",
    gradient: "from-blue-600/20 via-indigo-500/10 to-transparent",
    href: "https://campus-connect-kappa-liart.vercel.app/",
  },
  {
    n: "05",
    title: "NurseFlow — Smart Healthcare Roster & AI Clinical Training",
    tag: "React 18 · Node.js · Prisma · Socket.IO · Gemma AI",
    desc: "Enterprise-grade healthcare platform featuring smart roster scheduling, real-time Socket.IO emergency alerts, shift swaps, and a Gemma AI clinical communication training simulator.",
    year: "2026",
    category: "AI & Healthcare",
    gradient: "from-cyan-600/20 via-blue-500/10 to-transparent",
    href: "https://github.com/Sagheer1122/Arbisoft-GDG-Hackathon",
  },
  {
    n: "06",
    title: "RAAHI • راہگیر — Sunset Mountain Chill Radio",
    tag: "Next.js 15 · TypeScript · Tailwind · Framer Motion · YouTube API",
    desc: "Atmospheric chill ambient radio & focus web application featuring a floating music player, interactive YouTube streaming, canvas mountain particles, and auto-rotating Urdu wisdom cards.",
    year: "2026",
    category: "Ambient Media App",
    gradient: "from-rose-600/20 via-orange-500/10 to-transparent",
    href: "https://raahii-xi.vercel.app/",
  },
  {
    n: "07",
    title: "Meeting to Action Notes",
    tag: "React 19 · Vite · OpenAI · Netlify",
    desc: "A premium web application that converts raw meeting transcripts into structured summaries, action items, key decisions, risks, and a polished follow-up email draft.",
    year: "2026",
    category: "AI Productivity",
    gradient: "from-violet-600/20 via-purple-500/10 to-transparent",
    href: "https://meeting-notes-rosy.vercel.app/",
  },
  {
    n: "08",
    title: "FlowState Pro",
    tag: "React · Tailwind · Gemini AI · Vite",
    desc: "A premium task manager and focus dashboard built with React (Vite), featuring relative due-dates tracking, custom Pomodoro focus timers, dynamic glassmorphism stats, responsive bottom navigation for mobile, and a real-world Google Gemini 1.5 Flash AI Copilot integration.",
    year: "2026",
    category: "AI Focus App",
    gradient: "from-teal-600/20 via-cyan-500/10 to-transparent",
    href: "https://flows-state-pro.vercel.app/",
  },
  {
    n: "09",
    title: "Gamico Tech – Game Studio Web Platform",
    tag: "React 18 · Vite 5 · GSAP 3 · React Router · CSS",
    desc: "A modern React 18 SPA built for a mobile game studio, featuring Apple-inspired GSAP micro-animations, glassmorphic styling, dark/light themes, and SEO optimization via React Helmet.",
    year: "2026",
    category: "React Studio SPA",
    gradient: "from-fuchsia-600/20 via-pink-500/10 to-transparent",
    href: "https://www.gamicotech.com/",
  },
  {
    n: "10",
    title: "Gamico Hub – Game Studio Web Portal",
    tag: "HTML5 · CSS3 · JS (ES6+) · GSAP · Vite",
    desc: "An Apple-inspired web portal for a mobile gaming studio featuring glassmorphism, fluid GSAP scroll interactions, dark/light theme switching, and game showcase layouts.",
    year: "2026",
    category: "Gaming Studio",
    gradient: "from-violet-600/20 via-fuchsia-500/10 to-transparent",
    href: "https://www.gamicohub.com/",
  },
  {
    n: "11",
    title: "HavenHotels — Hotel Management System",
    tag: "React · Rails · PostgreSQL · Tailwind",
    desc: "Full-stack hotel management & room booking platform. React frontend for browsing/filtering, Rails REST APIs for rooms, bookings & auth, PostgreSQL with real-time availability tracking.",
    year: "2025",
    category: "Full-Stack Hospitality",
    gradient: "from-yellow-600/20 via-amber-500/10 to-transparent",
    href: "https://hotel-management-webapp-lovat.vercel.app",
  },
  {
    n: "12",
    title: "Alpha Blog",
    tag: "Ruby on Rails · Bootstrap · SCSS",
    desc: "A modern and dynamic blogging platform built with Ruby on Rails, Bootstrap, and SCSS, combining robust functionality and clean aesthetics to create a seamless writing and reading experience.",
    year: "2025",
    category: "Blogging Platform",
    gradient: "from-red-600/20 via-rose-500/10 to-transparent",
    href: "https://github.com/Sagheer1122/Alpha-Blog-",
  },
  {
    n: "13",
    title: "School Management System (SMS)",
    tag: "Ruby on Rails · Bootstrap · MVC",
    desc: "A full-stack school management application built with Ruby on Rails, featuring role-specific dashboards (Admin/Student) to efficiently manage student profiles and academic records.",
    year: "2025",
    category: "School ERP",
    gradient: "from-sky-600/20 via-blue-500/10 to-transparent",
    href: "https://github.com/Sagheer1122/Student-Management-System",
  },
  {
    n: "14",
    title: "Sidcup Family Golf",
    tag: "HTML5 · CSS3 · JavaScript · GSAP",
    desc: "A high-performance, modern, and fully responsive landing page clone of the Sidcup Family Golf facility, optimized for visual excellence, smooth scroll animations, and fluid behaviors.",
    year: "2024",
    category: "Interactive Landing",
    gradient: "from-green-600/20 via-emerald-500/10 to-transparent",
    href: "https://sidcup-family-golf-silk.vercel.app/",
  },
  {
    n: "15",
    title: "Password Generator",
    tag: "JavaScript · Bootstrap 5 · CSS3",
    desc: "Secure password generator with customizable length, uppercase, lowercase, numbers and symbols. Includes validation and copy-to-clipboard. Fully responsive UI.",
    year: "2024",
    category: "Utility Tool",
    gradient: "from-purple-600/20 via-indigo-500/10 to-transparent",
    href: "https://password-generator-73zf.vercel.app",
  },
  {
    n: "16",
    title: "Hit The Number — Browser Game",
    tag: "JavaScript · HTML5 · CSS3",
    desc: "Interactive number-guessing game with random generation, score tracking, real-time feedback and a responsive UI for smooth gameplay across screen sizes.",
    year: "2024",
    category: "Browser Game",
    gradient: "from-pink-600/20 via-rose-500/10 to-transparent",
    href: "https://hit-the-number.vercel.app",
  },
  {
    n: "17",
    title: "DeltaLabs — Enterprise Web Apps",
    tag: "Rails · React · MVC",
    desc: "Internship work on enterprise apps: CRUD features, validations, MVC best practices, performance & UI/UX optimization within an Agile workflow.",
    year: "2025",
    category: "Enterprise Internship",
    gradient: "from-slate-600/20 via-zinc-500/10 to-transparent",
    href: "#contact",
  },
];

type ProjectItem = (typeof projects)[0];

const getDomain = (url: string) => {
  if (url.startsWith("http")) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }
  return "sagheerahmad.dev";
};

// ================= 3D COVERFLOW SLIDER =================
const Carousel3D = ({ items }: { items: ProjectItem[] }) => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prev = () => setActive((curr) => (curr === 0 ? items.length - 1 : curr - 1));
  const next = () => setActive((curr) => (curr === items.length - 1 ? 0 : curr + 1));

  // Auto-play interval (3.4s) — pauses on hover / touch hold, resumes smoothly
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActive((curr) => (curr === items.length - 1 ? 0 : curr + 1));
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Compute circular offset relative to active
  const getOffset = (index: number) => {
    let diff = index - active;
    if (diff > items.length / 2) diff -= items.length;
    if (diff < -items.length / 2) diff += items.length;
    return diff;
  };

  const current = items[active];

  return (
    <div
      className="relative w-full py-2 sm:py-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => {
        setTimeout(() => setIsPaused(false), 2500);
      }}
    >
      {/* 3D Viewport Stage — more compact on mobile devices */}
      <div
        className="relative w-full h-[390px] sm:h-[460px] md:h-[530px] flex items-center justify-center overflow-hidden"
        style={{ perspective: 1400 }}
      >
        {items.map((project, index) => {
          const diff = getOffset(index);
          // Show active and immediate neighbors
          if (Math.abs(diff) > 2) return null;

          const isCenter = diff === 0;
          const isImmediate = Math.abs(diff) === 1;

          // 3D positioning calculation
          const xOffset = diff * 52;
          const zDistance = isCenter ? 0 : -150 * Math.abs(diff);
          const rotateY = diff * -16;
          const scale = isCenter ? 1 : 0.86 - Math.abs(diff) * 0.08;
          const opacity = isCenter ? 1 : isImmediate ? 0.55 : 0.2;
          const zIndex = 30 - Math.abs(diff) * 10;

          const tags = project.tag.split("·").map((t) => t.trim());
          const domain = getDomain(project.href);
          const isExternal = project.href.startsWith("http");

          return (
            <motion.div
              key={project.n}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40) next();
                else if (info.offset.x > 40) prev();
              }}
              animate={{
                x: `${xOffset}%`,
                z: zDistance,
                rotateY: rotateY,
                scale: scale,
                opacity: opacity,
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                setActive(index);
              }}
              style={{
                zIndex: zIndex,
                transformStyle: "preserve-3d",
              }}
              className={`absolute w-[86%] xs:w-[84%] sm:w-[500px] md:w-[600px] lg:w-[660px] h-[355px] sm:h-[420px] md:h-[475px] rounded-2xl sm:rounded-3xl border border-border bg-card p-3.5 sm:p-5 md:p-6 shadow-2xl flex flex-col justify-between cursor-pointer will-change-transform transform-gpu ${
                isCenter
                  ? "border-primary/50 shadow-glow"
                  : "hover:opacity-75 hover:border-border/90"
              }`}
            >
              {/* Top Browser Window Header */}
              <div>
                <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-border/70">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f56] opacity-80" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ffbd2e] opacity-80" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27c93f] opacity-80" />
                  </div>

                  <div className="hidden sm:flex items-center gap-2 px-3 py-0.5 rounded-full bg-secondary/70 border border-border/60 text-muted-foreground font-mono text-[11px] max-w-[260px] truncate">
                    <Lock className="w-3 h-3 text-primary shrink-0" />
                    <span className="truncate">{domain}</span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs">
                    <span className="text-primary font-bold">{project.n}</span>
                    <span className="text-border">/</span>
                    <span className="text-muted-foreground">{project.year}</span>
                  </div>
                </div>

                {/* Decorative Visual Preview Banner — compact on mobile */}
                <div
                  className={`relative mt-2.5 sm:mt-3.5 w-full h-20 sm:h-28 md:h-32 rounded-lg sm:rounded-xl border border-border/60 overflow-hidden bg-gradient-to-br ${project.gradient} p-2.5 sm:p-3.5 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-card/85 backdrop-blur-md border border-border/60 font-mono text-[8.5px] sm:text-[10px] uppercase tracking-widest text-primary font-medium">
                      {project.category}
                    </span>
                    <span className="font-mono text-[8.5px] sm:text-[10px] text-muted-foreground tracking-widest uppercase">
                      {project.n} of {items.length}
                    </span>
                  </div>

                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse" />
                      <span className="font-mono text-[9.5px] sm:text-[11px] text-foreground font-medium truncate max-w-[150px] sm:max-w-[220px]">
                        {domain}
                      </span>
                    </div>
                    {isExternal && (
                      <span className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-widest text-primary/80 flex items-center gap-1">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Title & Description */}
                <h3 className="font-display text-base sm:text-xl md:text-2xl font-bold tracking-tight mt-2 sm:mt-3 text-foreground line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-[11px] sm:text-xs md:text-sm leading-snug sm:leading-relaxed mt-1 line-clamp-2">
                  {project.desc}
                </p>
              </div>

              {/* Card Bottom Area: Tags & Action Buttons */}
              <div>
                <div className="flex flex-wrap gap-1 mb-2 sm:mb-3">
                  {tags.slice(0, 3).map((tag, ti) => (
                    <span
                      key={ti}
                      className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-secondary/80 text-foreground border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                  {tags.length > 3 && (
                    <span className="font-mono text-[8.5px] sm:text-[10px] px-1.5 py-0.5 rounded text-muted-foreground">
                      +{tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="pt-2 sm:pt-2.5 border-t border-border/70 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] sm:text-[11px] text-muted-foreground">
                    Project {project.n} / {items.length}
                  </span>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {project.href.includes("github.com") && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
                        title="View Source on GitHub"
                      >
                        <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </a>
                    )}
                    <a
                      href={project.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-primary text-primary-foreground font-mono text-[10.5px] sm:text-xs uppercase tracking-widest hover:shadow-glow transition-all hover:scale-105 active:scale-95 shadow-md font-semibold"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ================= CONTROLS & PAGINATION (Buttons Removed, Clean Centered Dots & Counter) ================= */}
      <div className="mt-4 sm:mt-6 flex flex-col items-center justify-center gap-2.5 px-2">
        {/* Slide Counter Info */}
        <div className="font-mono text-xs text-muted-foreground flex items-center gap-2">
          <span className="text-primary font-bold">
            {active + 1 < 10 ? `0${active + 1}` : active + 1}
          </span>
          <span className="text-border">/</span>
          <span>{items.length < 10 ? `0${items.length}` : items.length}</span>
          <span className="text-border">·</span>
          <span className="text-[11px] truncate max-w-[200px] sm:max-w-[320px] text-foreground font-medium">
            {current.title}
          </span>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto max-w-full py-1 px-2 no-scrollbar">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full shrink-0 ${
                active === i
                  ? "w-6 sm:w-7 h-2 bg-primary"
                  : "w-2 h-2 bg-border hover:bg-muted-foreground/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ================= MAIN WORK SECTION =================
export const Work = () => {
  const [viewMode, setViewMode] = useState<"slider" | "list">("slider");

  return (
    <section id="work" className="container py-10 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6 md:mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
            (02) — Selected Work
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95]">
            Recent <span className="italic text-primary">Work</span>.
          </h2>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex items-center self-start sm:self-auto p-1.5 rounded-2xl border border-border bg-card shadow-sm">
          <button
            type="button"
            onClick={() => setViewMode("slider")}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 ${
              viewMode === "slider"
                ? "bg-primary text-primary-foreground shadow-sm font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 ${
              viewMode === "list"
                ? "bg-primary text-primary-foreground shadow-sm font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>
        </div>
      </div>

      {/* Render Active View */}
      <AnimatePresence mode="wait">
        {viewMode === "slider" ? (
          <motion.div
            key="slider-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            <Carousel3D items={projects} />
          </motion.div>
        ) : (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="border-t border-border mt-4"
          >
            {projects.map((p, i) => (
              <motion.a
                key={p.n}
                href={p.href}
                target={p.href.startsWith("http") ? "_blank" : undefined}
                rel={p.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="group block border-b border-border py-4 sm:py-5 transition-colors hover:bg-secondary/40"
              >
                <div className="flex flex-col md:grid md:grid-cols-12 gap-2 md:gap-4 md:items-center">
                  <div className="flex items-center justify-between md:contents">
                    <div className="md:col-span-1 font-mono text-xs text-muted-foreground">
                      {p.n}
                    </div>
                    <div className="md:col-span-1 font-mono text-xs text-muted-foreground md:hidden">
                      {p.year}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="font-display text-xl sm:text-2xl md:text-4xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                      {p.title}
                    </h3>
                  </div>

                  <div className="md:col-span-4 text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed">
                    {p.desc}
                  </div>

                  <div className="hidden md:block md:col-span-1 font-mono text-xs text-muted-foreground">
                    {p.year}
                  </div>

                  <div className="flex justify-end md:col-span-1">
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-500 group-hover:rotate-45 group-hover:text-primary" />
                  </div>
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-primary">
                  {p.tag}
                </p>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
