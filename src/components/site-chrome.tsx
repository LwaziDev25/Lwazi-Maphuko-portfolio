import { Link } from "@tanstack/react-router";

import { mailto, site } from "@/content/site";

const navLink =
  "py-2 underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-tomato";

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-4 py-5 font-display text-lg font-semibold">
      <Link to="/" className={navLink}>
        <span className="sm:hidden">{site.firstName}</span>
        <span className="hidden sm:inline">{site.fullName}</span>
      </Link>
      <nav aria-label="Main" className="flex gap-5 sm:gap-8">
        <Link to="/" hash="projects" className={navLink} activeProps={{}}>
          Projects
        </Link>
        <Link to="/about" className={navLink} activeProps={{ className: "decoration-foreground" }}>
          About
        </Link>
        <a href={mailto("Hello")} className={navLink}>
          Email
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="cut-top mt-24 bg-leaf text-paper">
      <div className="wrap pb-10 pt-24 sm:pt-32">
        <h2 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-tight sm:text-6xl">
          Got a team with room for one more?
        </h2>
        <p className="mt-5 max-w-xl text-lg">
          I'd love to hear about your SOC or IAM role. Tell me a little about it and I'll write back.
        </p>
        <a
          href={mailto("A role you might like")}
          className="mt-8 inline-block break-all font-display text-xl font-semibold underline decoration-tomato decoration-4 underline-offset-8 transition-colors hover:decoration-paper sm:text-4xl"
        >
          {site.email}
        </a>
        <div className="mt-20 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
          <p>
            {site.fullName}, {site.location}
          </p>
          <div className="flex gap-6">
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={navLink}>
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className={navLink}>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
