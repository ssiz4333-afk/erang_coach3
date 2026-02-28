"use client"

import { Github, Linkedin, BookOpen } from "lucide-react"
import { FadeInUp } from "@/components/motion-wrapper"

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <FadeInUp>
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
            Senior Software Engineer
          </p>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Senior Architect & Engineer building scalable solutions for business growth.
          </h1>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            10 years of expertise in full-stack development, system design, and leading high-performance teams.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.3}>
          <div className="mt-10 flex items-center justify-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="group flex size-11 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary hover:bg-primary/10"
            >
              <Github className="size-5 transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="group flex size-11 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary hover:bg-primary/10"
            >
              <Linkedin className="size-5 transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://blog.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Blog"
              className="group flex size-11 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary hover:bg-primary/10"
            >
              <BookOpen className="size-5 transition-transform group-hover:scale-110" />
            </a>
          </div>
        </FadeInUp>

        {/* Scroll indicator */}
        <FadeInUp delay={0.5}>
          <div className="mt-16 flex justify-center">
            <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-muted-foreground/30 p-1">
              <div className="h-1.5 w-1 animate-bounce rounded-full bg-primary" />
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
