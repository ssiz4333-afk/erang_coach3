"use client"

import { Badge } from "@/components/ui/badge"
import { FadeInUp } from "@/components/motion-wrapper"

const experiences = [
  {
    company: "TechScale Inc.",
    role: "Staff Software Engineer",
    period: "2022 — Present",
    bullets: [
      {
        problem: "Legacy monolith couldn't handle traffic spikes beyond 500K DAU",
        solution: "Architected migration to event-driven microservices on AWS EKS",
        impact: "Scaled to 1M+ DAU with 99.99% uptime",
      },
      {
        problem: "CI/CD pipelines averaging 45-minute build times",
        solution: "Implemented parallelized builds with layer caching and Turborepo",
        impact: "Reduced deployment cycles from 45 min to 8 min",
      },
    ],
    stack: ["Next.js", "Go", "AWS", "Kubernetes", "Kafka", "PostgreSQL"],
  },
  {
    company: "CloudVault Systems",
    role: "Senior Software Engineer",
    period: "2019 — 2022",
    bullets: [
      {
        problem: "AWS spend growing 20% QoQ with no performance gains",
        solution: "Led cost audit, right-sized instances, implemented spot fleet strategy",
        impact: "Cut infrastructure costs by 40% ($1.2M annual savings)",
      },
      {
        problem: "Cross-team dependencies causing 2-week release blockers",
        solution: "Introduced BFF pattern and API contracts with shared OpenAPI specs",
        impact: "Enabled 5 teams to deploy independently with zero coordination",
      },
    ],
    stack: ["React", "Node.js", "TypeScript", "Terraform", "Redis", "Docker"],
  },
  {
    company: "DataBridge Analytics",
    role: "Software Engineer II",
    period: "2017 — 2019",
    bullets: [
      {
        problem: "Dashboard queries timing out on datasets >10M rows",
        solution: "Designed materialized view pipeline with incremental refresh",
        impact: "Reduced avg query time from 12s to 200ms",
      },
    ],
    stack: ["Python", "React", "PostgreSQL", "ElasticSearch", "GraphQL"],
  },
  {
    company: "NexGen Solutions",
    role: "Junior Software Engineer",
    period: "2015 — 2017",
    bullets: [
      {
        problem: "Manual QA process causing 30% of bugs to reach production",
        solution: "Built automated E2E testing framework with Selenium and CI hooks",
        impact: "Reduced production bugs by 60% and saved 20 hours/week of QA time",
      },
    ],
    stack: ["JavaScript", "Java", "MySQL", "Selenium", "Jenkins"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <FadeInUp>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Career
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Work Experience
          </h2>
        </FadeInUp>

        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border md:left-8" />

          <div className="flex flex-col gap-16">
            {experiences.map((exp, i) => (
              <FadeInUp key={exp.company} delay={i * 0.08}>
                <div className="relative pl-8 md:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1 flex size-4 items-center justify-center md:left-8">
                    <div className="size-2.5 -translate-x-[3.25px] rounded-full border-2 border-primary bg-background" />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {exp.period}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-primary">{exp.company}</p>

                    <ul className="mt-4 flex flex-col gap-3">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet.problem}
                          className="rounded-lg border border-border/50 bg-card/50 p-4 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="font-medium text-foreground">Problem:</span>{" "}
                          {bullet.problem}
                          <br />
                          <span className="font-medium text-foreground">Solution:</span>{" "}
                          {bullet.solution}
                          <br />
                          <span className="font-medium text-primary">Impact:</span>{" "}
                          {bullet.impact}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground border-border/50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
