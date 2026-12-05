/* =====================================================================
   SITE CONFIG — every piece of personal content lives here.
   Edit text inside the quotes; the animation engine (app.js) never
   needs to change. Empty strings ("") hide a link or field.
   Content mirrors https://sajjad-haider-portfolio.vercel.app and your CV.
   ===================================================================== */
window.CONFIG = {
  person: {
    firstName: "Sajjad",
    lastName: "Haider",
    role: "AI Engineer · Full-Stack Developer",
    roleLong: "AI Engineer · Full-Stack Developer · AI Agents & Automation",
    headline: "Building Intelligent Digital Products.",
    location: "Multan, Pakistan",
    status: "Available for remote opportunities",
  },

  about: {
    eyebrow: "01 — About",
    title: "Building intelligent experiences through code and AI.",
    body: [
      "I study Artificial Intelligence at Bahauddin Zakariya University and build full-stack software alongside my studies.",
      "My work includes web applications, AI assistants, document tools, and automation — the interface, application logic, data, and model integrations each product needs.",
    ],
    interests: ["AI & full-stack development", "AI automation", "Web applications", "Product development"],
    // Factual and countable from this page and your CV. Edit if they change.
    stats: [
      { value: "14", label: "Projects built & documented" },
      { value: "11", label: "Certifications earned" },
      { value: "4+", label: "Years of digital & creative work" },
    ],
  },

  work: {
    eyebrow: "02 — Work",
    title: "Selected projects.",
    // The three cards that fly out of the laptop during the film.
    featured: [
      {
        name: "InsightDocs",
        tag: "AI document intelligence",
        description:
          "Upload papers, reports and contracts, then ask questions. Answers cite the exact page and passage, with hybrid retrieval, citation validation and a per-answer groundedness report.",
        stack: ["Next.js", "TypeScript", "pgvector", "Hybrid RAG"],
        image: "",
        icon: "assets/projects/insightdocs-icon.svg",
        live: "",
        github: "", // repository is private
        note: "Private repository · demo on request",
      },
      {
        name: "DocEdit",
        tag: "Collaborative document editor",
        description:
          "Rich-text editing, autosave, TXT/Markdown import, document sharing with owner and shared-user access control, and PostgreSQL persistence.",
        stack: ["Next.js 15", "TypeScript", "TipTap", "PostgreSQL"],
        image: "assets/projects/docedit.jpg",
        live: "https://docedit-submission.vercel.app/",
        github: "https://github.com/sajjadhaider1016-dot/docedit-submission",
        extra: { label: "Walkthrough", href: "https://youtu.be/kpMtoZBzmcA" },
      },
      {
        name: "BZU AI Assistant",
        tag: "University AI assistant",
        description:
          "A conversational university assistant for academic information, with support for PDFs, DOCX files, images (OCR), voice input and saved chat history.",
        stack: ["Node.js", "Express", "Groq", "OCR"],
        image: "assets/projects/bzu-ai-assistant.jpg",
        live: "https://bzu-ai-assistant.vercel.app/",
        github: "https://github.com/sajjadhaider1016-dot/BZU-AI-Assistant",
      },
    ],
  },

  /* All projects, shown in the filterable grid after the film. */
  projects: {
    eyebrow: "My work",
    title: "Selected projects.",
    intro: "Web applications, AI tools, client work, and software experiments.",
    categories: ["AI & Machine Learning", "Web Development", "Product & Business", "Real Estate & Property", "Software & Applications", "Experiments"],
    list: [
      { name: "InsightDocs", cat: "AI & Machine Learning", meta: "Document intelligence · 2026", featured: true,
        description: "Evidence-grounded document intelligence: hybrid RAG with validated citations that open the source at the exact page and passage.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Prisma"], icon: "assets/projects/insightdocs-icon.svg", note: "Private repository · demo on request" },
      { name: "BZU AI Assistant", cat: "AI & Machine Learning", meta: "University assistant · 2026", featured: true,
        description: "A conversational university assistant for accessing academic information, with support for PDFs, DOCX files, images, and voice input.",
        stack: ["Node.js", "Express", "JavaScript", "Groq", "OCR", "PDF / DOCX"], image: "assets/projects/bzu-ai-assistant.jpg",
        live: "https://bzu-ai-assistant.vercel.app/", github: "https://github.com/sajjadhaider1016-dot/BZU-AI-Assistant" },
      { name: "DocEdit", cat: "Web Development", meta: "Full-stack product · 2026", featured: true,
        description: "Collaborative document editor with authentication, document sharing, rich-text editing, autosave, TXT/Markdown import, and PostgreSQL.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "TipTap", "PostgreSQL"], image: "assets/projects/docedit.jpg",
        live: "https://docedit-submission.vercel.app/", github: "https://github.com/sajjadhaider1016-dot/docedit-submission" },
      { name: "Studio B DTLA", cat: "Real Estate & Property", meta: "Client website · studiobdtla.com", featured: true,
        description: "The public website for a Los Angeles residential and commercial property-management company: services, available rentals, locations, rent payments and maintenance requests, plus a separate local AI property-monitoring agent.",
        stack: ["Web development", "WordPress", "AI automation"], image: "assets/projects/studiobdtla.jpg", live: "https://studiobdtla.com/", liveLabel: "Visit studiobdtla.com" },
      { name: "Customer Support AI Copilot", cat: "AI & Machine Learning", meta: "AI customer support · 2025–2026", featured: true,
        description: "A Grok-powered support copilot that classifies intent and priority, reads sentiment, drafts a reply, suggests next steps, and flags cases for human escalation.",
        stack: ["Python", "Flask", "Grok API", "Llama"], github: "https://github.com/sajjadhaider1016-dot/Customer-Support-AI-Grok" },
      { name: "ContentPilot AI", cat: "AI & Machine Learning", meta: "AI content & marketing · 2025–2026", featured: true,
        description: "A Flask and Groq-powered assistant that turns a brief into platform-ready content for different audiences, tones, languages, and formats.",
        stack: ["Python", "Flask", "Groq API", "Llama 3.3 70B"], github: "https://github.com/sajjadhaider1016-dot/ContentPilot-AI" },
      { name: "Property Monitoring Agent", cat: "AI & Machine Learning", meta: "Local AI agent · Studio B DTLA", featured: true,
        description: "A local agent built for Studio B DTLA that checks incoming property listings, extracts relevant details, and organizes daily property updates.",
        stack: ["Python", "AI agents", "Automation"] },
      { name: "China Vibes", cat: "Product & Business", meta: "Consumer electronics · Co-founder",
        description: "A consumer-electronics business focused on wireless audio products and its online storefront.",
        stack: ["E-commerce", "Brand operations"], github: "https://github.com/sajjadhaider1016-dot/China-Vibes" },
      { name: "OptiStock AI", cat: "AI & Machine Learning", meta: "Inventory decision support · CDAO 2027",
        description: "Forecasting-driven inventory platform: demand forecasting, distribution-free safety stock, multi-product optimisation and simulation.",
        stack: ["Python", "TypeScript", "SciPy", "Jupyter"], image: "assets/projects/optistock.jpg",
        live: "https://optistock-ai-pearl.vercel.app", github: "https://github.com/sajjadhaider1016-dot/optistock-ai" },
      { name: "Recoveriest", cat: "Web Development", meta: "Account recovery platform · 2026",
        description: "Account recovery and support platform focused on helping users resolve account access and platform recovery issues efficiently.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"], image: "assets/projects/recoveriest.jpg",
        live: "https://recoveriest-app.vercel.app/", github: "https://github.com/sajjadhaider1016-dot/recoveriest" },
      { name: "VEYRA — Language Studio", cat: "Web Development", meta: "Multilingual communication",
        description: "A language studio for helping people communicate across languages — speaking naturally, understanding clearly, and staying connected.",
        stack: ["Web app"], live: "https://veyra-scwb.onrender.com/" },
      { name: "Study Buddy", cat: "Software & Applications", meta: "Education / Study tool",
        description: "A student-focused study companion created to support more organized, productive study time.",
        stack: ["Web app"], github: "https://github.com/sajjadhaider1016-dot/StudyBuddy" },
      { name: "Course Registration System", cat: "Software & Applications", meta: "Desktop application / C++ · 2025",
        description: "A desktop application for managing university course registrations and student academic records, built with object-oriented C++.",
        stack: ["C++", "OOP"] },
      { name: "Car Racing Game", cat: "Experiments", meta: "Academic / C++ · 2025",
        description: "Interactive racing game developed using C++ and object-oriented programming concepts.",
        stack: ["C++", "OOP"] },
      // EDITABLE PLACEHOLDER — no information about Lumora was found. Fill in and set draft:false.
      { name: "Lumora", cat: "Web Development", meta: "", description: "", stack: [], draft: true },
    ],
  },

  aboutMore: {
    eyebrow: "About me",
    title: "Turning complex ideas into practical digital products.",
    paragraphs: [
      "I study Artificial Intelligence at Bahauddin Zakariya University and build full-stack software alongside my studies. I handle the interface, application logic, data, and model integrations needed to make each product work.",
      "I work with language-model integrations, document workflows, and automation, as well as the web interfaces and backend systems around them. Recent projects include a university assistant, a collaborative document editor, and a property-listing monitor.",
      "I begin with the task a product needs to support, then build and refine the workflow around it — clear interfaces, reliable data handling, and AI features tied to a specific use. Co-founding China Vibes has also given me experience with product decisions, daily operations, and customer experience.",
    ],
  },

  experience: {
    eyebrow: "Experience",
    title: "The work behind the projects.",
    intro: "Roles across web development, applied AI, independent software, and business operations.",
    items: [
      { role: "AI Automation & Web Developer", org: "Studio BDTLA", period: "Aug 2026 – Present · Remote", status: "Ongoing",
        summary: "Working remotely on AI automation and web development.",
        points: ["Develop web experiences for the studio", "Build AI automation, including a local property-monitoring agent", "Collaborate remotely with the team"], tags: ["AI automation", "Web development", "Remote"] },
      { role: "Artificial Intelligence Intern", org: "PROSTACKHUB", period: "2026 · Selected", status: "Upcoming",
        summary: "Selected for an industrial internship program focused on applied AI and machine learning.",
        points: ["Applied AI and machine learning", "Data analysis and model development", "Industry-focused learning"], tags: ["Artificial intelligence", "Machine learning", "Data analysis"] },
      { role: "AI & Full-Stack Developer", org: "Self-employed", period: "Current", status: "Ongoing",
        summary: "Build software from AI-assisted workflows to complete web applications.",
        points: ["Build AI and full-stack products from idea to deployment", "Create responsive interfaces and connected backend workflows", "Explore education, productivity, and account-recovery solutions"], tags: ["Next.js", "React", "Node.js", "AI automation"] },
      { role: "Co-Founder", org: "China Vibes", period: "Current", status: "Ongoing",
        summary: "Connect day-to-day operations with customer experience and digital growth.",
        points: ["Support brand and digital operations", "Focus on customer experience and product promotion", "Bring a product-minded perspective to business decisions"], tags: ["Operations", "Customer experience", "Brand growth"] },
      { role: "Digital Marketing & Virtual Assistant", org: "Freelance", period: "4+ years", status: "",
        summary: "Meta campaigns, tracking, reporting and marketing administration.",
        points: ["Managed Facebook / Meta campaigns with Business Suite & Ads Manager", "Audience targeting, retargeting, Meta Pixel and conversion tracking", "Reporting and campaign optimisation"], tags: ["Meta Ads", "Analytics", "Reporting"] },
      { role: "Graphic Designer & Video Editor", org: "Freelance", period: "4+ years", status: "",
        summary: "Visual content, branding and video for social media and marketing.",
        points: ["Posts, banners, thumbnails and brand identity work", "Video editing with motion graphics and transitions", "Photoshop, After Effects and Premiere Pro"], tags: ["Photoshop", "After Effects", "Premiere Pro"] },
    ],
  },

  education: {
    eyebrow: "Education",
    title: "A focused AI degree. A strong foundation.",
    items: [
      { n: "01", status: "Current student", program: "Bachelor of Science in Artificial Intelligence", school: "Bahauddin Zakariya University (BZU), Multan", detail: "2025 – 2029 · CGPA 3.5. Focused on AI systems, full-stack product work, and applied software engineering." },
      { n: "02", status: "Completed", program: "Intermediate", school: "Punjab Group of Colleges · Multan Board", detail: "2025 · 1st division · 89.13% (1063 / 1200)." },
      { n: "03", status: "Completed", program: "Matriculation", school: "Centre of Excellence · D.G. Khan Board", detail: "2023 · 1st division · 92.83% (1021 / 1100)." },
    ],
  },

  skills: {
    eyebrow: "03 — Skills",
    title: "Tools I build with.",
    // Compact groups for the in-film panel
    groups: [
      { name: "AI Engineering", items: ["LLM applications", "Prompt engineering", "OCR & documents", "Machine learning"] },
      { name: "AI Agents & Automation", items: ["AI agents", "Automation systems", "Groq", "Gemini AI"] },
      { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
      { name: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Auth systems"] },
      { name: "Databases", items: ["PostgreSQL", "SQLite", "MongoDB"] },
      { name: "Programming", items: ["Python", "TypeScript", "JavaScript", "C++"] },
      { name: "Developer Tools", items: ["Git", "GitHub", "Docker", "Vercel"] },
    ],
  },

  skillsFull: {
    eyebrow: "Technical skills",
    title: "Full-stack & AI development.",
    intro: "Tools and technologies I use across interfaces, backend systems, data, AI, and deployment.",
    groups: [
      { name: "Programming languages", desc: "Languages used across application and AI work.", items: ["Python", "JavaScript", "TypeScript", "C++", "Object-oriented programming"] },
      { name: "Frontend development", desc: "Interfaces for web applications and products.", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"] },
      { name: "Backend development", desc: "Application logic, APIs, and authentication.", items: ["Node.js", "Express.js", "REST APIs", "Authentication systems"] },
      { name: "AI engineering", desc: "Applied machine learning and document workflows.", items: ["Machine learning", "OCR", "Document processing", "Python"] },
      { name: "LLM applications", desc: "Language-model features built around defined tasks.", items: ["LLM applications", "Groq", "Gemini AI", "Prompt engineering", "AI chatbots"] },
      { name: "AI agents & automation", desc: "Task-focused agents and repeatable automated workflows.", items: ["AI agents", "Automation systems"] },
      { name: "Databases", desc: "Application persistence and structured data.", items: ["PostgreSQL", "SQLite", "MongoDB"] },
      { name: "Cloud & deployment", desc: "Application packaging and deployment.", items: ["Vercel", "Docker"] },
      { name: "Developer tools", desc: "Source control and collaborative development.", items: ["Git", "GitHub"] },
      { name: "Creative & marketing", desc: "Design, video and digital marketing.", items: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Meta Ads", "SEO"] },
    ],
  },

  services: {
    eyebrow: "Services",
    title: "Development services.",
    intro: "Web applications, AI integrations, workflow automation, APIs, and database design.",
    items: [
      { name: "Full-Stack Web Development", desc: "Web applications built across the interface, server logic, data layer, and deployment.",
        deliverable: "A responsive product with connected application logic and persistence.", related: "DocEdit, VEYRA, Studio B DTLA", stack: ["React", "Next.js", "Node.js", "PostgreSQL"] },
      { name: "AI Chatbot Development", desc: "Conversational interfaces connected to AI models, with document or voice workflows where required.",
        deliverable: "A task-focused assistant with a clear input and response flow.", related: "BZU AI Assistant, Customer Support AI Copilot", stack: ["Python", "Groq", "Gemini AI", "LLM applications"] },
      { name: "AI Agents & Automation", desc: "Local or application-based agents that handle defined, repeatable information tasks.",
        deliverable: "A documented workflow that collects, processes, and organizes information.", related: "Property Monitoring Agent", stack: ["Python", "AI agents", "Prompt engineering"] },
      { name: "API Development", desc: "REST endpoints and authentication flows for application features and integrations.",
        deliverable: "Structured endpoints that connect interface, data, and services.", related: "BZU AI Assistant, DocEdit", stack: ["Node.js", "Express.js", "REST APIs", "Auth"] },
      { name: "Database Design & Integration", desc: "Data models and persistence layers aligned with an application's records and relationships.",
        deliverable: "An application data layer connected to the product workflows.", related: "DocEdit", stack: ["PostgreSQL", "SQLite", "MongoDB"] },
    ],
  },

  certifications: {
    eyebrow: "Certifications",
    title: "Courses & credentials.",
    intro: "Certificates from Google, Central AI, UniAthena, and Udemy.",
    items: [
      { issuer: "Central AI", date: "August 2026", name: "Central AI Certified Developer", id: "CAI-2026-000009", verify: "https://centralai.app/verify/CAI-2026-000009" },
      { issuer: "Google", date: "July 2026", name: "AI for Brainstorming and Planning", id: "4JJH8JUOZ0LY", image: "assets/certs/google-4JJH8JUOZ0LY.jpg", verify: "https://coursera.org/verify/4JJH8JUOZ0LY" },
      { issuer: "Google", date: "July 2026", name: "AI Fundamentals", id: "EJP04KP2716M", image: "assets/certs/google-EJP04KP2716M.jpg", verify: "https://coursera.org/verify/EJP04KP2716M" },
      { issuer: "Google", date: "July 2026", name: "Start Writing Prompts like a Pro", id: "MNZ8O5S1Z8FI", image: "assets/certs/google-MNZ8O5S1Z8FI.jpg", verify: "https://coursera.org/verify/MNZ8O5S1Z8FI" },
      { issuer: "UniAthena", date: "May 2026", name: "Basics of Artificial Intelligence", id: "2293-5811-0890" },
      { issuer: "UniAthena", date: "May 2026", name: "Basics of Digital Marketing", id: "6997-2244-6549" },
      { issuer: "UniAthena", date: "May 2026", name: "Basics of Machine Learning Algorithms", id: "8901-6364-0924" },
      { issuer: "UniAthena", date: "May 2026", name: "Basics of Python", id: "7194-5445-9686" },
      { issuer: "Udemy", date: "May 2026", name: "Building AI Projects: Master Machine Learning & Deep Learning", id: "UC-f46b7e5b-efd3-4e97-b779-d38ed03bca2a", image: "assets/certs/udemy-building-ai-projects.jpg", verify: "https://ude.my/UC-f46b7e5b-efd3-4e97-b779-d38ed03bca2a" },
      { issuer: "Udemy", date: "May 2026", name: "Python for Beginners", id: "UC-4e763f3b-7333-4ee5-ad3d-d9850caa3c19", image: "assets/certs/udemy-python-beginners.jpg", verify: "https://ude.my/UC-4e763f3b-7333-4ee5-ad3d-d9850caa3c19" },
      { issuer: "Udemy", date: "May 2026", name: "Python Powerhouse: Gen AI", id: "" },
    ],
  },

  achievements: {
    eyebrow: "Achievements",
    title: "Recognition, discipline, community.",
    items: [
      { name: "Prime Minister Youth Laptop Scheme Recipient", detail: "Selected for a national technology access program supporting high-performing students." },
      { name: "PEEF Scholarship Recipient", detail: "Awarded for academic merit through the Punjab Educational Endowment Fund." },
      { name: "Strong Academic Performance", detail: "Matric 92.83%, Intermediate 89.13%, BISE Multan 3rd position, and academic distinction." },
      { name: "Artificial Intelligence Student", detail: "Building production software while studying AI at Bahauddin Zakariya University." },
      { name: "Competitive Sports Participation", detail: "Provincial and national-level sports experience that sharpened discipline and teamwork." },
      { name: "Volunteer Community Service", detail: "Hands-on flood relief support and community service in Pakistan." },
    ],
  },

  resume: {
    eyebrow: "04 — Résumé",
    pdf: "media/resume.pdf", // your CV, from your live portfolio
    experience: [
      { role: "AI Automation & Web Developer", org: "Studio BDTLA · Remote", period: "Aug 2026 – Present" },
      { role: "AI & Full-Stack Developer", org: "Self-employed", period: "Current" },
      { role: "Co-Founder", org: "China Vibes", period: "Current" },
      { role: "Digital Marketing & Design", org: "Freelance", period: "4+ years" },
    ],
    education: [
      { role: "BS Artificial Intelligence", org: "Bahauddin Zakariya University", period: "2025 – 2029 · CGPA 3.5" },
    ],
    achievements: ["PEEF Scholarship recipient", "PM Youth Laptop Scheme recipient", "3rd position, BISE Multan"],
  },

  contact: {
    eyebrow: "05 — Contact",
    titleLines: ["Let's build something", "intelligent together."],
    blurb: "Open to remote roles, internships, freelance and product work. Tell me what you're building.",
    email: "sajjadhaider1016@gmail.com",
    github: "https://github.com/sajjadhaider1016-dot",
    linkedin: "https://www.linkedin.com/in/sajjadhaider56/",
    whatsapp: "https://wa.me/923337379195",
    // Contact form delivery: messages are emailed to you through FormSubmit (free, no account).
    // FIRST USE: the first message sends you an "Activate Form" email. Click it once, and
    // every message after that arrives in your inbox. Until then (or if the service is down)
    // the form falls back to opening the visitor's email app, pre-filled.
    // After activating you can swap the address in the URL for the random alias FormSubmit gives you.
    // "" = email-app only. Formspree (https://formspree.io/f/xxxx) also works here.
    formEndpoint: "https://formsubmit.co/ajax/sajjadhaider1016@gmail.com",
    portfolio: "",
    other: [],
  },

  /* ---------------------------------------------------------------------
     FILM + TIMELINE
     All times are seconds of film time. Re-tune these after building the
     real film: build_film.sh exports one frame every 0.5 s into
     build/timeline/ — frame N is at (N-1) * 0.5 s.
     --------------------------------------------------------------------- */
  film: {
    src: "media/film.mp4?v=20261206c",
    srcMobile: "media/film_mobile.mp4?v=20261206c",
    poster: "media/poster.jpg",
    aspect: 16 / 9,
    mobileCrop: [0.08, 0.72],   // phone film covers this horizontal slice of the frame (tools/encode_upscaled.sh makes it)
    mobileBreakpoint: 760,
    placeholder: false, // the real six-clip film (46.5 s) is in site/media

    // Scroll segments. h = scroll length in viewport heights.
    // from === to is a HOLD: the film pauses while that section is read.
    // Timed from the real film (build/timeline): turn done 5.5 s, close-up 10–13.5 s,
    // seated 21 s, desk in 25 s, typing 26–31.5 s, stands 31.5–33 s, walk 34.5–37 s, arms up 39.5–40.5 s, pull-down 40.6–41.4 s, wave 44–46 s (clips 5–6, face matched to clip 1).
    timeline: [
      { t: [0, 7.0], h: 2.0 },
      { t: [7.0, 7.0], h: 1.1, id: "home" },
      { t: [7.0, 12.8], h: 1.7 },
      { t: [12.8, 12.8], h: 1.2, id: "about" },
      { t: [12.8, 28.4], h: 3.0 },
      { t: [28.4, 28.4], h: 1.6, id: "work" },
      { t: [28.4, 37.8], h: 2.3 },
      { t: [37.8, 37.8], h: 1.3, id: "skills" },
      { t: [37.8, 41.5], h: 1.4 },
      { t: [41.5, 41.5], h: 1.3, id: "resume" },
      { t: [41.5, 45.0], h: 1.2 },
      { t: [45.0, 45.0], h: 1.0, id: "contact" },
    ],

    // When each panel is on screen (fades over `fade` seconds at both ends).
    windows: {
      home: [4.6, 8.4],
      about: [9.6, 14.6],
      work: [25.8, 30.6],
      skills: [32.6, 38.9],
      resume: [39.6, 42.8],
      contact: [43.9, 99],
    },
    fade: 0.45,

    // Move-synchronised effects
    cues: {
      cards: [26.0, 28.2],      // project cards leave the laptop while he types
      chips: [33.0, 37.6],      // skill chips appear while he walks left
      resumeDrop: [40.6, 41.4], // pull-down with both hands
      frameDraw: [44.0, 45.0],  // SVG frame drawn as his hand rises; hold on the wave
    },

    // Desktop: horizontal film offset in vw over film time (eased between keys)
    shift: [[0, 22], [8.0, 22], [9.6, 20], [14.6, 20], [19.0, 4], [24.0, -22], [31.0, -22], [34.5, 0], [36.2, 0], [37.6, -16], [46.6, -16]],

    // Desktop: where the film's right edge starts fading out (% of film width), over film time.
    // From the skills hold on it fades just right of him, so the desk and laptop drop away.
    rightFade: [[0, 91], [36.0, 91], [37.6, 56], [46.6, 56]],

    // Mobile / portrait: which horizontal point of the film (0–1) stays centred
    focus: [[0, 0.5], [32.5, 0.5], [35.5, 0.3], [37.5, 0.42], [46.6, 0.42]],

    // Points inside the 16:9 film frame (0–1), used to aim the effects
    anchors: {
      laptop: [0.57, 0.56],                  // where cards fly out from
      character: [0.25, 0.05, 0.555, 0.98],   // contact frame box: x1, y1, x2, y2
      characterMobile: [0.24, 0.04, 0.6, 0.58], // upper body only
    },
  },

  /* ---------------------------------------------------------------------
     CHAT ASSISTANT — extra facts the "Ask about Sajjad" chat can use,
     on top of everything above. One plain sentence per line. Edit freely.
     --------------------------------------------------------------------- */
  chatbot: {
    facts: [
      "Objective: a BS Artificial Intelligence student with practical experience in AI applications, web development, AI agents, digital marketing and creative work, who wants to build useful software and AI solutions while growing as a developer.",
      "He also built ResearchPilot AI: a research and document-intelligence tool that analyses research material and gives structured findings, recommendations and insights (Python, Google Gemini API). Code: https://github.com/sajjadhaider1016-dot/ResearchPilot-AI",
      "Recoveriest uses the Resend API for email, alongside Next.js, TypeScript, Tailwind CSS and Framer Motion. It helps people with disabled, suspended, hacked or restricted social media accounts.",
      "The BZU AI Assistant includes voice recognition, OCR and PDF/DOCX processing, built with Node.js, Express and Groq.",
      "As a digital marketer he set up and optimised Meta (Facebook) campaigns: audience targeting, retargeting, Meta Pixel, conversion tracking and reporting.",
      "As a designer and video editor he makes social posts, banners, thumbnails, logos and brand identity work, and edits videos with motion graphics in Photoshop, Illustrator, After Effects and Premiere Pro.",
      "Other tools he uses: WordPress, MS Word, Excel and PowerPoint.",
      "Sports: he plays cricket, baseball and handball, and has provincial and national-level sports experience.",
      "He earned 3rd position in the BISE Multan board.",
      "He works remotely and is open to remote roles, internships, freelance and product work.",
    ],
  },

  site: {
    title: "Sajjad Haider — AI Engineer & Full-Stack Developer",
  },
};
