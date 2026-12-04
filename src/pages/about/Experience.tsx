import { DetailLayout } from "@/components/DetailLayout";
import { experience, education } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <DetailLayout title="Experience">
      <ol className="border-t border-border/70">
        {experience.map((job) => (
          <li key={job.company} className="py-5 border-b border-border/70 font-body text-base leading-relaxed">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-medium text-foreground">{job.company}</span>
              <span className="text-muted-foreground tabular-nums">{job.years}</span>
            </div>
            <p className="text-foreground">{job.role}</p>
            {job.description && <p className="mt-1 text-muted-foreground">{job.description}</p>}
          </li>
        ))}
        <li className="py-5 border-b border-border/70 font-body text-base leading-relaxed">
          <span className="font-medium text-foreground">{education.school}</span>
          <p className="text-foreground">{education.degree}</p>
        </li>
      </ol>
    </DetailLayout>
  );
}
