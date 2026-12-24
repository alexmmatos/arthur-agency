"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

export function CustomAI() {
  const t = useTranslations("customAI");
  const examples = t.raw("examples") as string[];

  return (
    <section className="border-t border-surface-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t("title")} subtitle={t("description")} />

        <div className="mt-12 flex flex-wrap gap-3">
          <p className="w-full text-xs font-semibold uppercase tracking-widest text-muted">
            {t("examplesLabel")}
          </p>
          {examples.map((example, i) => (
            <motion.span
              key={example}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-full border border-surface-border bg-background px-4 py-1.5 text-sm text-foreground"
            >
              {example}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
