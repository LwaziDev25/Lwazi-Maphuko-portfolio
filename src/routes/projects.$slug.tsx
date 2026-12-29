import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { projects, site } from "@/content/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((project) => project.slug === params.slug);
    const project = projects[index];
    const following = projects[(index + 1) % projects.length];
    if (!project || !following) throw notFound();
    return { project, following: { slug: following.slug, title: following.title } };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.title}, a project by ${site.fullName}`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: () => <Missing heading="I can't find that project" />,
  errorComponent: () => <Missing heading="This project didn't load" />,
});

function Missing({ heading }: { heading: string }) {
  return (
    <main className="wrap py-24">
      <h1 className="font-display text-5xl font-extrabold">{heading}</h1>
      <Link to="/" hash="projects" className="paper-button mt-8">
        See my projects
      </Link>
    </main>
  );
}

function ProjectPage() {
  const { project, following } = Route.useLoaderData();

  return (
    <main className="wrap pt-8 sm:pt-12">
      <p className="font-display text-xl">{project.kind}</p>
      <h1 className="mt-2 max-w-4xl text-balance font-display text-5xl font-extrabold leading-[1.05] sm:text-7xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-2xl text-balance text-xl sm:text-2xl">{project.summary}</p>

      <div className="paper-shadow mt-12">
        <img
          src={project.image}
          alt={project.alt}
          fetchPriority="high"
          className="cut-photo aspect-[4/3] w-full object-cover sm:aspect-[2/1]"
        />
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <div className="max-w-2xl space-y-14 text-lg">
          <section>
            <h2 className="font-display text-3xl font-extrabold">The situation</h2>
            <p className="mt-4">{project.situation}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl font-extrabold">What I did</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-tomato">
              {project.did.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl font-extrabold">Where I was careful</h2>
            <p className="mt-4">{project.careful}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl font-extrabold">Where it stands</h2>
            <p className="mt-4">{project.status}</p>
          </section>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="paper-button"
          >
            See it on GitHub
          </a>
        </div>

        <aside className="paper-shadow h-fit rotate-1">
          <div className="cut-photo bg-paper px-8 py-10">
            <h2 className="font-display text-2xl font-semibold">What I used</h2>
            <ul className="mt-4 space-y-1 font-semibold">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <p className="mt-6 border-t-2 border-dashed border-foreground pt-5 font-display text-lg">
              {project.note}
            </p>
          </div>
        </aside>
      </div>

      <Link
        to="/projects/$slug"
        params={{ slug: following.slug }}
        className="mt-20 inline-block font-display text-3xl font-extrabold underline decoration-tomato decoration-4 underline-offset-8 transition-colors hover:decoration-foreground sm:text-4xl"
      >
        Next up: {following.title}
      </Link>
    </main>
  );
}
