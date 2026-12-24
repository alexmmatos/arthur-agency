"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export function FinalCta() {
  const t = useTranslations("finalCta");

  return (
    <section className="border-t border-surface-border py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6"
      >
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {t("headline")}
        </h2>
        <p className="mt-4 text-muted">{t("text")}</p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          {t("button")}
        </a>
      </motion.div>
    </section>
  );
}
