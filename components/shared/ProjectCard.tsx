"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data/portfolio";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.4), ease: [0.16, 1, 0.3, 1] }}
      className="group h-full"
    >
      <Link href={`/portfolio/${project.slug}`} className="block h-full">
        <article className="premium-card premium-spotlight relative flex h-full flex-col overflow-hidden rounded-2xl transition-shadow duration-500 group-hover:shadow-[0_0_48px_rgba(167,139,250,0.12)]">
          {/* Image with cinematic overlay */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-transparent to-purple-500/0 opacity-0 transition-opacity duration-500 group-hover:from-violet-500/10 group-hover:to-purple-500/10 group-hover:opacity-100" />

            {/* Badges */}
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {project.featured && (
                <span className="rounded-full border border-violet-400/30 bg-violet-400/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-violet-300 backdrop-blur-md">
                  Featured
                </span>
              )}
            </div>

            {/* Hover preview icon */}
            <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-90">
              <ExternalLink className="h-4 w-4" />
            </div>

            {/* Title overlay on image */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="premium-label text-[10px]">{project.category}</span>
              <h3 className="premium-display mt-1 text-lg text-white transition-colors group-hover:text-violet-100">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs text-slate-500">{project.industry}</p>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium text-slate-500 transition group-hover:border-violet-500/20 group-hover:text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 transition-all group-hover:gap-2.5">
                View case study
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

export function CaseStudyCard(props: ProjectCardProps) {
  return <ProjectCard {...props} />;
}
