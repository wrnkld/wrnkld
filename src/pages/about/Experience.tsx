import { DetailLayout } from "@/components/DetailLayout";
import { Row } from "@/components/Row";
import { experience, education } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <DetailLayout title="Experience">
      <div className="full-bleed">
        {experience.map((job) => (
          <Row
            key={job.company}
            noHover
            className="md:px-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-1 md:gap-8 border-b-0 font-body text-base leading-relaxed"
          >
            <div className="flex flex-col gap-1">
              <span className="company-name text-foreground">{job.company}</span>
              <span className="text-muted-foreground tabular-nums">{job.years}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-foreground">{job.role}</span>
              {job.description && (
                <span className="text-muted-foreground">
                  {job.description}
                </span>
              )}
            </div>
          </Row>
        ))}
        <Row
          noHover
          className="md:px-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-1 md:gap-8 border-b-0 font-body text-base leading-relaxed"
        >
          <span className="company-name text-foreground">{education.school}</span>
          <span className="text-foreground">{education.degree}</span>
        </Row>

      </div>
    </DetailLayout>
  );
}
