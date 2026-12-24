"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

type Category = { name: string; items: string[] };

export function Stack() {
  const t = useTranslations("stack");
  const categories = t.raw("categories") as Category[];

  return (
    <section className="border-t border-surface-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t("title")} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-surface-border bg-background p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                {category.name}
              </p>
              <p className="mt-3 text-sm text-foreground">
                {category.items.join(" · ")}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
