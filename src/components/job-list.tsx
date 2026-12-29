import type { Job } from "@/content/site";

export function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="divide-y-2 divide-dashed divide-foreground">
      {jobs.map((job) => (
        <li
          key={`${job.title} ${job.place}`}
          className="grid gap-2 py-7 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
        >
          <p className="font-semibold sm:pt-1.5">{job.dates}</p>
          <div>
            <h3 className="font-display text-2xl font-semibold">
              {job.title}, {job.place}
            </h3>
            <ul className="mt-2 max-w-xl space-y-1.5 text-lg">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
