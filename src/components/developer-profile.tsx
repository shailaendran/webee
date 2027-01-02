"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillTagProps {
  name: string;
  confirmed: boolean;
}

interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  liveDemo: string;
  sourceCode: string;
}

interface DeveloperProps {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialization: string;
  skills: { name: string; confirmed: boolean }[];
  projects: { name: string; description: string; technologies: string[]; liveDemo: string; sourceCode: string }[];
  github: string;
  linkedin: string;
  imageAlt: string;
  accentColor: string;
}

interface DeveloperProfileProps {
  developer: DeveloperProps;
}

function SkillTag({ name, confirmed }: SkillTagProps) {
  const classes = cn(
    "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-sm font-body font-medium transition-colors duration-200",
    confirmed ? "bg-honey-yellow/10 text-honey-yellow border border-honey-yellow/20" : "bg-white/5 text-warm-white/70 border border-white/10"
  );

  return <span className={classes}>{name}</span>;
}

function ProjectPreview({ name, description, technologies, liveDemo, sourceCode }: {
  name: string;
  description: string;
  technologies: string[];
  liveDemo: string;
  sourceCode: string;
}) {
  return (
    <div className="p-4 bg-white/5 rounded-lg border border-white/10">
      <h4 className="font-heading font-bold text-deep-charcoal mb-1">{name}</h4>
      <p className="text-xs text-deep-charcoal/60 line-clamp-2 mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5 text-xs text-deep-charcoal/60">
        {technologies.map((tech) => (
          <span key={tech} className="px-1.5 py-0.5 rounded-full bg-white/5 border border-white/10">
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <a
          href={liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-honey-yellow text-sm font-medium hover:underline hover:text-honey-yellow-hover transition-colors"
        >
          Live Demo
        </a>
        <a
          href={sourceCode}
          target="_blank"
          rel="noopener noreferrer"
          className="text-warm-white text-sm font-medium hover:underline hover:text-honey-yellow-hover transition-colors"
        >
          Source Code
        </a>
      </div>
    </div>
  );
}

// Use generic link icons since Github/LinkedIn may not be available in all lucide versions
function SocialLinks({ github, linkedin }: { github: string; linkedin: string }) {
  return (
    <div className="flex gap-3">
      {github !== "#" && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-honey-yellow text-sm font-medium hover:text-honey-yellow-hover transition-colors"
        >
          <ExternalLink size={16} className="text-honey-yellow" />
          GitHub
        </a>
      )}
      {linkedin !== "#" && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-honey-yellow text-sm font-medium hover:text-honey-yellow-hover transition-colors"
        >
          <ExternalLink size={16} className="text-honey-yellow" />
          LinkedIn
        </a>
      )}
    </div>
  );
}

export function DeveloperProfile({ developer }: DeveloperProfileProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      className="group relative overflow-hidden rounded-2xl bg-white p-6 md:p-8 shadow-sm border border-white/5 hover:border-honey-yellow/20 transition-all duration-300"
    >
      {/* Profile visual: intentional placeholder until real portraits are supplied */}
      <motion.div
        whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 20 } }}
        className="relative flex w-full h-48 md:h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl mb-6 border border-honey-yellow/15 bg-gradient-to-br from-[#fffaf0] via-[#f7f4e9] to-[#eee9d9]"
        role="img"
        aria-label={developer.imageAlt}
      >
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-honey-yellow/10 blur-3xl" />
        <div className="relative flex h-24 w-24 md:h-32 md:w-32 items-center justify-center rounded-full border border-honey-yellow/30 bg-white/80 shadow-lg shadow-honey-yellow/10">
          <span className="font-heading text-4xl md:text-5xl font-bold text-honey-yellow">
            {developer.id === "developer-one" ? "01" : "02"}
          </span>
        </div>
        <span className="relative mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-deep-charcoal/45">
          {developer.role}
        </span>
        <span className="relative mt-2 text-xs text-deep-charcoal/35">
          Profile photo coming soon
        </span>
      </motion.div>

      {/* Name and role */}
      <motion.h3
        whileHover={{ y: -2, transition: { type: "spring", stiffness: 300, damping: 25 } }}
        className="font-heading text-xl md:text-2xl font-bold text-deep-charcoal mb-1"
      >
        {developer.name}
      </motion.h3>

      <p className="text-honey-yellow font-body text-sm font-medium uppercase tracking-widest mb-2">
        {developer.role}
      </p>

      {/* Bio */}
      <p className="text-deep-charcoal/60 text-sm leading-relaxed mb-6 line-clamp-3">
        {developer.bio}
      </p>

      {/* Skills */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {developer.skills.map((skill) => (
          <SkillTag key={skill.name} name={skill.name} confirmed={skill.confirmed} />
        ))}
      </div>

      {/* Specialization */}
      <p className="text-deep-charcoal/60 text-sm italic leading-relaxed mb-8 line-clamp-2">
        {developer.specialization}
      </p>

      {/* Projects */}
      {developer.projects.length > 0 && (
        <div className="mb-8">
          <h4 className="font-heading font-bold text-deep-charcoal text-sm uppercase tracking-wider mb-3">
            Featured Projects
          </h4>
          {developer.projects.map((project) => (
            <ProjectPreview key={project.name} {...project} />
          ))}
        </div>
      )}

      {/* Social links */}
      <div className="mt-8 pt-8 border-t border-white/10">
        <SocialLinks github={developer.github} linkedin={developer.linkedin} />
      </div>
    </motion.div>
  );
}

