import { Link } from "@tanstack/react-router";

import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className={cn("group block", className)}
    >
      <div className="paper-shadow transition-transform duration-300 ease-out group-hover:-rotate-1">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="cut-photo aspect-[4/3] w-full object-cover"
        />
      </div>
      <h3 className="mt-6 font-display text-3xl font-extrabold underline decoration-transparent decoration-4 underline-offset-4 transition-colors group-hover:decoration-tomato sm:text-4xl">
        {project.title}
      </h3>
      <p className="mt-2 max-w-lg text-lg">{project.summary}</p>
      <p className="mt-3 font-display text-lg text-muted-foreground">{project.note}</p>
    </Link>
  );
}
