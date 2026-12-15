// ---------------------------------------------------------------------------------------------------------------
// EDIT HERE. Every portfolio in this collection reads its text, links and projects from this one file.
// All of it is real information taken from the owner's own portfolio and CV. Nothing is invented: employers,
// dates and credentials are exactly as on the CV. Work projects are shown by name and description only.
// ---------------------------------------------------------------------------------------------------------------

export const PROFILE = {
  name: "Abdul Khaliq",
  firstName: "Abdul",
  lastName: "Khaliq",
  handle: "abdulkhaliq.dev",
  brand: "AK Dev",
  role: "Web Developer",
  roleLong: "Full-stack web developer",
  tagline: "React, ASP.NET Core and AI automation",
  location: "Faisalabad, Pakistan",
  timezone: "Asia/Karachi",
  email: "abdulkhaliqdevv@gmail.com",
  whatsapp: "https://wa.me/923046667911",
  phone: "+92 304 6667911",
  github: "https://github.com/AbdulKhaliqdevv",
  linkedin: "https://www.linkedin.com/in/abdulkhaliq-dev",
  instagram: "https://www.instagram.com/abdulkhaliq.dev",
  facebook: "https://www.facebook.com/abdulkhaliq.dev",
  x: "https://x.com/abdulkhaliq_dev",
  linktree: "https://linktr.ee/abdulkhaliqdev",
  cv: "/Abdul_Khaliq_CV.pdf",
  photo: "/img/abdulkhaliq.webp",
  summary:
    "Web developer at InboxX.ai building business web and mobile applications end to end: React and Next.js front ends, ASP.NET Core REST APIs and SQL Server. Specialised in multi-client, role-based platforms and AI automation with WhatsApp, n8n, MCP servers and RAG assistants.",
  about: [
    "I am a web developer and BS Data Science student from Faisalabad, Pakistan. At InboxX.ai I build business web and mobile applications, from the React interface to the ASP.NET Core API and the database.",
    "I enjoy turning ideas into real products with clean, maintainable code, and I keep growing in backend development, system design and AI integration. I like work that has to be reliable: multi-client platforms, role-based access and assistants that answer from real data.",
  ],
};

export const EXPERIENCE = [
  {
    id: "inboxx",
    role: "Web Developer",
    org: "InboxX.ai",
    place: "Dubai, UAE (remote, part-time)",
    when: "Jan 2025 - Present",
    points: [
      "Build and maintain business web applications and their mobile apps, from the React interface to the ASP.NET Core API and the database.",
      "Design role-based access and separate company workspaces so each client controls who can see and do what.",
      "Build AI automation: n8n workflows, .NET MCP servers and RAG chat assistants on WhatsApp, Facebook and Instagram.",
      "Create SSRS reports, fix integration issues and improve performance, using SQL Server, Git and GitHub.",
    ],
  },
];

export const EDUCATION = [
  { id: "uaf", title: "BS Data Science", org: "University of Agriculture, Faisalabad", when: "2024 - Present", note: "CGPA 3.32 / 4.00" },
  { id: "saylani-web", title: "Web and Mobile App Development", org: "Saylani Mass IT Training", when: "Dec 2023 - Dec 2024" },
  { id: "saylani-design", title: "Web Designing Crash Course", org: "Saylani Mass IT Training", when: "Apr 2024 - Jun 2024", note: "Certification" },
];

export const STACK = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Vite", "Tailwind CSS", "Bootstrap", "Three.js"] },
  { group: "Backend and APIs", items: ["C#", "ASP.NET Core", "Entity Framework", "SignalR", "REST APIs", "JWT", "Stripe"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { group: "AI and automation", items: ["n8n", "MCP", "RAG", "WhatsApp", "Facebook and Instagram integration"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Vercel"] },
];

// Personal projects with live links. `repo` is null because the repositories are private, so no GitHub button is shown.
export const PROJECTS = [
  {
    id: "pro-calculator",
    title: "Pro Calculator",
    kind: "Scientific calculator app",
    what: "A scientific calculator that runs in the browser. It reads every expression with a small parser I wrote instead of using eval, so it is accurate and safe.",
    does: ["Basic and scientific maths: powers, roots, trigonometry and logarithms", "Shows a live preview of the answer while you type", "Memory keys and a history of earlier calculations", "Works with the keyboard, in dark or light theme"],
    summary: "A scientific calculator that runs in the browser. It reads every expression with a small parser I wrote instead of using eval, so it is accurate and safe.",
    built: ["Basic and scientific maths: powers, roots, trigonometry and logarithms", "Shows a live preview of the answer while you type", "Memory keys and a history of earlier calculations", "Works with the keyboard, in dark or light theme"],
    stack: ["React", "Vite", "Vitest"],
    image: "/img/pro-calculator.webp",
    live: "https://pro-calculator-ak.vercel.app/",
    repo: null,
  },
  {
    id: "ironpulse-gym",
    title: "IronPulse Gym",
    kind: "Fitness studio website",
    what: "A website for a fitness studio. Visitors can see the classes, book one, compare membership plans and contact the gym. The hero has an interactive 3D dumbbell.",
    does: ["Browse the weekly class schedule and book a class", "Compare membership plans with a monthly or yearly price", "Work out BMI and daily calories with built-in calculators"],
    summary: "A website for a fitness studio. Visitors can see the classes, book one, compare membership plans and contact the gym. The hero has an interactive 3D dumbbell.",
    built: ["Browse the weekly class schedule and book a class", "Compare membership plans with a monthly or yearly price", "Work out BMI and daily calories with built-in calculators"],
    stack: ["React", "Vite", "three.js"],
    image: "/img/ironpulse-gym.webp",
    live: "https://ironpulse-gym-ak.vercel.app/",
    repo: null,
  },
  {
    id: "happy-birthday-wish",
    title: "Happy Birthday Wish",
    kind: "Personalised wish maker",
    what: "A birthday wish maker. You fill in a few details, pick a theme and share a personal link. The person who opens it gets a small celebration.",
    does: ["Enter a name, your name, an age and a message, with a live preview", "Choose from six colour themes", "The wish opens with a gift box, then confetti and balloons", "A cake shows one candle for each year and a music-box tune plays, with volume and mute"],
    summary: "A birthday wish maker. You fill in a few details, pick a theme and share a personal link. The person who opens it gets a small celebration.",
    built: ["Enter a name, your name, an age and a message, with a live preview", "Choose from six colour themes", "The wish opens with a gift box, then confetti and balloons", "A cake shows one candle for each year and a music-box tune plays, with volume and mute"],
    stack: ["JavaScript", "Canvas", "Web Audio"],
    image: "/img/happy-birthday-wish.webp",
    live: "https://happy-birthday-wish-ak.vercel.app/",
    repo: null,
  },
  {
    id: "land-interiors",
    title: "Land Interiors",
    kind: "Interior design studio website",
    what: "A website for an interior design studio. It shows the studio's services, projects and products and lets visitors send an enquiry.",
    does: ["Explains the design process in three simple steps", "Project gallery that opens each photo in a full-screen lightbox", "Services, products, a journal and customer reviews", "Enquiry form so visitors can ask about a project"],
    summary: "A website for an interior design studio. It shows the studio's services, projects and products and lets visitors send an enquiry.",
    built: ["Explains the design process in three simple steps", "Project gallery that opens each photo in a full-screen lightbox", "Services, products, a journal and customer reviews", "Enquiry form so visitors can ask about a project"],
    stack: ["Bootstrap 5", "JavaScript"],
    image: "/img/land-interiors.webp",
    live: "https://land-interiors-ak.vercel.app/",
    repo: null,
  },
  {
    id: "br-architects",
    title: "BR Architects",
    kind: "Architecture studio website",
    what: "A website for an architecture studio. It presents the studio's services and featured projects and makes it easy to get in touch.",
    does: ["Filter the featured projects by category and open them in a gallery", "Scroll animations and tilt effects on the cards", "Explains the design process and shows what clients say", "Contact form and a floating WhatsApp chat button"],
    summary: "A website for an architecture studio. It presents the studio's services and featured projects and makes it easy to get in touch.",
    built: ["Filter the featured projects by category and open them in a gallery", "Scroll animations and tilt effects on the cards", "Explains the design process and shows what clients say", "Contact form and a floating WhatsApp chat button"],
    stack: ["Bootstrap 5", "JavaScript", "HTML and CSS"],
    image: "/img/br-architects.webp",
    live: "https://br-architects-ak.vercel.app/",
    repo: null,
  },
];

// Projects built at InboxX.ai: name and short description only (no links, screenshots, code or client data).
export const WORK = [
  { id: "wacrm", name: "WhatsApp CRM", kind: "Web and Android", text: "A shared WhatsApp inbox for teams: several numbers linked by QR code, chat assignment, tags and private notes, role-based rights, real-time alerts, a dashboard, separate company workspaces and an Android app." },
  { id: "healthcare", name: "Healthcare system", kind: "Web and mobile", text: "A clinic management system for admin, doctor, receptionist and patient roles: booking from real free slots, voice-dictated visits, prescriptions in each doctor's own design, online lab results and AI assistants in English and Roman Urdu." },
  { id: "hrm", name: "HRM", kind: "Web and mobile", text: "A human resource and attendance system: employee records, attendance with GPS check-in and a selfie, leaves, loans and advances, monthly salary and payslips from attendance, and an activity log of every change." },
  { id: "slotify", name: "Slotify", kind: "Web and mobile", text: "A multi-business appointment platform with role-based access. Each business sets up its own services and booking rules, and an AI assistant (RAG) answers customers on WhatsApp, Facebook and Instagram, books appointments and sends reminders." },
  { id: "tours", name: "Top Bus Tours London", kind: "Website", text: "A tour and ticket booking website for London sightseeing: hop-on hop-off bus tours, night tours and combination tickets with prices, secure online payment through Stripe and an admin dashboard to manage tours, tickets and bookings." },
  { id: "jsy", name: "JSY Systems website", kind: "Website", text: "The corporate website of an AI automation, SEO and web development company. It presents the company's services and solutions, a blog and a form to book a consultation call." },
];

export const SOCIALS = [
  { id: "github", label: "GitHub", href: PROFILE.github },
  { id: "linkedin", label: "LinkedIn", href: PROFILE.linkedin },
  { id: "instagram", label: "Instagram", href: PROFILE.instagram },
  { id: "x", label: "X", href: PROFILE.x },
  { id: "linktree", label: "All links", href: PROFILE.linktree },
];
