import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  url: string;
  featured?: boolean;
  svg: JSX.Element;
}

const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Inverted pyramid covering every skill from Suraj's resume, About, and 7 projects.
// Row sizes: 9 -> 8 -> 7 -> 6 -> 5 -> 4 (39 items total, self-contained inline SVGs).
const techStack: TechItem[][] = [
  // Row 1 (9) - AI Agents, MCP & LLM Tooling
  [
    {
      name: "AI Automations",
      url: "https://en.wikipedia.org/wiki/Intelligent_automation",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="19" cy="6" r="2.2" />
          <circle cx="19" cy="18" r="2.2" />
          <path d="M7.2 12h4.2l5.4-5.2M11.4 12l5.4 5.2" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "Claude Code",
      url: "https://claude.ai",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "OpenAI Codex",
      url: "https://openai.com/codex/",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M8 10l2.5 2L8 14M13 14h3" />
        </svg>
      ),
    },
    {
      name: "Antigravity",
      url: "https://antigravity.google",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <path d="M12 4l7 15-7-4-7 4 7-15z" />
          <path d="M12 4v11" />
        </svg>
      ),
    },
    {
      name: "AI Agents",
      url: "https://en.wikipedia.org/wiki/Intelligent_agent",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <rect x="5" y="7" width="14" height="11" rx="3" />
          <path d="M12 3v4M9 12h.01M15 12h.01M9.5 15h5" />
          <path d="M2 12h3M19 12h3" />
        </svg>
      ),
    },
    {
      name: "MCP",
      url: "https://modelcontextprotocol.io",
      featured: true,
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="8" width="6" height="8" rx="1.5" />
          <rect x="15" y="8" width="6" height="8" rx="1.5" />
          <path d="M9 10.5h6M9 13.5h6" />
          <circle cx="12" cy="5" r="1.5" />
          <path d="M12 6.5v1.5" />
        </svg>
      ),
    },
    {
      name: "LLMs",
      url: "https://en.wikipedia.org/wiki/Large_language_model",
      svg: (
        <svg {...iconProps}>
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
          <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
        </svg>
      ),
    },
    {
      name: "Hugging Face",
      url: "https://huggingface.co",
      svg: (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="9.2" cy="10.2" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="10.2" r="1" fill="currentColor" stroke="none" />
          <path d="M8.5 14a4 4 0 0 0 7 0" />
        </svg>
      ),
    },
    {
      name: "TrOCR / BERT",
      url: "https://huggingface.co/docs/transformers",
      svg: (
        <svg {...iconProps}>
          <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
          <path d="M7 12h10M9 9h6M9 15h4" />
        </svg>
      ),
    },
  ],
  // Row 2 (8) - ML, NLP & Computer Vision
  [
    {
      name: "PyTorch",
      url: "https://pytorch.org",
      svg: (
        <svg {...iconProps}>
          <path d="M15.2 6.8A6 6 0 1 1 7.8 8L12 3.8l2 2" />
          <circle cx="14.2" cy="7.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "scikit-learn",
      url: "https://scikit-learn.org",
      svg: (
        <svg {...iconProps}>
          <circle cx="9" cy="14" r="5" />
          <circle cx="16.5" cy="9" r="3.5" />
          <path d="M7 14l1.5 1.5L11.5 12" />
        </svg>
      ),
    },
    {
      name: "OpenCV",
      url: "https://opencv.org",
      svg: (
        <svg {...iconProps}>
          <circle cx="12" cy="7" r="3" />
          <circle cx="7" cy="16" r="3" />
          <circle cx="17" cy="16" r="3" />
        </svg>
      ),
    },
    {
      name: "NumPy",
      url: "https://numpy.org",
      svg: (
        <svg {...iconProps}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M9 15V9l6 6V9" />
        </svg>
      ),
    },
    {
      name: "NLP",
      url: "https://en.wikipedia.org/wiki/Natural_language_processing",
      svg: (
        <svg {...iconProps}>
          <path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z" />
          <path d="M8 9h8M8 12.5h5" />
        </svg>
      ),
    },
    {
      name: "OCR",
      url: "https://en.wikipedia.org/wiki/Optical_character_recognition",
      svg: (
        <svg {...iconProps}>
          <rect x="4" y="4" width="16" height="16" rx="2.5" strokeDasharray="4 3" />
          <path d="M8 9h8M8 12h6M8 15h4" />
        </svg>
      ),
    },
    {
      name: "RL & A*",
      url: "https://en.wikipedia.org/wiki/A*_search_algorithm",
      svg: (
        <svg {...iconProps}>
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="6" r="2" />
          <path d="M7 18h4a2 2 0 0 0 2-2V8a2 2 0 0 1 2-2h2" />
          <path d="M15 4l2 2-2 2" strokeOpacity="0.6" />
        </svg>
      ),
    },
    {
      name: "Jupyter",
      url: "https://jupyter.org",
      svg: (
        <svg {...iconProps}>
          <path d="M5 9.5a8.5 5 0 0 1 14 0M19 14.5a8.5 5 0 0 1-14 0" />
          <circle cx="6.5" cy="5.5" r="1.4" />
          <circle cx="17.5" cy="18.5" r="1.4" />
          <circle cx="19" cy="6" r="1" />
        </svg>
      ),
    },
  ],
  // Row 3 (7) - Languages
  [
    {
      name: "Python",
      url: "https://python.org",
      svg: (
        <svg {...iconProps}>
          <path d="M12 3c-3 0-3 1.5-3 3v2h6v1H7c-2 0-4 1.3-4 4s1.6 4 3.5 4H8v-2c0-2 1.6-3.5 3.5-3.5H15c1.7 0 3-1.3 3-3V6c0-1.8-1.5-3-6-3z" />
          <path d="M12 21c3 0 3-1.5 3-3v-2H9v-1h8c2 0 4-1.3 4-4s-1.6-4-3.5-4H16v2c0 2-1.6 3.5-3.5 3.5H9c-1.7 0-3 1.3-3 3V18c0 1.8 1.5 3 6 3z" />
        </svg>
      ),
    },
    {
      name: "Java",
      url: "https://www.java.com",
      svg: (
        <svg {...iconProps}>
          <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4z" />
          <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5M4 21h14" />
        </svg>
      ),
    },
    {
      name: "C",
      url: "https://en.cppreference.com/w/c",
      svg: (
        <svg {...iconProps}>
          <path d="M16.5 8.5a5.5 5.5 0 1 0 0 7" />
          <circle cx="12" cy="12" r="9" strokeOpacity="0.4" />
        </svg>
      ),
    },
    {
      name: "C++",
      url: "https://isocpp.org",
      svg: (
        <svg {...iconProps}>
          <path d="M10.5 8.5a4.5 4.5 0 1 0 0 7" />
          <path d="M14 10v4M12 12h4M19.5 10v4M17.5 12h4" />
        </svg>
      ),
    },
    {
      name: "SQL",
      url: "https://en.wikipedia.org/wiki/SQL",
      svg: (
        <svg {...iconProps}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
          <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
        </svg>
      ),
    },
    {
      name: "JavaScript",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 9v6a1.8 1.8 0 0 1-3 1.2M17.2 10.5c-.5-.8-1.3-1-2.1-.8-.9.2-1.3.9-1.1 1.6.2.6.8.9 1.6 1.1 1 .3 1.8.8 1.8 1.8 0 1.1-1 1.8-2.2 1.8-1 0-1.8-.4-2.3-1.2" />
        </svg>
      ),
    },
    {
      name: "TypeScript",
      url: "https://www.typescriptlang.org",
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 9.5h5.5M9.75 9.5v6.5M17.4 10.5c-.5-.8-1.3-1-2.1-.8-.9.2-1.3.9-1.1 1.6.2.6.8.9 1.6 1.1 1 .3 1.8.8 1.8 1.8 0 1.1-1 1.8-2.2 1.8-1 0-1.8-.4-2.3-1.2" />
        </svg>
      ),
    },
  ],
  // Row 4 (6) - Web & Backend
  [
    {
      name: "React",
      url: "https://react.dev",
      svg: (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      ),
    },
    {
      name: "Tailwind CSS",
      url: "https://tailwindcss.com",
      svg: (
        <svg {...iconProps}>
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.3 10.7 14.3 11.7 17 11.7c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7 14.7 6 12 6z" />
          <path d="M7 12.3c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C8.3 17 9.3 18 12 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.7 13.3 9.7 12.3 7 12.3z" />
        </svg>
      ),
    },
    {
      name: "Vite",
      url: "https://vite.dev",
      svg: (
        <svg {...iconProps}>
          <path d="M20.5 4.5L12 20 3.5 4.5l8.5 2 8.5-2z" />
          <path d="M13 3l-3 7h3.5L11 16" />
        </svg>
      ),
    },
    {
      name: "Node.js",
      url: "https://nodejs.org",
      svg: (
        <svg {...iconProps}>
          <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      ),
    },
    {
      name: "Flask",
      url: "https://flask.palletsprojects.com",
      svg: (
        <svg {...iconProps}>
          <path d="M9 3h6M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      ),
    },
    {
      name: "REST APIs",
      url: "https://en.wikipedia.org/wiki/REST",
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="7" cy="17" r="0.9" fill="currentColor" stroke="none" />
          <path d="M11 7h6M11 17h6" />
        </svg>
      ),
    },
  ],
  // Row 5 (5) - Bots, Data & Infra
  [
    {
      name: "Discord.py",
      url: "https://discordpy.readthedocs.io",
      svg: (
        <svg {...iconProps}>
          <path d="M8.5 6.5c1.1-.4 2.3-.6 3.5-.6s2.4.2 3.5.6l1.8-.9c1.2 1.8 2 4.3 2.2 7.2-.8 1.5-2 2.7-3.4 3.4l-.8-1.4c-.9.3-2.1.5-3.3.5s-2.4-.2-3.3-.5l-.8 1.4c-1.4-.7-2.6-1.9-3.4-3.4.2-2.9 1-5.4 2.2-7.2l1.8.9z" />
          <circle cx="9.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "Telegram Bots",
      url: "https://core.telegram.org/bots",
      svg: (
        <svg {...iconProps}>
          <path d="M21 5L3 11.5l6.5 2.5L18 7.5l-6.5 8 5 4L21 5z" />
        </svg>
      ),
    },
    {
      name: "SQLite",
      url: "https://www.sqlite.org",
      svg: (
        <svg {...iconProps}>
          <path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3v10c0 1.7-3.6 3-8 3s-8-1.3-8-3V7z" />
          <path d="M4 7c0 1.7 3.6 3 8 3s8-1.3 8-3M9 14l2 2 4-4" />
        </svg>
      ),
    },
    {
      name: "Docker",
      url: "https://www.docker.com",
      svg: (
        <svg {...iconProps}>
          <path d="M3 13h15.5c1.5 0 2.5-.8 2.8-2-1-.5-2-.4-2.5.1-.3-1-1-1.6-1.8-1.8-.6.8-.6 1.7-.4 2.4H3v1.3z" />
          <path d="M4 13v2.5a4.5 4.5 0 0 0 4.5 4.5h4A6.5 6.5 0 0 0 19 13.5" />
          <rect x="5" y="9" width="3" height="3" />
          <rect x="9" y="9" width="3" height="3" />
          <rect x="13" y="9" width="3" height="3" />
          <rect x="9" y="5.5" width="3" height="3" />
        </svg>
      ),
    },
    {
      name: "HTML / CSS",
      url: "https://developer.mozilla.org/en-US/docs/Web",
      svg: (
        <svg {...iconProps}>
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      ),
    },
  ],
  // Row 6 (4) - CS Core & Dev Tools
  [
    {
      name: "DSA & Math",
      url: "https://en.wikipedia.org/wiki/Data_structure",
      svg: (
        <svg {...iconProps}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="6" cy="13" r="2" />
          <circle cx="18" cy="13" r="2" />
          <circle cx="12" cy="19" r="2" />
          <path d="M10.4 6.2L7.4 11.4M13.6 6.2l3 5.2M7.6 14.3l2.9 3.4M16.4 14.3l-2.9 3.4" />
        </svg>
      ),
    },
    {
      name: "OOP & DBMS",
      url: "https://en.wikipedia.org/wiki/Object-oriented_programming",
      svg: (
        <svg {...iconProps}>
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.5" />
          <path d="M6.5 11v2a1 1 0 0 0 1 1h1M17.5 11v2a1 1 0 0 1-1 1h-1" />
        </svg>
      ),
    },
    {
      name: "Git & GitHub",
      url: "https://github.com",
      svg: (
        <svg {...iconProps}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      ),
    },
    {
      name: "VS Code",
      url: "https://code.visualstudio.com",
      svg: (
        <svg {...iconProps}>
          <path d="M16.5 3.5L6.5 13.5 4 11.5 2.5 12.8 6.5 16.5 16.5 6.5l5 2.5v6L16.5 20.5 12 16" />
          <path d="M16.5 3.5v17" />
        </svg>
      ),
    },
  ],
];

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
        </video>
        <div className="techstack-overlay"></div>
      </div>

      <div className="techstack-content">
        <h2>Tech Stack</h2>
        <p className="techstack-subtitle">
          Applied AI, MCP &amp; automation backed by full-stack engineering and CS foundations
        </p>

        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`techstack-item ${tech.featured ? "techstack-item-featured" : ""}`}
                  title={tech.name}
                  data-cursor="disable"
                >
                  <div className="techstack-icon">{tech.svg}</div>
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
