"use client"

import { Button } from "@/components/ui/button"
import { FadeInUp } from "@/components/motion-wrapper"
import { Send, Github, Linkedin, BookOpen } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <FadeInUp>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Get in Touch
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contact
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {
              "Interested in working together or just want to connect? Send me a message and I'll get back to you as soon as I can."
            }
          </p>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="h-10 w-full rounded-lg border border-border bg-secondary/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-10 w-full rounded-lg border border-border bg-secondary/30 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Your message..."
                className="w-full resize-none rounded-lg border border-border bg-secondary/30 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <Button
              type="submit"
              className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto sm:self-end"
            >
              <Send className="size-4" />
              Send Message
            </Button>
          </form>
        </FadeInUp>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          {`\u00A9 ${new Date().getFullYear()} Portfolio. Built with Next.js & Tailwind CSS.`}
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Github className="size-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Linkedin className="size-5" />
          </a>
          <a
            href="https://blog.dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Blog"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <BookOpen className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
