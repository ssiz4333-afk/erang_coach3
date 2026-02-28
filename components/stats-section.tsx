"use client"

import { motion } from "framer-motion"
import { StaggerContainer, FadeInUpChild } from "@/components/motion-wrapper"
import { Clock, Users, TrendingDown, Trophy } from "lucide-react"

const stats = [
  {
    icon: Clock,
    value: "10+",
    unit: "Years",
    label: "Engineering Excellence",
  },
  {
    icon: Trophy,
    value: "1M+",
    unit: "DAU",
    label: "Scalable Architecture",
  },
  {
    icon: TrendingDown,
    value: "40%",
    unit: "↓",
    label: "Infrastructure Cost Optimization",
  },
  {
    icon: Users,
    value: "5+",
    unit: "Teams",
    label: "Engineering Leadership",
  },
]

export function StatsSection() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <FadeInUpChild key={stat.label}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                {/* Glow effect on hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_0%,_oklch(0.72_0.19_163_/_0.08),_transparent_60%)]" />

                <div className="relative">
                  <stat.icon className="mb-4 size-5 text-primary" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold tracking-tight text-foreground">
                      {stat.value}
                    </span>
                    <span className="text-lg font-semibold text-primary">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            </FadeInUpChild>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
