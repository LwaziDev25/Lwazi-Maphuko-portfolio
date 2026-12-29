import { createFileRoute } from "@tanstack/react-router";

import desk from "@/assets/desk-collage.jpg";
import { JobList } from "@/components/job-list";
import { education, jobs, site } from "@/content/site";

const title = `About ${site.fullName}`;
const description = `${site.firstName}'s experience, education and route from teaching and customer service into cybersecurity.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const habits = [
  {
    title: "I explain things simply",
    text: "Years of tutoring and training taught me to find the plain version of a complicated idea.",
  },
  {
    title: "I listen first",
    text: "On a busy customer line, the first thing you hear is rarely the whole problem.",
  },
  {
    title: "I say what I don't know yet",
    text: "My reports keep what I saw apart from what still needs checking.",
  },
];

const sectionGrid = "mt-20 grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-16";
const sectionHeading = "text-balance font-display text-4xl font-extrabold leading-tight";

function About() {
  return (
    <main className="wrap pt-8 sm:pt-14">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h1 className="text-balance font-display text-5xl font-extrabold leading-tight sm:text-6xl">
            Nice to meet you. I'm {site.firstName}.
          </h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg">
            <p>
              I started out as a tutor, then moved into customer service, and now I train new
              agents. All of it came down to the same thing: helping someone who is stuck.
            </p>
            <p>
              Cybersecurity is where I want to do that next. I've spent 2026 studying it at CTU
              Training Solutions, earning certifications and practising in labs. I'm based in{" "}
              {site.location}.
            </p>
          </div>
          <a href={site.cv} download="Lwazi-Maphuko-CV.pdf" className="paper-button mt-8">
            Download my CV
          </a>
        </div>
        <div className="paper-shadow rotate-2">
          <img
            src={desk}
            alt="Paper collage of a desk with a laptop, coffee, headphones and a plant"
            fetchPriority="high"
            className="cut-photo aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>

      <section className={sectionGrid}>
        <h2 className={sectionHeading}>Where I've worked</h2>
        <JobList jobs={jobs} />
      </section>

      <section className={sectionGrid}>
        <h2 className={sectionHeading}>Where I've studied</h2>
        <ul className="divide-y-2 divide-dashed divide-foreground">
          {education.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 py-7 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="font-semibold sm:pt-1.5">{item.dates}</p>
              <div>
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-lg">{item.place}</p>
                {item.detail && <p className="text-lg">{item.detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionGrid}>
        <h2 className={sectionHeading}>What I'm like to work with</h2>
        <dl className="grid gap-8 md:grid-cols-3">
          {habits.map((habit) => (
            <div key={habit.title}>
              <dt className="font-display text-2xl font-semibold">{habit.title}</dt>
              <dd className="mt-2 text-lg">{habit.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
