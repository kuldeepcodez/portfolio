"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { articles } from "@/lib/data";

export function Writing() {
  if (articles.length === 0) {
    return null; // Hide section entirely if no articles yet
  }

  return (
    <section
      id="writing"
      className="section"
      style={{ background: "var(--bg-alt)" }}
      aria-label="Writing and notes"
    >
      <div className="container">
        <SectionLabel index="05" label="Writing" />

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-4"
          style={{ color: "var(--fg)" }}
        >
          Notes &amp; thinking
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-base mb-16"
          style={{ color: "var(--fg-secondary)", maxWidth: "50ch" }}
        >
          I write when I find something worth explaining. No content calendar, just signal.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-0"
        >
          {articles.map((article) => (
            <motion.article
              key={article.id}
              variants={fadeUp}
              className="group border-t py-8 grid md:grid-cols-[1fr_auto] gap-4 md:gap-16 items-start"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h3 className="text-lg font-medium tracking-tight mb-2">
                  {article.link ? (
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200"
                      style={{ color: "var(--fg)" }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "var(--accent)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "var(--fg)")
                      }
                    >
                      {article.title}
                    </a>
                  ) : (
                    <span style={{ color: "var(--fg)" }}>{article.title}</span>
                  )}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--fg-secondary)", maxWidth: "60ch" }}
                >
                  {article.description}
                </p>
              </div>

              <div className="flex md:flex-col items-start md:items-end gap-2 md:gap-1 flex-shrink-0">
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {article.date}
                </span>
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {article.readTime} read
                </span>
              </div>
            </motion.article>
          ))}

          <div className="border-t" style={{ borderColor: "var(--border)" }} />
        </motion.div>
      </div>
    </section>
  );
}
