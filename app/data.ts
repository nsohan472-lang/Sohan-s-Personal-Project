// Edit this file to update everything on the site.

export const profile = {
  name: "Sohan Naik",
  role: "Software Developer",
  tagline:
    "I build clean, fast and thoughtful web experiences — from idea to deployed product.",
  location: "India",
  email: "you@example.com", // TODO: replace with your public contact email
  github: "https://github.com/nsohan472-lang",
  linkedin: "https://www.linkedin.com/", // TODO: your LinkedIn URL
  resume: "", // optional: link to a PDF in /public, e.g. "/resume.pdf"
};

export const about = [
  "I'm a developer who enjoys turning problems into simple, well-crafted software. I care about readable code, good user experience and shipping things that work.",
  "Right now I'm sharpening my skills in modern web development and building projects that solve real problems. I'm open to internships, freelance work and full-time roles.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"] },
  { group: "Frameworks", items: ["React", "Next.js", "Node.js", "Express"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code", "SQL"] },
];

export const projects: {
  title: string;
  description: string;
  tags: string[];
  live?: string;
  code?: string;
}[] = [
  {
    title: "Personal Portfolio",
    description:
      "This site. A fast, responsive portfolio built with Next.js and TypeScript, with light and dark themes, deployed on Vercel.",
    tags: ["Next.js", "TypeScript", "CSS"],
    code: "https://github.com/nsohan472-lang/Sohan-s-Personal-Project",
  },
  {
    title: "Project Two",
    description:
      "Describe a project you're proud of: the problem, what you built, and the result. Replace this placeholder in app/data.ts.",
    tags: ["React", "API"],
  },
  {
    title: "Project Three",
    description:
      "Another project slot. Add a live demo link and source code link so visitors can try it out.",
    tags: ["Python", "Data"],
  },
];

export const experience: { title: string; org: string; period: string; detail: string }[] = [
  {
    title: "Your Role",
    org: "Company / College",
    period: "2025 — Present",
    detail: "One or two lines on what you did and the impact. Edit in app/data.ts.",
  },
];
