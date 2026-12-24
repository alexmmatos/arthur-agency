"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

type Step = { number: string; title: string; description: string };

export function HowWeWork() {
  const t = useTranslations("howWeWork");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t("title")} />

        <div className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative border-t border-surface-border pt-6"
            >
              <span className="gradient-text text-sm font-semibold">
                {step.number}
              </span>
              <h3 className="mt-3 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
