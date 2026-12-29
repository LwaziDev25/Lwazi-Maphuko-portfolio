import { createFileRoute, Link } from "@tanstack/react-router";

import { JobList } from "@/components/job-list";
import { NameTiles } from "@/components/name-tiles";
import { ProjectCard } from "@/components/project-card";
import { certifications, jobs, projects, site, skills } from "@/content/site";

const title = `${site.fullName}, ${site.role}`;
const description = `${site.firstName} is an ${site.role} in Cape Town, certified in Security+ and CCNA. See projects, skills and experience.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const heading =
  "max-w-2xl text-balance font-display text-4xl font-extrabold leading-tight sm:text-5xl";

function Index() {
  return (
    <main>
      <section className="wrap pb-16 pt-4 sm:pt-6">
        <h1 className="sr-only">
          Hi, I'm {site.firstName}, an {site.role}
        </h1>
        <p aria-hidden="true" className="mb-5 font-display text-3xl font-semibold sm:text-4xl">
          Hi, I'm
        </p>
        <NameTiles name={site.firstName} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <p className="text-balance font-display text-3xl font-semibold leading-snug sm:text-4xl">
            I check who has the keys, and I notice when something looks off.
          </p>
          <div>
            <p className="text-lg">
              I'm looking for my first SOC analyst or IAM analyst role. I'm in Cape Town, with
              Security+, CCNA and a lot of practice at staying calm with people.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={site.cv} download="Lwazi-Maphuko-CV.pdf" className="paper-button">
                Download my CV
              </a>
              <Link to="/" hash="projects" className="paper-button-quiet">
                See my projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cut-both bg-paper">
        <div className="wrap py-24 sm:py-28">
          <h2 className={heading}>What I can do for your team</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {skills.map((skill) => (
              <div key={skill.title}>
                <h3 className="font-display text-2xl font-semibold">{skill.title}</h3>
                <p className="mt-3 text-lg">{skill.text}</p>
                <ul className="mt-5 space-y-1 border-t-2 border-dashed border-foreground pt-4 font-semibold">
                  {skill.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
            <div>
              <h3 className="font-display text-2xl font-semibold">Certifications I've earned</h3>
              <ul className="mt-5 grid gap-x-10 gap-y-3 text-lg sm:grid-cols-2">
                {certifications.earned.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">Studying for now</h3>
              <ul className="mt-5 space-y-3 text-lg">
                {certifications.studying.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="wrap scroll-mt-6 pt-20 sm:pt-28">
        <h2 className={heading}>Things I've looked into, and what I found</h2>
        <div className="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={
                index % 4 === 0 || index % 4 === 3
                  ? "md:col-span-7"
                  : "md:col-span-5 md:self-end"
              }
            />
          ))}
        </div>
      </section>

      <section className="wrap pt-24 sm:pt-32">
        <h2 className={heading}>Where I learned to work with people</h2>
        <div className="mt-12">
          <JobList jobs={jobs.slice(0, 3)} />
        </div>
        <Link to="/about" className="paper-button-quiet">
          More about me
        </Link>
      </section>
    </main>
  );
}
