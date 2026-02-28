"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { StaggerContainer, FadeInUpChild, FadeInUp } from "@/components/motion-wrapper"

const categories = [
  {
    title: "Core Mastery",
    description: "Primary technologies used day-to-day",
    items: [
      { name: "Next.js", level: "Expert" },
      { name: "React", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Go", level: "Advanced" },
      { name: "Node.js", level: "Expert" },
      { name: "PostgreSQL", level: "Expert" },
      { name: "AWS", level: "Advanced" },
      { name: "Python", level: "Advanced" },
    ],
  },
  {
    title: "Architecture & Ops",
    description: "Systems design and infrastructure",
    items: [
      { name: "Microservices", level: "Expert" },
      { name: "Kubernetes", level: "Advanced" },
      { name: "CI/CD", level: "Expert" },
      { name: "Terraform", level: "Advanced" },
      { name: "Docker", level: "Expert" },
      { name: "Kafka", level: "Advanced" },
      { name: "Redis", level: "Advanced" },
      { name: "GraphQL", level: "Advanced" },
    ],
  },
  {
    title: "Leadership & Tools",
    description: "Soft skills and methodologies",
    items: [
      { name: "Agile / Scrum", level: "Expert" },
      { name: "Technical Mentoring", level: "Expert" },
      { name: "System Design", level: "Expert" },
      { name: "Code Review", level: "Expert" },
      { name: "Architecture Docs", level: "Advanced" },
      { name: "Stakeholder Mgmt", level: "Advanced" },
    ],
  },
]

export function TechStackSection() {
  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInUp>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Expertise
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tech Stack
          </h2>
        </FadeInUp>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {categories.map((category, catIndex) => (
            <FadeInUp key={category.title} delay={catIndex * 0.1}>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {category.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {category.items.map((item) => (
                    <Tooltip key={item.name}>
                      <TooltipTrigger asChild>
                        <div className="group flex cursor-default items-center gap-2 rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 text-sm transition-all hover:border-primary/40 hover:bg-primary/5">
                          <div className="size-1.5 rounded-full bg-primary/70" />
                          <span className="text-foreground/90 truncate">
                            {item.name}
                          </span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{item.name} — {item.level}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
