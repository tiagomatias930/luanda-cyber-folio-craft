export type Lang = "pt" | "en";

export type ProjectCategory = "all" | "web" | "mobile" | "ai" | "design" | "security";

export interface ProjectLink {
  label: { pt: string; en: string };
  url: string;
  kind?: "external" | "video";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">[];
  featured?: boolean;
  badge?: {
    label: { pt: string; en: string };
    tone: "cobalt" | "violet" | "forest" | "neutral";
  };
  image?: string;
  iconFallback?: "shield" | "terminal" | "lock";
  description: { pt: string; en: string };
  techs: string[];
  links: ProjectLink[];
  unavailable?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: { pt: string; en: string };
  period: { pt: string; en: string };
  location: { pt: string; en: string };
  bullets: { pt: string[]; en: string[] };
}

export interface SkillGroup {
  id: string;
  tabLabel: { pt: string; en: string };
  title: { pt: string; en: string };
  subtitle: { pt: string; en: string };
  bars: { name: string; level: { pt: string; en: string }; percent: number }[];
  tags: string[];
}

export interface HighlightItem {
  id: string;
  badge: { pt: string; en: string };
  title: { pt: string; en: string };
  url: string;
  tone: "cobalt" | "violet" | "forest";
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: { pt: string; en: string };
  period: { pt: string; en: string };
  location: string;
  current: boolean;
}

export const PROFILE = {
  name: "Tiago Matias",
  shortBrand: "Tiago.",
  email: "tiagomatias072@gmail.com",
  phone: "+244 957 844 802",
  location: "Luanda (Talatona), Angola",
  website: "https://timatias.vercel.app",
  github: "https://github.com/tiagomatias930",
  linkedin: "https://www.linkedin.com/in/tiagomatias-062b88217",
  googleDevs: "https://g.dev/tiagomatias",
  cvPt: "/asset/Tiago_Matias_CV.pdf",
  cvEn: "/asset/Tiago_Matias_CV_EN.pdf",
  heroPhoto: "/ternoMatias.png",
  aboutPhoto: "/pc.jpeg",
};

export const EDUCATION: EducationItem[] = [
  {
    id: "42luanda",
    institution: "42 Luanda",
    degree: {
      pt: "Computer Science (Cadete)",
      en: "Computer Science (Cadet)",
    },
    period: {
      pt: "04/2024 – 04/2027 (previsto)",
      en: "04/2024 – 04/2027 (expected)",
    },
    location: "Luanda, Angola",
    current: true,
  },
  {
    id: "uan",
    institution: "Universidade Agostinho Neto",
    degree: {
      pt: "Engenharia de Software",
      en: "Software Engineering",
    },
    period: {
      pt: "10/2022 – 07/2024",
      en: "10/2022 – 07/2024",
    },
    location: "Luanda, Angola",
    current: false,
  },
];

export const CERTIFICATIONS: { name: string; category: string }[] = [
  { name: "Analista SOC na Era da IA", category: "Segurança" },
  { name: "NLW Journey: Fullstack", category: "Fullstack" },
  { name: "Imersão Agentes de IA", category: "IA & Agentes" },
  { name: "Certificação de Desenvolvimento Frontend com Angular", category: "Frontend" },
  { name: "Certificações Solyd", category: "Cibersegurança" },
];

export const UI_COPY = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      skills: "Competências",
      projects: "Portfólio",
      experience: "Experiência",
      contact: "Contacto",
      cv: "Ver CV",
    },
    hero: {
      status: "Engenheiro de Software Júnior · JV Solutions AO",
      headlineLine1: "Tiago Matias.",
      headlineLine2: "Engenheiro de Software.",
      subtext:
        "Engenheiro de Software com foco em Desenvolvimento Web, Mobile, Arquitetura de Software e soluções tecnológicas — atualmente na JV Solutions AO em Luanda, Angola.",
      primaryCta: "Ver Projetos",
      secondaryCta: "Download CV",
    },
    stats: [
      {
        label: "Foco Principal",
        value: "Web & Mobile",
        detail: "Next.js, React, React Native, Flutter & Node.js",
        tone: "cobalt" as const,
      },
      {
        label: "Alcance Global",
        value: "80+ users",
        detail: "Em mais de 7 países com NutriScan App",
        tone: "violet" as const,
      },
      {
        label: "Portfólio Entregue",
        value: "19+ apps",
        detail: "Soluções Educacionais, SaaS, QA & Agentes de IA",
        tone: "cobalt" as const,
      },
    ],
    about: {
      eyebrow: "Resumo Profissional",
      title: "Engenharia de software, arquitetura e entrega em equipa.",
      p1: "Engenheiro de Software com experiência em desenvolvimento web, mobile, arquitetura de software e soluções tecnológicas para o setor educacional. Atualmente Engenheiro de Software Júnior na JV Solutions AO, com passagem pela OdomaTech e pela Pfg Consultoria Educacional.",
      p2: "Formação em Computer Science na 42 Luanda e em Engenharia de Software na Universidade Agostinho Neto, com certificações em Angular, desenvolvimento fullstack, agentes de inteligência artificial e análise SOC.",
      p3: "Motivado a integrar equipas de tecnologia, aplicando boas práticas de arquitetura, qualidade de software (QA) e trabalho colaborativo.",
      meta: [
        { label: "Localização", value: "Luanda (Talatona), Angola" },
        { label: "Telefone", value: "+244 957 844 802" },
        { label: "Email", value: "tiagomatias072@gmail.com" },
        { label: "Idiomas", value: "Português (Nativo) · Inglês (Em constante desenvolvimento)" },
      ],
      eduTitle: "Formação Académica",
      eduSubtitle: "Base académica e engenharia prática",
      certTitle: "Certificações",
    },
    skills: {
      eyebrow: "Competências Técnicas",
      title: "Stack técnico & capacidades",
      subtitle: "Desenvolvimento, arquitetura de software, automação com IA, QA e análise SOC.",
    },
    projects: {
      eyebrow: "Portfólio",
      title: "Projetos selecionados",
      subtitle: "Aplicações reais em produção, produtos mobile, soluções com IA e protótipos UI/UX.",
      showAll: "Ver todos os 19 projectos",
      showFeatured: "Ver apenas destaques",
      unavailable: "Privado / Indisponível",
    },
    highlights: {
      eyebrow: "Destaques & Reconhecimento",
      title: "Hackathons, competições e comunidade",
    },
    experience: {
      eyebrow: "Percurso",
      title: "Experiência profissional",
      subtitle: "Desenvolvimento web e mobile, arquitetura de software e soluções educacionais.",
    },
    cta: {
      title: "Vamos construir algo sólido juntos?",
      subtitle:
        "Disponível para colaborar em equipas de engenharia, projectos web e mobile ou arquitetura de software.",
      primary: "Enviar Email",
      secondary: "LinkedIn",
    },
    footer: {
      tagline: "Engenheiro de Software focado em Desenvolvimento Web, Mobile, Arquitetura e QA.",
      navTitle: "Navegação",
      socialTitle: "Redes & Perfis",
      resourcesTitle: "Contacto & Recursos",
      copyright: "© 2026 Tiago Matias · Luanda (Talatona), Angola",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      cv: "Resume",
    },
    hero: {
      status: "Junior Software Engineer · JV Solutions AO",
      headlineLine1: "Tiago Matias.",
      headlineLine2: "Software Engineer.",
      subtext:
        "Software Engineer focused on Web & Mobile Development, Software Architecture, and EdTech solutions — currently at JV Solutions AO in Luanda, Angola.",
      primaryCta: "View Projects",
      secondaryCta: "Download Resume",
    },
    stats: [
      {
        label: "Core Focus",
        value: "Web & Mobile",
        detail: "Next.js, React, React Native, Flutter & Node.js",
        tone: "cobalt" as const,
      },
      {
        label: "Global Reach",
        value: "80+ users",
        detail: "Across 7+ countries with NutriScan App",
        tone: "violet" as const,
      },
      {
        label: "Shipped Portfolio",
        value: "19+ apps",
        detail: "EdTech, SaaS, QA & AI Agent Solutions",
        tone: "cobalt" as const,
      },
    ],
    about: {
      eyebrow: "Professional Summary",
      title: "Software engineering, architecture, and team delivery.",
      p1: "Software Engineer experienced in web and mobile development, software architecture, and technological solutions for the education sector. Currently a Junior Software Engineer at JV Solutions AO, with previous experience at OdomaTech and Pfg Consultoria Educacional.",
      p2: "Trained in Computer Science at 42 Luanda and Software Engineering at Universidade Agostinho Neto, with certifications in Angular, fullstack development, AI agents, and SOC analysis.",
      p3: "Motivated to contribute to engineering teams by applying solid architecture practices, quality assurance (QA), and collaborative delivery.",
      meta: [
        { label: "Location", value: "Luanda (Talatona), Angola" },
        { label: "Phone", value: "+244 957 844 802" },
        { label: "Email", value: "tiagomatias072@gmail.com" },
        { label: "Languages", value: "Portuguese (Native) · English (Continuously improving)" },
      ],
      eduTitle: "Academic Education",
      eduSubtitle: "Academic foundation & practical engineering",
      certTitle: "Certifications",
    },
    skills: {
      eyebrow: "Technical Skills",
      title: "Technical stack & capabilities",
      subtitle: "Development, software architecture, AI automation, QA, and SOC analysis.",
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Selected projects",
      subtitle: "Production web apps, mobile products, AI solutions, and UI/UX prototypes.",
      showAll: "View all 19 projects",
      showFeatured: "Show featured only",
      unavailable: "Private / Unavailable",
    },
    highlights: {
      eyebrow: "Highlights & Recognition",
      title: "Hackathons, competitions & community",
    },
    experience: {
      eyebrow: "Journey",
      title: "Work experience",
      subtitle: "Web & mobile development, software architecture, and educational technology.",
      certCta: "Open Certifications Library",
    },
    cta: {
      title: "Let's build something solid together?",
      subtitle:
        "Open to collaborating with engineering teams on web, mobile, and software architecture projects.",
      primary: "Send Email",
      secondary: "LinkedIn",
    },
    footer: {
      tagline: "Software Engineer focused on Web & Mobile Development, Architecture, and QA.",
      navTitle: "Navigation",
      socialTitle: "Social & Profiles",
      resourcesTitle: "Contact & Resources",
      copyright: "© 2026 Tiago Matias · Luanda (Talatona), Angola",
      certifications: "42 Certifications",
    },
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "dev",
    tabLabel: { pt: "Desenvolvimento & Tech", en: "Development & Tech" },
    title: { pt: "Desenvolvimento Web, Mobile & Tecnologia", en: "Web, Mobile & Core Tech" },
    subtitle: {
      pt: "Desenvolvimento de Software, Desenvolvimento Web e Desenvolvimento Mobile.",
      en: "Software Development, Web Development, and Mobile Development.",
    },
    bars: [
      { name: "Next.js / React.js", level: { pt: "Avançado", en: "Advanced" }, percent: 95 },
      { name: "React Native / Flutter", level: { pt: "Intermediário-Avançado", en: "Upper-Intermediate" }, percent: 80 },
      { name: "Node.js / Python", level: { pt: "Intermediário-Avançado", en: "Upper-Intermediate" }, percent: 80 },
      { name: "C / C++", level: { pt: "Avançado", en: "Advanced" }, percent: 88 },
      { name: "Angular", level: { pt: "Certificado", en: "Certified" }, percent: 72 },
    ],
    tags: ["Next.js", "React.js", "React Native", "Flutter", "Node.js", "Python", "C", "C++", "Angular"],
  },
  {
    id: "architecture",
    tabLabel: { pt: "Arquitetura & DevOps", en: "Architecture & DevOps" },
    title: { pt: "Arquitetura de Software & Automação", en: "Software Architecture & Automation" },
    subtitle: {
      pt: "Arquitetura de Software, Gestão de Arquitetura, Metodologias Ágeis e automação.",
      en: "Software Architecture, Architecture Management, Agile Methodologies, and automation.",
    },
    bars: [
      { name: "Arquitetura de Software", level: { pt: "Avançado", en: "Advanced" }, percent: 88 },
      { name: "Gestão de Arquitetura", level: { pt: "Intermediário-Avançado", en: "Upper-Intermediate" }, percent: 82 },
      { name: "Git / GitHub", level: { pt: "Avançado", en: "Advanced" }, percent: 92 },
      { name: "Docker & n8n", level: { pt: "Intermediário-Avançado", en: "Upper-Intermediate" }, percent: 80 },
    ],
    tags: ["Arquitetura de Software", "Metodologias Ágeis", "Docker", "Git / GitHub", "Jira", "Miro"],
  },
  {
    id: "qa-security",
    tabLabel: { pt: "QA & Segurança SOC", en: "QA & SOC Security" },
    title: { pt: "Qualidade de Software (QA) & Análise SOC", en: "Quality Assurance (QA) & SOC Analysis" },
    subtitle: {
      pt: "Testes automatizados end-to-end, performance e Segurança na era da IA.",
      en: "Automated end-to-end testing, load testing, and AI-era SOC Security.",
    },
    bars: [
      { name: "Playwright / Cypress", level: { pt: "Intermediário-Avançado", en: "Upper-Intermediate" }, percent: 80 },
      { name: "JMeter (Performance QA)", level: { pt: "Intermediário", en: "Intermediate" }, percent: 75 },
      { name: "Análise SOC na Era da IA", level: { pt: "Certificado", en: "Certified" }, percent: 82 },
    ],
    tags: ["QA", "Cypress", "Playwright", "JMeter", "Análise SOC", "Solyd", "Linux"],
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: { pt: string; en: string } }[] = [
  { id: "all", label: { pt: "Todos", en: "All" } },
  { id: "web", label: { pt: "Web", en: "Web" } },
  { id: "mobile", label: { pt: "Mobile", en: "Mobile" } },
  { id: "ai", label: { pt: "IA & Agentes", en: "AI & Agents" } },
  { id: "design", label: { pt: "UI/UX", en: "UI/UX" } },
  { id: "security", label: { pt: "Segurança & Games", en: "Security & Games" } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "skillarcode",
    title: "SkillarCode",
    category: ["web", "mobile", "ai"],
    featured: true,
    badge: { label: { pt: "Destaque", en: "Featured" }, tone: "cobalt" },
    image: "/Screenshot From 2026-04-02 00-06-08.png",
    description: {
      pt: "Plataforma de competição para prompt engineering. Responsável por todo o design, front-end e integração de modelos de IA e LLMs.",
      en: "Prompt engineering competition platform. Led full UI/UX design, front-end architecture, and AI/LLM integrations.",
    },
    techs: ["React Native", "TypeScript", "AI Learning"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://42skillar.geniomatias.me/" }],
  },
  {
    id: "ngola-tutor",
    title: "Ngola Tutor",
    category: ["ai", "web"],
    featured: true,
    badge: { label: { pt: "Hackathon", en: "Hackathon" }, tone: "violet" },
    image: "/geminiTutor.png",
    description: {
      pt: "Aplicação web full-stack que atua como tutor de IA paciente, guiando estudantes passo a passo sem entregar respostas diretas.",
      en: "Full-stack web app acting as a patient AI tutor, guiding students step-by-step without giving direct answers.",
    },
    techs: ["React.js", "Express", "Supabase", "Google Cloud"],
    links: [
      { label: { pt: "Ver Projecto", en: "View Project" }, url: "https://gemini-tutor-ai.vercel.app/" },
      {
        label: { pt: "Ver Vídeo", en: "Watch Video" },
        url: "https://drive.google.com/file/d/1uQk4ZR_LJCkcFCrBY308aXzKZGW80Nfb/view?usp=drive_link",
        kind: "video",
      },
    ],
  },
  {
    id: "nutriscan",
    title: "NutriScan App",
    category: ["mobile", "ai"],
    featured: true,
    badge: { label: { pt: "80+ Users · 7+ Países", en: "80+ Users · 7+ Countries" }, tone: "forest" },
    image: "/nutriscan.png",
    description: {
      pt: "Aplicação mobile de rastreamento nutricional com Inteligência Artificial, alcançando utilizadores em mais de 7 países com arquitetura modular.",
      en: "AI-powered mobile nutrition tracking app reaching 80+ users across 7+ countries with reusable component architecture.",
    },
    techs: ["React Native", "Expo", "REST API", "AI"],
    links: [
      {
        label: { pt: "Ver Projecto", en: "View Project" },
        url: "https://com-wnutriscan-19285553.br.uptodown.com/android",
      },
    ],
  },
  {
    id: "agriconnect",
    title: "Agriconnect",
    category: ["web", "mobile", "ai"],
    featured: true,
    badge: { label: { pt: "Agrotech", en: "Agrotech" }, tone: "forest" },
    image: "/agriconnect_mockup.png",
    description: {
      pt: "Aplicações mobile multiplataforma (React Native e Flutter) e interfaces web em React.js e TypeScript consumindo APIs REST para startup agrícola.",
      en: "Cross-platform mobile apps (React Native & Flutter) and React.js/TypeScript web interfaces consuming REST APIs for an agrotech startup.",
    },
    techs: ["React Native", "Flutter", "React.js", "TypeScript", "Python"],
    links: [{ label: { pt: "Explorar Solução", en: "Explore Solution" }, url: "https://www.agriconnect-ao.app/" }],
  },
  {
    id: "chronicles",
    title: "Chronicles of the Unspoken",
    category: ["ai", "web"],
    featured: true,
    badge: { label: { pt: "DeepMind Hackathon", en: "DeepMind Hackathon" }, tone: "violet" },
    image: "/chron.png",
    description: {
      pt: "Jogo RPG tático imersivo de investigação criminal onde o jogador resolve crimes coletando pistas e entrevistando testemunhas com IA.",
      en: "Immersive tactical criminal investigation RPG where players solve crimes by gathering clues and interviewing AI witnesses.",
    },
    techs: ["React.js", "Gemini 2.5 Live", "Google Cloud"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://chronicles-of-the-unspoken.vercel.app/" }],
  },
  {
    id: "heetch-easy",
    title: "Heetch Easy",
    category: ["design"],
    featured: true,
    badge: { label: { pt: "UI/UX", en: "UI/UX" }, tone: "cobalt" },
    image: "/heetch.png",
    description: {
      pt: "Redesign e prototipação completa da aplicação de transporte Heetch, com foco em acessibilidade e otimização do fluxo de experiência.",
      en: "Redesign and UX flow optimization for the Heetch ride-hailing app, focused on accessibility and clarity.",
    },
    techs: ["Figma", "Canva", "UI/UX"],
    links: [
      { label: { pt: "Ver no Behance", en: "View on Behance" }, url: "https://www.behance.net/gallery/210297691/Heetch-Easy" },
    ],
  },
  {
    id: "fenix-goals",
    title: "Fenix Goals",
    category: ["web", "ai"],
    image: "/Screenshot from 2026-02-11 02-17-16.png",
    description: {
      pt: "Plataforma web de alta performance para transformar metas abstractas em planos de acção práticos, baseada no método de Brian Tracy.",
      en: "High-performance web app for setting and tracking personal goals with AI-assisted action plans.",
    },
    techs: ["TypeScript", "React", "AI"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://fenix-goals.vercel.app" }],
  },
  {
    id: "strongstream",
    title: "StrongStream",
    category: ["web"],
    image: "/stream.png",
    description: {
      pt: "Aplicação SaaS completa para multi-streaming simultâneo para YouTube, Twitch, Facebook, TikTok, Instagram e LinkedIn.",
      en: "Full SaaS multi-streaming platform broadcasting simultaneously to YouTube, Twitch, Facebook, TikTok, Instagram, and LinkedIn.",
    },
    techs: ["Next.js", "TypeScript", "Supabase"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://multi-streaming-platform.vercel.app" }],
  },
  {
    id: "nexus-app",
    title: "Nexus App",
    category: ["mobile"],
    badge: { label: { pt: "Networking", en: "Networking" }, tone: "neutral" },
    image: "/nexus_app_mockup.png",
    description: {
      pt: "Aplicação mobile que conecta influenciadores digitais com marcas, desenvolvida em equipa com WebSockets e Firebase.",
      en: "Mobile app connecting digital influencers with brands, built collaboratively with WebSockets and Firebase.",
    },
    techs: ["React Native", "Firebase", "Web3", "WebSockets"],
    links: [],
    unavailable: true,
  },
  {
    id: "meow-loop",
    title: "Meow Loop: Endless Rescue",
    category: ["security"],
    badge: { label: { pt: "GameJampes Semi-finalist", en: "GameJampes Semi-finalist" }, tone: "violet" },
    image: "/meow.png",
    description: {
      pt: "Jogo de ação na terceira pessoa com puzzles Sci-Fi, inspirado no Gato de Schrödinger e semi-finalista intercontinental no GameJampes.",
      en: "Third-person Sci-Fi action-puzzle game inspired by Schrödinger's Cat; intercontinental semi-finalist at GameJampes.",
    },
    techs: ["Godot Engine", "GDScript", "Linux"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://gkomba.itch.io/meow-loop-endless-rescue" }],
  },
  {
    id: "waf",
    title: "Web Application Firewall",
    category: ["security"],
    badge: { label: { pt: "Segurança", en: "Security" }, tone: "neutral" },
    iconFallback: "shield",
    description: {
      pt: "WAF customizado em C++ com deteção e bloqueio de ameaças em tempo real para ambientes Linux.",
      en: "Custom C++ Web Application Firewall with real-time threat detection and blocking for Linux.",
    },
    techs: ["C++", "Network Security", "Linux"],
    links: [],
    unavailable: true,
  },
  {
    id: "angola-vibes",
    title: "Angola Vibes",
    category: ["web"],
    description: {
      pt: "Plataforma web de guia turístico e cultural de Angola para explorar pontos turísticos, eventos e gastronomia local.",
      en: "Web platform for Angolan tourism and culture, showcasing landmarks, events, and local cuisine.",
    },
    techs: ["React", "TypeScript", "Web"],
    links: [],
    unavailable: true,
  },
  {
    id: "fedigital",
    title: "FéDigital",
    category: ["design"],
    image: "/fe.png",
    badge: { label: { pt: "UI/UX", en: "UI/UX" }, tone: "cobalt" },
    description: {
      pt: "Prototipação de plataforma segura e transparente para gestão financeira, dízimos e ofertas com automação via WhatsApp.",
      en: "Prototype of a transparent financial management and donation platform with WhatsApp treasury automation.",
    },
    techs: ["Figma", "Adobe UX", "Sketch"],
    links: [{ label: { pt: "Ver no Behance", en: "View on Behance" }, url: "https://www.behance.net/gallery/236411581/FDigital" }],
  },
  {
    id: "pembe",
    title: "Pembé Na Mwindo",
    category: ["design", "web"],
    image: "/pembe.png",
    description: {
      pt: "Site oficial para o grupo de teatro angolano Pembé Na Mwindo com galeria, agenda de espetáculos e presença digital.",
      en: "Official website for the Angolan theatre group Pembé Na Mwindo with photo gallery, show dates, and contact.",
    },
    techs: ["Vite.js", "Tailwind", "React 19"],
    links: [{ label: { pt: "Ver Projecto", en: "View Project" }, url: "https://pembe-mwindo-arte-angola.vercel.app/" }],
  },
  {
    id: "tchissola",
    title: "Tchissola's Dream",
    category: ["security", "ai"],
    image: "/tshicole.png",
    badge: { label: { pt: "Global Game Jam", en: "Global Game Jam" }, tone: "forest" },
    description: {
      pt: "Jogo educativo desenvolvido para a Global Game Jam focado em ensinar crianças sobre sustentabilidade e cuidado ambiental.",
      en: "Educational game built for Global Game Jam teaching children about sustainability and environmental care.",
    },
    techs: ["Game Dev", "Global Game Jam"],
    links: [],
    unavailable: true,
  },
  {
    id: "reverse-tool",
    title: "Reverse Engineering Tool",
    category: ["security"],
    image: "/reverse.png",
    description: {
      pt: "Ferramenta leve em Python para análise estática e descompilação rápida de binários executáveis simples.",
      en: "Lightweight Python tool for static analysis and quick decompilation of simple executable binaries.",
    },
    techs: ["Python", "Static Analysis", "Security"],
    links: [],
    unavailable: true,
  },
  {
    id: "nobody-see",
    title: "Nobody See",
    category: ["security"],
    iconFallback: "lock",
    description: {
      pt: "Script de esteganografia para ocultar mensagens confidenciais dentro de imagens PNG sem alteração visual perceptível.",
      en: "Steganography script to conceal confidential messages inside PNG images without visible distortion.",
    },
    techs: ["Python", "Steganography", "Security"],
    links: [],
    unavailable: true,
  },
  {
    id: "lbu-dev",
    title: "Lbu.dev",
    category: ["web", "ai"],
    description: {
      pt: "Landing page de serviços de automação com inteligência artificial, agentes de suporte e fluxos de trabalho n8n.",
      en: "Landing page showcasing AI automation services, support agents, and n8n workflow engineering.",
    },
    techs: ["n8n", "AI Agents", "Web"],
    links: [],
    unavailable: true,
  },
  {
    id: "frota-plus",
    title: "Sistema Frota+",
    category: ["design"],
    description: {
      pt: "Protótipo completo de controlo de combustível e manutenção de frota corporativa desenvolvido no Figma.",
      en: "Complete corporate fleet fuel and maintenance control system prototype designed in Figma.",
    },
    techs: ["Figma", "UI/UX", "Prototyping"],
    links: [],
    unavailable: true,
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "gemini-live",
    badge: { pt: "Hackathon Google AI", en: "Google AI Hackathon" },
    title: {
      pt: "Gemini Tutor — Gemini Live Agent Challenge",
      en: "Gemini Tutor — Gemini Live Agent Challenge",
    },
    url: "https://devpost.com/software/gemini-tutor-phdc0v",
    tone: "cobalt",
  },
  {
    id: "github-angola",
    badge: { pt: "GitHub Destaque", en: "GitHub Featured" },
    title: {
      pt: "Um dos utilizadores mais ativos do GitHub em Angola",
      en: "One of the most active GitHub contributors in Angola",
    },
    url: "https://committers.top/angola",
    tone: "forest",
  },
  {
    id: "deepmind-2026",
    badge: { pt: "DeepMind Hackathon 2026", en: "DeepMind Hackathon 2026" },
    title: {
      pt: "Chronicles of the Unspoken — Jogo de Investigação Criminal com IA",
      en: "Chronicles of the Unspoken — AI Criminal Investigation Game",
    },
    url: "https://devpost.com/software/chronicles-of-the-unspoken",
    tone: "violet",
  },
  {
    id: "htb-ctf",
    badge: { pt: "Hack The Box CTF", en: "Hack The Box CTF" },
    title: {
      pt: "Top 10 no 42Network CTF entre mais de 100 equipas",
      en: "Top 10 in 42Network CTF among 100+ competing teams",
    },
    url: "https://profile.hackthebox.com/profile/019ed2b1-e672-71e5-b344-abb36448f724",
    tone: "cobalt",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "jv-solutions",
    organization: "JV Solutions AO",
    role: {
      pt: "Engenheiro de Software Júnior",
      en: "Junior Software Engineer",
    },
    period: { pt: "09/2026 – Presente", en: "09/2026 – Present" },
    location: { pt: "Cidade do Kilamba, Luanda, Angola", en: "Cidade do Kilamba, Luanda, Angola" },
    bullets: {
      pt: [
        "Desenvolve software em equipa de engenharia, aplicando boas práticas de arquitetura e desenvolvimento de software.",
      ],
      en: [
        "Develops software within an engineering team, applying software architecture and development best practices.",
      ],
    },
  },
  {
    id: "unv",
    organization: "United Nations Volunteers (UNV)",
    role: {
      pt: "Desenvolvedor de Software Técnico Júnior — Inovação e Desenvolvimento",
      en: "Junior Technical Software Developer — Innovation and Development",
    },
    period: { pt: "07/2026 – Presente", en: "07/2026 – Present" },
    location: { pt: "Voluntariado Online, Alemanha", en: "Online Volunteering, Germany" },
    bullets: {
      pt: [
        "Voluntário Online (UNV), prestando apoio em pesquisa e desenvolvimento digital para projetos de impacto social em Inteligência Artificial, agricultura inteligente para o clima e presença digital de organizações.",
        "Contribuiu para análise de plataformas, recomendações técnicas e documentação de conhecimento para equipas internacionais.",
      ],
      en: [
        "Online Volunteer (UNV), providing research and digital development support for social-impact projects in Artificial Intelligence, climate-smart agriculture, and organizations' digital presence.",
        "Contributed to platform analysis, technical recommendations, and knowledge documentation for international teams.",
      ],
    },
  },
  {
    id: "odomatech",
    organization: "OdomaTech",
    role: {
      pt: "Engenheiro de Software",
      en: "Software Engineer",
    },
    period: { pt: "01/2025 – 11/2026", en: "01/2025 – 11/2026" },
    location: { pt: "Belas, Luanda, Angola", en: "Belas, Luanda, Angola" },
    bullets: {
      pt: [
        "Desenvolveu sistemas web e mobile.",
        "Contribuiu para a arquitetura e a evolução das soluções de software.",
      ],
      en: [
        "Developed web and mobile systems.",
        "Contributed to the architecture and evolution of software solutions.",
      ],
    },
  },
  {
    id: "pfg-consultoria",
    organization: "Pfg Consultoria Educacional",
    role: {
      pt: "Engenheiro de Software",
      en: "Software Engineer",
    },
    period: { pt: "12/2025 – 09/2026", en: "12/2025 – 09/2026" },
    location: { pt: "São Paulo, Brasil", en: "São Paulo, Brazil" },
    bullets: {
      pt: [
        "Desenvolveu soluções tecnológicas para o setor educacional.",
        "Colaborou com equipas multidisciplinares na entrega de funcionalidades.",
      ],
      en: [
        "Developed technological solutions for the education sector.",
        "Collaborated with multidisciplinary teams on feature delivery.",
      ],
    },
  },
  {
    id: "pumangol",
    organization: "Pumangol",
    role: {
      pt: "Web Designer (UI/UX)",
      en: "Web Designer (UI/UX)",
    },
    period: { pt: "07/2025 – 05/2026", en: "07/2025 – 05/2026" },
    location: { pt: "Luanda, Angola", en: "Luanda, Angola" },
    bullets: {
      pt: [
        "Projetou interfaces UI/UX para o programa de transformação digital do setor de Petróleo & Gás, produzindo protótipos de alta fidelidade para múltiplas plataformas.",
        "Colaborou com equipas multidisciplinares (produto, engenharia e negócio) em ambiente ágil (Scrum), entregando protótipos interativos alinhados com os requisitos do cliente e padrões visuais corporativos.",
      ],
      en: [
        "Designed UI/UX interfaces for the Oil & Gas sector's digital transformation program, producing high-fidelity prototypes for multiple platforms.",
        "Collaborated with cross-functional teams (product, engineering, and business) in an agile (Scrum) environment, delivering interactive prototypes aligned with client requirements and corporate visual standards.",
      ],
    },
  },
];
