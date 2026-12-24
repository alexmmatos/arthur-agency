"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

export function VibeCoding() {
  const t = useTranslations("vibeCoding");
  const problems = t.raw("problems") as string[];
  const tools = t.raw("tools") as string[];

  return (
    <section className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Vibe Coding Engineering"
          title={t("title")}
          subtitle={t("description")}
        />

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {t("problemsLabel")}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {problems.map((p) => (
                <li
                  key={p}
                  className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm text-muted"
                >
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {t("toolsLabel")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-surface-border px-4 py-1.5 text-sm text-foreground"
                >
                  {tool}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              {t("cta")}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
