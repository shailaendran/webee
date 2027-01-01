/**
 * Developer data for the "Meet the Minds Behind WEBEE" section.
 * 
 * These placeholders use clear, identifiable editable markers.
 * Replace with actual developer details when available.
 * 
 * DO NOT modify these placeholder values to include real names,
 * experience, qualifications, projects, or social links until
 * actual details are supplied by the WEBEE team.
 */

// Developer One - Full-Stack / Frontend Specialist
const developerOne = {
  id: "developer-one",
  name: "Developer One",
  role: "Full-Stack Developer / Frontend Specialist",
  bio: "Creates responsive website experiences with modern UI implementations. Focuses on pixel-perfect front-end architecture and interactive user interfaces that engage audiences.",
  specialization: "Responsive website development, Modern UI implementation, Interactive websites, WordPress development, Frontend architecture",
  skills: [
    { name: "HTML5", confirmed: true },
    { name: "CSS3", confirmed: true },
    { name: "JavaScript", confirmed: true },
    { name: "TypeScript", confirmed: true },
    { name: "React.js", confirmed: true },
    { name: "Next.js", confirmed: true },
    { name: "Tailwind CSS", confirmed: true },
    { name: "Framer Motion", confirmed: true },
    { name: "WordPress", confirmed: true },
  ],
  projects: [
    {
      id: "project-one",
      name: "Project Name",
      description: "Project description goes here",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      liveDemo: "#",
      sourceCode: "#",
    },
  ],
  github: "#",
  linkedin: "#",
  
  // Visual/identity
  imageAlt: "Developer One portrait - Full-Stack Developer",
  accentColor: "honey-yellow",
};

// Developer Two - Backend & AI Specialist
const developerTwo = {
  id: "developer-two",
  name: "Developer Two",
  role: "Software Developer / Backend & AI Specialist",
  bio: "Builds robust backend systems, databases, and AI-assisted applications. Focuses on clean API architecture, database integration, and scalable solutions that power modern digital experiences.",
  specialization: "Backend development, Database integration, API development, Authentication, AI-assisted applications",
  skills: [
    { name: "Python", confirmed: true },
    { name: "Node.js", confirmed: true },
    { name: "Express.js", confirmed: true },
    { name: "REST APIs", confirmed: true },
    { name: "Database management", confirmed: true },
    { name: "PostgreSQL", confirmed: true },
    { name: "MongoDB", confirmed: true },
    { name: "Supabase", confirmed: true },
    { name: "Firebase", confirmed: true },
    { name: "AI integrations", confirmed: true },
  ],
  projects: [
    {
      id: "project-two",
      name: "Project Name",
      description: "Project description goes here",
      technologies: ["Node.js", "Python", "PostgreSQL"],
      liveDemo: "#",
      sourceCode: "#",
    },
  ],
  github: "#",
  linkedin: "#",
  
  // Visual/identity
  imageAlt: "Developer Two portrait - Backend & AI Specialist",
  accentColor: "deep-charcoal",
};

// Default export for easy importing
export const developers = [developerOne, developerTwo];
export type { developerOne, developerTwo };