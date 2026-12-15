// All the text on the site lives here. Search for TODO to find what to fill in.

export const site = {
  name: "Zawad",
  role: "Full-Stack Software Developer",
  location: "Dhaka, Bangladesh",
  intro:
    "Computer Science graduate from BRAC University. I build web applications end to end, from the database to the interface.",
  url: "https://zawad-portfolio-alpha.vercel.app", // live address (used for share previews)
};

// Words that roll after "A Full-Stack Developer who builds" in the hero line (see components/RollingRole.tsx).
export const roles = ["web apps", "REST APIs", "browser extensions", "database schemas", "UI components"];

export const awards = [
  {
    title: "Galactic Problem Solver",
    event: "NASA International Space Apps Challenge 2025",
    date: "October 4–5, 2025",
    description:
      "Awarded for outstanding participation and contributions in addressing global challenges affecting Earth and space during the NASA Space Apps Challenge.",
    image: "/certificates/nasa-space-apps-2025.jpg",
    pdf: "/certificates/nasa-space-apps-2025.pdf",
  },
];

export const links = {
  email: "zawad.ridwan2002@gmail.com", // contact form messages go here
  github: "https://github.com/Zawad-ridwan",
  linkedin: "https://www.linkedin.com/in/zawad-ridwan-10b68928b/",
  resume: "/resume.pdf", // put your CV at public/resume.pdf; the Resume button hides itself until the file exists
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "Hello there! I'm Zawad. I studied Computer Science and Engineering in BRAC University, and somewhere between algorithms classes and late-night lab submissions I found out that what I enjoy most is building things people can actually open and use.",
    "Away from the keyboard you'll find me on a long drive, on a football pitch or badminton court, or at home with my cat.",
  ],
  likes: ["Long drives", "Football", "Badminton", "Cat person"],
};

// Same groups and skills as the CV. "short" is the small mark shown on each badge.
export const skills = [
  {
    group: "Languages",
    items: [
      { name: "JavaScript", short: "JS" },
      { name: "TypeScript", short: "TS" },
      { name: "Java", short: "Jv" },
      { name: "Python", short: "Py" },
      { name: "PHP", short: "PHP" },
      { name: "HTML5", short: "H5" },
      { name: "CSS3", short: "C3" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", short: "Re" },
      { name: "Tailwind CSS", short: "Tw" },
      { name: "Motion", short: "Mn" },
      { name: "Responsive Design", short: "RD" },
      { name: "Design Systems", short: "DS" },
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      { name: "Node.js", short: "No" },
      { name: "Express.js", short: "Ex" },
      { name: "Laravel", short: "Lv" },
      { name: "Java Spring Boot", short: "SB" },
      { name: "REST API Design", short: "API" },
      { name: "JWT Authentication", short: "JWT" },
      { name: "Role-Based Access Control", short: "RB" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "MongoDB", short: "Mo" },
      { name: "Mongoose", short: "Mg" },
      { name: "Schema Design", short: "SD" },
    ],
  },
  {
    group: "Browser & AI",
    items: [
      { name: "Browser Extensions (WebExtensions API)", short: "Ext" },
      { name: "DOM Scripting", short: "DOM" },
      { name: "AI API Integration", short: "AI" },
    ],
  },
  {
    group: "Tools & Testing",
    items: [
      { name: "Git", short: "Git" },
      { name: "GitHub", short: "GH" },
      { name: "GitHub Actions (CI)", short: "CI" },
      { name: "Vercel", short: "Vc" },
    ],
  },
];

export const journey = [
  {
    tab: "Currently",
    title: "Intern",
    org: "Pridesys IT LTD",
    url: "https://pridesys.com/", // makes the company name a link
    period: "Oct 2026 – Present",
    points: [
      "Pridesys IT LTD is a leading software and ERP solution provider in Bangladesh.",
      "I am a software intern at the company, learning new frameworks and deployment.",
    ],
  },
  {
    tab: "University",
    title: "B.Sc. in Computer Science & Engineering",
    org: "BRAC University",
    period: "Oct 2021 – Sept 2026", // same as the CV
    points: [
      "Built a foundation in data structures, algorithms, databases and software engineering.",
      "Wrote coursework and lab projects in Python and JavaScript.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo?: string; // GitHub URL. Leave "" to hide the icon.
  live?: string; // live site URL. Leave "" to hide the icon.
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    title: "Jachai",
    description:
      "A multi-modal web filtering browser extension. It reads what a page is showing, runs it past AI models, and rewrites the page on the fly with DOM scripting.",
    tags: ["Browser extension", "AI integrations", "DOM scripting", "JavaScript"],
    repo: "https://github.com/Zawad-ridwan/Jachai-",
    live: "",
  },
  {
    title: "Grocery Track BD",
    description:
      "A web platform for Bangladesh's grocery supply chain that connects shopkeepers, product companies and delivery workers in one system.",
    tags: ["Web application", "Multi-role platform", "Supply chain"],
    repo: "https://github.com/Funcoder-MADARA/GroceryTrackBD",
    live: "",
  },
  {
    title: "Event Management System",
    description:
      "A full-stack event management web application built with Laravel (PHP) on the MVC pattern, with a relational database modelled through migrations, a Tailwind CSS interface and an automated PHPUnit test suite.",
    tags: ["PHP", "Laravel", "Eloquent ORM", "Tailwind CSS", "PHPUnit"],
    repo: "https://github.com/Zawad-ridwan/Event_Management_System",
    live: "",
  },
  {
    title: "Travel Tracker",
    description:
      "A MERN trip planning and passport-stamp web app. Plan itineraries and budgets, explore destinations on a map, and collect stamps and badges as you check in.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express.js", "Node.js", "MongoDB", "GitHub Actions"],
    repo: "https://github.com/Zawad-ridwan/Travel-Tracker",
    live: "",
    // inProgress: true,
  },
];
