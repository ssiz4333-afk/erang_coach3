"use client"

import { FadeInUp } from "@/components/motion-wrapper"

const codeSnippet = `// Architecture Pattern: Clean Layered Service
interface ServiceLayer<T> {
  repository: Repository<T>;
  cache: CacheStrategy;
  logger: Logger;
}

class OrderService implements ServiceLayer<Order> {
  // Single Responsibility: Each method does one thing well
  async processOrder(input: OrderInput): Promise<Result<Order>> {
    const validated = this.validate(input);
    if (!validated.ok) return Result.fail(validated.error);

    const order = await this.repository.create(validated.data);
    await this.cache.invalidate(\`orders:\${order.userId}\`);
    this.logger.info("order.created", { orderId: order.id });

    return Result.ok(order);
  }
}

// "Make it work, make it right, make it fast."
// — Kent Beck`

export function PhilosophySection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <FadeInUp>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            Principles
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineering Philosophy
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I believe great software starts with clean architecture, explicit contracts, and ruthless simplicity.
            Every abstraction must earn its place.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.15}>
          <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <div className="size-3 rounded-full bg-destructive/60" />
              <div className="size-3 rounded-full bg-chart-4/60" />
              <div className="size-3 rounded-full bg-primary/60" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">
                order-service.ts
              </span>
            </div>

            <pre className="overflow-x-auto p-6 text-sm leading-relaxed font-mono">
              <code className="text-muted-foreground">
                {codeSnippet.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    <span className="mr-4 inline-block w-6 text-right text-muted-foreground/40 select-none">
                      {i + 1}
                    </span>
                    <span
                      className={
                        line.startsWith("//") || line.startsWith("// ")
                          ? "text-primary/70"
                          : line.includes("interface") ||
                            line.includes("class") ||
                            line.includes("async") ||
                            line.includes("await") ||
                            line.includes("const") ||
                            line.includes("return") ||
                            line.includes("if") ||
                            line.includes("implements")
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {line || "\u00A0"}
                    </span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
