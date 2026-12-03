import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useTransform,
} from "framer-motion";
import {
  Sparkles,
  Mail,
  ExternalLink,
  Play,
  X,
  Lock,
  ChevronRight,
  FolderGit2,
  Star,
  GitFork,
  Search,
  Layers,
  Terminal,
  Command,
  Cpu,
  ShieldAlert,
  CheckCircle2,
  Copy,
  Check,
  Zap,
  Home,
  Code2,
} from "lucide-react";

const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GITHUB_USERNAME = "rutujaharugade72-stack";

const FLAGSHIP_PROJECTS = [
  {
    id: "ai-website-builder",
    repoMatch: "website",
    title: "AI Builds My Website",
    subtitle: "Prompt-to-Production Editable Website Engine",
    badge: "AI FULL-STACK ENGINE",
    metrics: "Structured JSON Schema • Conflict-Safe Edits • MySQL",
    description:
      "Generates complete, multi-section business websites from natural-language prompts while preserving existing user customizations through deterministic Laravel service layers.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
    domains: ["fullstack", "languages", "cloud"],
    liveUrl: "https://github.com/rutujaharugade72-stack",
    githubUrl: "https://github.com/rutujaharugade72-stack",
    hasVideo: false,
    architecture: ["Business Prompt", "AI Layout Synthesizer", "Laravel Service", "Live Editable DOM"],
  },
  {
    id: "learniq",
    repoMatch: "learniq",
    title: "LearnIQ",
    subtitle: "AI-Powered Study Assistant & Knowledge Workspace",
    badge: "DEPLOYED MERN + AI",
    metrics: "Smart Summaries • Flashcard Synthesis • Vercel Edge",
    description:
      "Full-stack study-assistant web application designed to turn dense engineering notes into structured study guides, interactive Q&A, and adaptive revision flows.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    domains: ["fullstack", "cloud", "security_ai"],
    liveUrl: "https://learniq-frontend.vercel.app",
    githubUrl: "https://github.com/rutujaharugade72-stack",
    hasVideo: false,
    architecture: ["React + Vite UI", "Express REST API", "AI Study Engine", "MongoDB Atlas"],
  },
  {
    id: "sentrashield",
    repoMatch: "sentrashield",
    title: "SentraShield",
    subtitle: "Reverse-Proxy Web Application Firewall & Vulnerability Scanner",
    badge: "CLOUD SECURITY INFRA",
    metrics: "<12ms Latency • SQLi / XSS / Log4Shell • Neon PG",
    description:
      "Full-stack reverse-proxy WAF engineered from scratch with FastAPI, SQLAlchemy async audit logging, weighted heuristic risk scoring, and real-time SOC telemetry.",
    stack: ["Python", "FastAPI", "React", "Neon PostgreSQL", "Docker"],
    domains: ["fullstack", "security_ai", "cloud", "languages"],
    liveUrl: "https://sentrashield-gray.vercel.app",
    githubUrl: "https://github.com/rutujaharugade72-stack",
    hasVideo: true,
    architecture: ["Client :8080", "FastAPI Risk Engine", "Neon waf_logs", "Upstream :5000"],
  },
  {
    id: "scamurai",
    repoMatch: "scamurai",
    title: "Scamurai",
    subtitle: "AI Scam & Phishing Threat Detection Platform",
    badge: "AI CYBER DEFENSE",
    metrics: "Real-Time Link & Message Audit • Risk Scoring",
    description:
      "Intelligent anti-scam and phishing analysis engine that inspects suspicious URLs, messages, and social-engineering patterns to flag fraud vectors before users get compromised.",
    stack: ["Python", "React.js", "JavaScript", "AI Detection", "REST API"],
    domains: ["security_ai", "fullstack", "languages"],
    liveUrl: "https://github.com/rutujaharugade72-stack",
    githubUrl: "https://github.com/rutujaharugade72-stack",
    hasVideo: false,
    architecture: ["Suspicious Input", "Pattern & URL Scanner", "AI Risk Classifier", "Threat Verdict"],
  },
  {
    id: "hackaware",
    repoMatch: "hackaware",
    title: "HackAware",
    subtitle: "Interactive Cyber Attack & Defense Simulation Lab",
    badge: "INTERACTIVE SANDBOX",
    metrics: "CSRF • XSS • Dictionary Attack • Ransomware Labs",
    description:
      "Hands-on cybersecurity awareness platform featuring safe, interactive attack simulations that demonstrate how vulnerabilities execute and how developers patch them.",
    stack: ["React.js", "JavaScript", "Node.js", "MongoDB"],
    domains: ["security_ai", "fullstack", "cloud"],
    liveUrl: "https://github.com/rutujaharugade72-stack",
    githubUrl: "https://github.com/rutujaharugade72-stack",
    hasVideo: false,
    architecture: ["Sandbox Client", "Attack Vector Engine", "Mitigation Inspector", "Telemetry Store"],
  },
];

const SKILL_DOMAINS = [
  {
    id: "languages",
    title: "Core Programming Languages",
    tagline: "Multi-paradigm systems, scripting & object-oriented foundations",
    skills: [
      { name: "Python", level: 94 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Java", level: 88 },
      { name: "C++", level: 86 },
      { name: "C", level: 85 },
      { name: "PHP", level: 84 },
      { name: "R", level: 80 },
      { name: "SQL", level: 90 },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Web & APIs",
    tagline: "High-speed backends, reactive interfaces & clean REST architectures",
    skills: [
      { name: "React.js", level: 93 },
      { name: "FastAPI", level: 92 },
      { name: "Node.js & Express", level: 89 },
      { name: "Next.js", level: 86 },
      { name: "Laravel", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 88 },
    ],
  },
  {
    id: "cloud",
    title: "Databases, Cloud & DevOps",
    tagline: "Containerized deployments, relational/document stores & CI workflows",
    skills: [
      { name: "PostgreSQL (Neon)", level: 91 },
      { name: "MySQL", level: 89 },
      { name: "MongoDB", level: 88 },
      { name: "Docker", level: 85 },
      { name: "Git & GitHub", level: 94 },
      { name: "Postman", level: 92 },
      { name: "Vercel & Google Colab", level: 90 },
    ],
  },
  {
    id: "security_ai",
    title: "Cybersecurity, AI & QA",
    tagline: "Reverse-proxy packet inspection, threat detection & STLC testing",
    skills: [
      { name: "Reverse-Proxy WAF", level: 93 },
      { name: "OWASP Top 10 & Vuln Scanning", level: 90 },
      { name: "AI Prompt & Schema Pipelines", level: 89 },
      { name: "STLC Manual & Regression QA", level: 88 },
    ],
  },
];

const SANDBOX_SCENARIOS = [
  {
    id: "waf",
    label: "Test SentraShield WAF",
    engine: "SentraShield FastAPI Reverse Proxy (:8080)",
    input: `POST /api/v1/auth  {"user": "' OR 1=1--", "role": "admin"}`,
    steps: [
      "Inspecting headers, query parameters & JSON body...",
      "Heuristic SQLi signature matched (Rule #SQL-104) • Risk Score: 95 / 30",
      "Persisting forensic event to Neon PostgreSQL (waf_logs)...",
    ],
    verdict: "403 FORBIDDEN — THREAT NEUTRALIZED IN 11.4ms",
    verdictColor: "text-red-400 border-red-500/40 bg-red-500/10",
  },
  {
    id: "scam",
    label: "Test Scamurai Detector",
    engine: "Scamurai AI Phishing & Fraud Engine",
    input: `URL: https://hdfc-kyc-verify-urgent.xyz/login?token=9921`,
    steps: [
      "Extracting domain entropy, TLD reputation & SSL age...",
      "Brand impersonation + urgency lure detected (Confidence: 97.4%)",
      "Flagging social-engineering payload & generating user alert...",
    ],
    verdict: "HIGH-RISK PHISHING VECTOR — ACCESS BLOCKED",
    verdictColor: "text-amber-300 border-amber-500/40 bg-amber-500/10",
  },
  {
    id: "builder",
    label: "Test AI Website Engine",
    engine: "AI Builds My Website (Laravel + JSON Schema)",
    input: `Prompt: "Create a modern solar energy consultancy site in Mumbai"`,
    steps: [
      "Synthesizing deterministic section tree (Hero, Metrics, Services, CTA)...",
      "Validating schema integrity & preserving existing custom theme tokens...",
      "Hydrating editable Blade/DOM blocks into MySQL storage...",
    ],
    verdict: "200 OK — 5 EDITABLE SECTIONS GENERATED IN 1.2s",
    verdictColor: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10",
  },
];

/* 60FPS INTERACTIVE 3D GEOMETRIC CORE + NEURAL PARTICLE SPHERE */
function Interactive3DCore() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.35;
    let targetRotY = 0.45;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    const spherePoints = [];
    const numPoints = 115;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      spherePoints.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        isAccent: i % 6 === 0,
      });
    }

    const knotPoints = [];
    const knotSegments = 96;
    for (let i = 0; i < knotSegments; i++) {
      const t = (i / knotSegments) * Math.PI * 2;
      const x = (2 + Math.cos(3 * t)) * Math.cos(2 * t) * 0.25;
      const y = (2 + Math.cos(3 * t)) * Math.sin(2 * t) * 0.25;
      const z = Math.sin(3 * t) * 0.25;
      knotPoints.push({ x, y, z });
    }

    let angleX = 0;
    let angleY = 0;

    const project = (pt, radius, cx, cy, ax, ay) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.z * cosY + pt.x * sinY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + pt.y * sinX;

      const fov = 3.2;
      const scale = fov / (fov + z2);
      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.37;

      targetRotY += 0.0065;
      targetRotX += 0.003;
      angleY += (targetRotY + mouseX * 1.5 - angleY) * 0.06;
      angleX += (targetRotX + mouseY * 1.15 - angleX) * 0.06;

      const projected = spherePoints.map((p) => ({
        ...project(p, radius, cx, cy, angleX, angleY),
        isAccent: p.isAccent,
      }));

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radius * 0.43) {
            const alpha = (1 - dist / (radius * 0.43)) * 0.3 * projected[i].scale;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 1.1 * window.devicePixelRatio;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      const projectedKnot = knotPoints.map((p) =>
        project(p, radius * 0.96, cx, cy, -angleX * 1.45, -angleY * 1.45)
      );
      ctx.beginPath();
      projectedKnot.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(96, 165, 250, 0.72)";
      ctx.lineWidth = 2.3 * window.devicePixelRatio;
      ctx.stroke();

      projected
        .sort((a, b) => b.z - a.z)
        .forEach((p) => {
          const dotRadius = (p.isAccent ? 4.3 : 2.3) * p.scale * window.devicePixelRatio;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1, dotRadius), 0, Math.PI * 2);
          ctx.fillStyle = p.isAccent
            ? `rgba(52, 211, 153, ${0.45 + p.scale * 0.45})`
            : `rgba(34, 211, 238, ${0.32 + p.scale * 0.5})`;
          ctx.fill();
        });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center">
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-emerald-400/20 blur-3xl pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute bottom-2 px-4 py-1.5 rounded-full bg-slate-950/85 border border-cyan-400/30 font-mono text-[11px] text-cyan-300 backdrop-blur-md">
        INTERACTIVE 3D MESH • MOVE CURSOR TO ROTATE
      </div>
    </div>
  );
}

/* 3D SPATIAL DEPTH CARD */
function Spatial3DCard({ children, delay = 0, highlighted = false }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [rotate, setRotate] = useState({ x: 0, y: 0, hovered: false });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    setRotate({
      x: ((y / rect.height) - 0.5) * -14,
      y: ((x / rect.width) - 0.5) * 14,
      hovered: true,
    });
  }

  function handleMouseLeave() {
    setRotate({ x: 0, y: 0, hovered: false });
  }

  const glare = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.22), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          scale: rotate.hovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`group relative h-full rounded-3xl bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-transparent border ${
          highlighted
            ? "border-cyan-400/75 shadow-[0_0_45px_rgba(34,211,238,0.2)]"
            : "border-white/10 hover:border-cyan-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        } p-7 backdrop-blur-xl transition-colors`}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: glare }}
        />
        <div
          style={{
            transform: rotate.hovered ? "translateZ(28px)" : "translateZ(0px)",
            transition: "transform 0.25s ease-out",
          }}
          className="relative z-10 h-full flex flex-col justify-between"
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* MACOS-STYLE MAGNETIC DOCK ITEM */
function DockIcon({ mouseX, label, onClick, href, children }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const widthSync = useTransform(distance, [-120, 0, 120], [42, 62, 42]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="group relative rounded-2xl bg-slate-900/90 border border-white/15 hover:border-cyan-400/70 flex items-center justify-center text-slate-200 hover:text-cyan-300 shadow-lg cursor-pointer transition-colors"
    >
      {children}
      <span className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-lg bg-slate-950 border border-cyan-400/30 font-mono text-[10px] text-cyan-200 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  }
  return <button onClick={onClick}>{inner}</button>;
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const [activeArch, setActiveArch] = useState("ai-website-builder");
  const [activeStage, setActiveStage] = useState(0);
  const [activeDomain, setActiveDomain] = useState("languages");
  const [activeSandbox, setActiveSandbox] = useState("waf");
  const [sandboxRunKey, setSandboxRunKey] = useState(0);

  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [repoSearch, setRepoSearch] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");

  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 25 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 25 });
  const globalAura = useMotionTemplate`radial-gradient(650px circle at ${smoothX}px ${smoothY}px, rgba(6, 182, 212, 0.14), transparent 70%)`;

  const dockMouseX = useMotionValue(Infinity);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  // Fast 1.1s Cyber Boot Preloader
  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1100);
    return () => clearTimeout(t);
  }, []);

  // Global Ctrl+K / Cmd+K Command Palette listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
    }, 1050);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data.filter((r) => !r.fork));
        }
      })
      .catch(() => {})
      .finally(() => setLoadingRepos(false));
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("rutujaharugade72@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const resolvedFlagships = FLAGSHIP_PROJECTS.map((proj) => {
    const matched = repos.find((r) =>
      r.name.toLowerCase().includes(proj.repoMatch.toLowerCase())
    );
    return {
      ...proj,
      githubUrl: matched ? matched.html_url : proj.githubUrl,
      liveUrl:
        matched && matched.homepage && matched.homepage.startsWith("http")
          ? matched.homepage
          : proj.liveUrl,
    };
  });

  const languages = [
    "All",
    ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean))),
  ];

  const filteredRepos = repos.filter((repo) => {
    const matchesLang = selectedLang === "All" || repo.language === selectedLang;
    const matchesQuery =
      repo.name.toLowerCase().includes(repoSearch.toLowerCase()) ||
      (repo.description || "").toLowerCase().includes(repoSearch.toLowerCase());
    return matchesLang && matchesQuery;
  });

  const currentProject =
    resolvedFlagships.find((p) => p.id === activeArch) || resolvedFlagships[0];
  const currentDomain =
    SKILL_DOMAINS.find((d) => d.id === activeDomain) || SKILL_DOMAINS[0];
  const currentScenario =
    SANDBOX_SCENARIOS.find((s) => s.id === activeSandbox) || SANDBOX_SCENARIOS[0];

  const commandActions = [
    {
      label: "Watch 32s SentraShield Launch Reel",
      tag: "VIDEO",
      action: () => {
        setCmdOpen(false);
        setVideoOpen(true);
      },
    },
    {
      label: "Jump to Interactive Skill Matrix",
      tag: "SKILLS",
      action: () => {
        setCmdOpen(false);
        document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Test Live Engines Sandbox (WAF • Scamurai • AI Builder)",
      tag: "SANDBOX",
      action: () => {
        setCmdOpen(false);
        document.getElementById("sandbox")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Explore Featured 3D Projects",
      tag: "PROJECTS",
      action: () => {
        setCmdOpen(false);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: `Browse All GitHub Repositories (${repos.length})`,
      tag: "GITHUB",
      action: () => {
        setCmdOpen(false);
        document.getElementById("all-repos")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Copy Email (rutujaharugade72@gmail.com)",
      tag: "CONTACT",
      action: () => {
        copyEmail();
        setCmdOpen(false);
      },
    },
  ].filter((item) => item.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div
      onMouseMove={(e) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }}
      className="min-h-screen bg-[#030509] text-slate-100 relative selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden"
    >
      {/* CINEMATIC BOOT PRELOADER */}
      <AnimatePresence>
        {booting && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[100] bg-[#030509] flex flex-col items-center justify-center p-6 font-mono"
          >
            <div className="flex items-center gap-3 text-cyan-400 text-sm tracking-widest mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              INITIALIZING RUTUJA.OS // 3D ENGINE & GITHUB SYNC
            </div>
            <div className="w-72 h-1.5 rounded-full bg-slate-900 overflow-hidden border border-cyan-500/30">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.95, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drifting 3D Perspective Grid */}
      <motion.div
        animate={{ backgroundPosition: ["0px 0px", "64px 64px"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: globalAura }}
      />

      {/* Top Navigation HUD */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#030509]/80 border-b border-white/10">
        <motion.div
          style={{ scaleX, transformOrigin: "0%" }}
          className="h-[2px] bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400"
        />
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-bold tracking-wider text-white">RUTUJA.HARUGADE</span>
            <span className="hidden md:inline text-slate-500">// FULL-STACK • AI • SYSTEMS</span>
          </div>

          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#stack" className="hover:text-cyan-400 transition">
              Skills
            </a>
            <a href="#sandbox" className="hidden sm:inline hover:text-cyan-400 transition">
              Live Lab
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>
            <a href="#all-repos" className="hidden md:inline hover:text-cyan-400 transition">
              GitHub ({repos.length || "All"})
            </a>
            <button
              onClick={() => setCmdOpen(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold hover:bg-cyan-500/25 transition cursor-pointer"
            >
              <Command className="w-3.5 h-3.5" />
              Ctrl K
            </button>
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-6 pt-12 pb-32 relative z-10">
        {/* HERO SECTION WITH LIVE 3D INTERACTIVE MESH */}
        <section className="mb-24 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-xs tracking-widest uppercase mb-6"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Computer Engineering • Full-Stack, AI & Systems
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.06] mb-6"
            >
              Building{" "}
              <motion.span
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-300"
              >
                AI Web Engines,
              </motion.span>{" "}
              Scalable APIs & Cloud Infrastructure.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8"
            >
              I&apos;m <strong className="text-white">Rutuja Tanaji Harugade</strong>, a Computer
              Engineering student at{" "}
              <strong className="text-white">Government Polytechnic Mumbai</strong>. From
              prompt-to-production AI website generators and anti-scam engines to reverse-proxy
              Web Application Firewalls, I engineer end-to-end software with Python, FastAPI,
              React, Laravel, and PostgreSQL.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                href="#sandbox"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold shadow-[0_0_45px_rgba(6,182,212,0.4)]"
              >
                <Zap className="w-5 h-5 fill-slate-950" />
                Test My Engines Live
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 hover:border-cyan-400/50 transition font-medium"
              >
                <Github className="w-5 h-5 text-cyan-400" />
                GitHub ({repos.length > 0 ? `${repos.length} Repos` : "Profile"})
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={copyEmail}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 hover:border-cyan-400/50 transition font-medium cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 text-cyan-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <Interactive3DCore />
          </motion.div>
        </section>

        {/* INTERACTIVE SKILL-TO-PROJECT MATRIX */}
        <section id="stack" className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-1">
                Interactive Capability Explorer
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold">Skills & Engineering Stack</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SKILL_DOMAINS.map((dom) => (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  key={dom.id}
                  onClick={() => setActiveDomain(dom.id)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition cursor-pointer ${
                    activeDomain === dom.id
                      ? "bg-cyan-500/20 border border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                      : "bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {dom.title.split(" ")[0]} {dom.title.split(" ")[1]}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-7">
            {/* Animated Skill Bars */}
            <div className="lg:col-span-7 p-7 rounded-3xl bg-[#080C14]/90 border border-cyan-500/25 backdrop-blur-xl">
              <div className="text-xl font-bold text-white mb-1">{currentDomain.title}</div>
              <p className="text-sm text-slate-400 mb-6">{currentDomain.tagline}</p>

              <div className="space-y-4">
                {currentDomain.skills.map((skill, i) => (
                  <div key={`${currentDomain.id}-${skill.name}`}>
                    <div className="flex justify-between font-mono text-xs mb-1.5">
                      <span className="text-slate-200 font-semibold">{skill.name}</span>
                      <span className="text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.65, delay: i * 0.06, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Matching Real Projects Built With This Domain */}
            <div className="lg:col-span-5 p-7 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-2">
                  Applied In Production Builds
                </div>
                <div className="text-lg font-bold text-white mb-4">
                  Projects Powered by This Stack
                </div>
                <div className="space-y-3">
                  {resolvedFlagships
                    .filter((p) => p.domains.includes(activeDomain))
                    .map((proj) => (
                      <a
                        key={proj.id}
                        href="#projects"
                        className="block p-4 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-cyan-400/50 transition"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-cyan-300">{proj.title}</span>
                          <span className="font-mono text-[10px] text-slate-400">{proj.badge}</span>
                        </div>
                        <div className="text-xs text-slate-400 line-clamp-1">{proj.subtitle}</div>
                      </a>
                    ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-slate-400 flex items-center justify-between">
                <span>GP Mumbai • Computer Engg</span>
                <span className="text-emerald-400">● 8+ Languages</span>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE "TEST MY ENGINES" LIVE SANDBOX */}
        <section id="sandbox" className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-1">
                Playable Architecture Simulation
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold">Test My Engines Live</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SANDBOX_SCENARIOS.map((sc) => (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  key={sc.id}
                  onClick={() => {
                    setActiveSandbox(sc.id);
                    setSandboxRunKey((k) => k + 1);
                  }}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition cursor-pointer ${
                    activeSandbox === sc.id
                      ? "bg-cyan-500/20 border border-cyan-400 text-cyan-300"
                      : "bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {sc.label}
                </motion.button>
              ))}
            </div>
          </div>

          <div
            key={`${activeSandbox}-${sandboxRunKey}`}
            className="p-7 rounded-3xl bg-[#070B14]/95 border border-cyan-500/35 font-mono shadow-[0_0_70px_rgba(6,182,212,0.14)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-2.5 text-xs text-cyan-300">
                <Terminal className="w-4 h-4" />
                {currentScenario.engine}
              </div>
              <button
                onClick={() => setSandboxRunKey((k) => k + 1)}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 cursor-pointer"
              >
                ↻ Re-run Payload
              </button>
            </div>

            <div className="p-4 rounded-xl bg-black/60 border border-white/10 text-sm text-slate-200 mb-5 overflow-x-auto">
              <span className="text-cyan-400 mr-2">$</span>
              {currentScenario.input}
            </div>

            <div className="space-y-2.5 mb-6 text-xs sm:text-sm">
              {currentScenario.steps.map((step, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.25 }}
                  className="flex items-center gap-2.5 text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{step}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className={`px-5 py-3.5 rounded-xl border text-sm font-bold text-center ${currentScenario.verdictColor}`}
            >
              {currentScenario.verdict}
            </motion.div>
          </div>
        </section>

        {/* 3D SPATIAL PROJECT CARDS */}
        <section id="projects" className="mb-24">
          <div className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-1">
            3D Depth Showcase • Hover to Tilt in Z-Space
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10">Featured Engineering</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {resolvedFlagships.map((project, idx) => (
              <Spatial3DCard
                key={project.id}
                delay={idx * 0.08}
                highlighted={project.domains.includes(activeDomain)}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-mono text-xs font-bold">
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{project.metrics}</span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-white mb-1">{project.title}</h3>
                  <p className="text-sm font-medium text-cyan-300/90 mb-4">{project.subtitle}</p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live / Demo
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition ml-4"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>

                    {project.hasVideo && (
                      <motion.button
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setVideoOpen(true)}
                        className="ml-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold hover:bg-cyan-500/30 transition cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-cyan-300" />
                        32s Video
                      </motion.button>
                    )}
                  </div>
                </div>
              </Spatial3DCard>
            ))}
          </div>
        </section>

        {/* INTERACTIVE 3D ARCHITECTURE BLUEPRINT */}
        <section id="architecture" className="mb-24">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-1">
                Live Data-Flow Simulation
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Interactive System Blueprint
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {resolvedFlagships.map((proj) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={proj.id}
                  onClick={() => setActiveArch(proj.id)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition cursor-pointer ${
                    activeArch === proj.id
                      ? "bg-cyan-500/20 border border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                      : "bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {proj.title}
                </motion.button>
              ))}
            </div>
          </div>

          <div
            style={{ perspective: 1000 }}
            className="p-8 rounded-3xl bg-[#080C14]/90 border border-cyan-500/25 backdrop-blur-xl shadow-[0_0_60px_rgba(6,182,212,0.08)]"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {currentProject.architecture.map((node, index) => {
                const isPulse = activeStage === index;
                return (
                  <React.Fragment key={node}>
                    <motion.div
                      key={`${currentProject.id}-${node}`}
                      animate={{
                        scale: isPulse ? 1.07 : 1,
                        rotateY: isPulse ? 6 : 0,
                        borderColor: isPulse
                          ? "rgba(34, 211, 238, 0.9)"
                          : "rgba(255, 255, 255, 0.1)",
                        boxShadow: isPulse
                          ? "0 0 38px rgba(34, 211, 238, 0.35)"
                          : "0 0 0px rgba(0,0,0,0)",
                      }}
                      transition={{ duration: 0.35 }}
                      className="w-full md:flex-1 p-5 rounded-2xl bg-slate-900/95 border text-center"
                    >
                      <div className="flex items-center justify-center gap-1.5 text-xs font-mono text-cyan-400 mb-1">
                        {isPulse && (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        )}
                        STAGE 0{index + 1}
                      </div>
                      <div className="font-bold text-base text-white">{node}</div>
                    </motion.div>
                    {index < currentProject.architecture.length - 1 && (
                      <motion.div
                        animate={{
                          x: activeStage === index ? [0, 7, 0] : 0,
                          opacity: activeStage === index ? 1 : 0.4,
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <ChevronRight className="w-6 h-6 text-cyan-400 rotate-90 md:rotate-0 shrink-0" />
                      </motion.div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* ALL GITHUB REPOSITORIES (AUTO-SYNCED FROM GITHUB API) */}
        <section id="all-repos" className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Synced • github.com/{GITHUB_USERNAME}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                All GitHub Repositories ({repos.length})
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={repoSearch}
                onChange={(e) => setRepoSearch(e.target.value)}
                placeholder="Search repositories..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {languages.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {languages.map((lang) => (
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  key={lang}
                  onClick={() => setSelectedLang(lang)}
                  className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition cursor-pointer ${
                    selectedLang === lang
                      ? "bg-cyan-500/20 border border-cyan-400 text-cyan-300"
                      : "bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {lang}
                </motion.button>
              ))}
            </div>
          )}

          {loadingRepos ? (
            <div className="p-10 rounded-3xl bg-white/[0.03] border border-white/10 text-center font-mono text-sm text-cyan-300">
              Syncing live repositories from GitHub...
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence>
                {filteredRepos.map((repo, i) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    whileHover={{ y: -7, scale: 1.02, borderColor: "rgba(34,211,238,0.6)" }}
                    key={repo.id}
                    className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 text-cyan-300 font-bold text-base break-all">
                          <FolderGit2 className="w-4 h-4 shrink-0 text-cyan-400" />
                          {repo.name}
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-slate-400 font-mono shrink-0">
                          {repo.stargazers_count > 0 && (
                            <span className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-amber-400" />
                              {repo.stargazers_count}
                            </span>
                          )}
                          {repo.forks_count > 0 && (
                            <span className="flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" />
                              {repo.forks_count}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
                        {repo.description ||
                          `Full-stack / systems repository built by Rutuja Harugade (${
                            repo.language || "Code"
                          }).`}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 font-mono text-[11px] text-cyan-300">
                        {repo.language || "Repository"}
                      </span>

                      <div className="flex items-center gap-3">
                        {repo.homepage && repo.homepage.startsWith("http") && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white transition"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Code
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* BUILDER FOOTER */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-3xl bg-gradient-to-r from-cyan-500/15 via-blue-600/10 to-slate-900 border border-cyan-400/30 text-center"
        >
          <h2 className="text-3xl font-extrabold mb-3">
            Exploring Systems, AI & Full-Stack Engineering
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-7">
            Always building, experimenting with new architectures, and shipping open-source tools
            from Mumbai, India.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="mailto:rutujaharugade72@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-cyan-400 text-slate-950 font-bold"
            >
              <Mail className="w-4 h-4" />
              rutujaharugade72@gmail.com
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="https://linkedin.com/in/rutuja-harugade-b50422375"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 border border-white/15 font-semibold hover:bg-white/15 transition"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              Connect on LinkedIn
            </motion.a>
          </div>
        </motion.section>
      </main>

      {/* FLOATING MAGNETIC BOTTOM DOCK */}
      <div className="fixed bottom-5 inset-x-0 flex justify-center z-40 pointer-events-none">
        <motion.div
          onMouseMove={(e) => dockMouseX.set(e.pageX)}
          onMouseLeave={() => dockMouseX.set(Infinity)}
          className="pointer-events-auto flex items-end gap-3 px-4 py-2.5 rounded-3xl bg-slate-950/80 border border-white/15 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]"
        >
          <DockIcon mouseX={dockMouseX} label="Top" href="#top">
            <Home className="w-5 h-5" />
          </DockIcon>
          <DockIcon mouseX={dockMouseX} label="Skills Matrix" href="#stack">
            <Cpu className="w-5 h-5" />
          </DockIcon>
          <DockIcon mouseX={dockMouseX} label="Live Sandbox" href="#sandbox">
            <Terminal className="w-5 h-5" />
          </DockIcon>
          <DockIcon mouseX={dockMouseX} label="3D Projects" href="#projects">
            <Code2 className="w-5 h-5" />
          </DockIcon>
          <DockIcon
            mouseX={dockMouseX}
            label="SentraShield 32s Reel"
            onClick={() => setVideoOpen(true)}
          >
            <Play className="w-5 h-5 text-cyan-400" />
          </DockIcon>
          <DockIcon
            mouseX={dockMouseX}
            label="GitHub"
            href={`https://github.com/${GITHUB_USERNAME}`}
          >
            <Github className="w-5 h-5" />
          </DockIcon>
          <DockIcon
            mouseX={dockMouseX}
            label="Command Menu (Ctrl+K)"
            onClick={() => setCmdOpen(true)}
          >
            <Command className="w-5 h-5 text-cyan-400" />
          </DockIcon>
        </motion.div>
      </div>

      {/* CTRL+K COMMAND PALETTE MODAL */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-24 p-4"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: -12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: -12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#070B14] border border-cyan-400/40 shadow-[0_0_70px_rgba(6,182,212,0.28)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search className="w-4 h-4 text-cyan-400" />
                <input
                  autoFocus
                  type="text"
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Type a command or search sections..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                />
                <span className="font-mono text-[10px] text-slate-500 px-2 py-0.5 rounded bg-white/5">
                  ESC
                </span>
              </div>

              <div className="p-2 max-h-80 overflow-y-auto space-y-1">
                {commandActions.map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-cyan-500/15 text-left transition cursor-pointer group"
                  >
                    <span className="text-sm text-slate-200 group-hover:text-white">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-white/10 text-cyan-300">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAUNCH VIDEO MODAL */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-[#070B12] border border-cyan-400/40 overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.3)]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5 font-mono text-sm text-cyan-300">
                  <Lock className="w-4 h-4" />
                  SENTRASHIELD — 32s ARCHITECTURAL LAUNCH REEL
                </div>
                <button
                  onClick={() => setVideoOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-black aspect-video">
                <video
                  src="/sentrashield-launch.mp4"
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
