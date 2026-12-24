"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { NetworkGraphic } from "./NetworkGraphic";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36"
    >
      <div className="grid-glow pointer-events-none absolute inset-0" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-5 inline-block rounded-full border border-surface-border bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted">
            {t("badge")}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            <span className="block">{t("headlineLine1")}</span>
            <span className="gradient-text block">{t("headlineLine2")}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">{t("subheadline")}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              {t("ctaPrimary")}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-surface-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative hidden md:block"
        >
          <NetworkGraphic />
        </motion.div>
      </div>
    </section>
  );
}
