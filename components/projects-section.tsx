"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import { FadeInUp, StaggerContainer, FadeInUpChild } from "@/components/motion-wrapper"

type Project = {
  title: string
  description: string
  metric: string
  metricLabel: string
  span: string
  stack: string[]
  rationale: string
  github: string
  live: string
}

const projects: Project[] = [
  {
    title: "Real-time Analytics Platform",
    description:
      "Event-driven analytics engine processing 50K events/sec with sub-second dashboard updates.",
    metric: "30%",
    metricLabel: "Reduced Latency",
    span: "sm:col-span-2 sm:row-span-2",
    stack: ["Go", "Kafka", "ClickHouse", "Next.js", "WebSocket"],
    rationale:
      "Go was chosen for its concurrency model, ideal for high-throughput event ingestion. Kafka guarantees at-least-once delivery, and ClickHouse provides columnar storage optimized for OLAP queries. Next.js drives the dashboard with RSC for fast initial loads.",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Cloud Cost Optimizer",
    description:
      "Automated tool that analyzes AWS resource utilization and suggests right-sizing and scheduling strategies.",
    metric: "$1.2M",
    metricLabel: "Annual Savings",
    span: "",
    stack: ["Python", "AWS SDK", "Terraform", "React"],
    rationale:
      "Python for rapid prototyping of cost analysis algorithms. AWS SDK for direct resource interrogation. Terraform integration enables automated infrastructure changes based on recommendations.",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Developer Portal",
    description:
      "Internal portal unifying API docs, team runbooks, and architecture decision records.",
    metric: "60%",
    metricLabel: "Faster Onboarding",
    span: "",
    stack: ["Next.js", "MDX", "Algolia", "Tailwind CSS"],
    rationale:
      "Next.js with MDX allows engineers to author docs in Markdown with embedded React components. Algolia provides instant full-text search across all documentation. Tailwind ensures consistent styling.",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Distributed Task Scheduler",
    description:
      "Fault-tolerant job scheduler with retry logic, dead-letter queues, and observability dashboards.",
    metric: "99.99%",
    metricLabel: "Uptime",
    span: "sm:col-span-2",
    stack: ["Go", "Redis", "gRPC", "Prometheus", "Grafana"],
    rationale:
      "Go for performance-critical scheduling loops. Redis Streams for lightweight, persistent job queuing. gRPC for low-latency inter-service communication. Prometheus + Grafana for full observability.",
    github: "https://github.com",
    live: "https://example.com",
  },
]

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInUp>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Projects
          </h2>
        </FadeInUp>

        <StaggerContainer className="mt-16 grid auto-rows-[minmax(220px,_auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <FadeInUpChild key={project.title} className={project.span}>
              <button
                onClick={() => setSelected(project)}
                className="group relative flex h-full w-full flex-col items-start overflow-hidden rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-primary/40"
              >
                {/* Glow */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top,_oklch(0.72_0.19_163_/_0.06),_transparent_60%)]" />

                <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                  {project.metric} {project.metricLabel}
                </Badge>

                <h3 className="text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-secondary/50 px-2 py-0.5 text-xs text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            </FadeInUpChild>
          ))}
        </StaggerContainer>
      </div>

      {/* Project Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg bg-card border-border">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">{selected.title}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
              </DialogHeader>

              <div className="mt-4">
                <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                  {selected.metric} {selected.metricLabel}
                </Badge>

                <h4 className="text-sm font-semibold text-foreground">
                  Technical Rationale
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {selected.rationale}
                </p>

                {/* Architecture placeholder */}
                <div className="mt-6 flex h-40 items-center justify-center rounded-lg border border-dashed border-border bg-secondary/20">
                  <p className="text-xs text-muted-foreground">
                    Architecture Diagram
                  </p>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="size-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
