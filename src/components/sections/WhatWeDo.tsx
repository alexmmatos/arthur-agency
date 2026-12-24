"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

type Service = { title: string; description: string; bullets: string[] };

export function WhatWeDo() {
  const t = useTranslations("whatWeDo");
  const services = t.raw("services") as Service[];

  return (
    <section id="services" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-surface-border bg-surface p-6 transition-colors hover:border-accent-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{service.description}</p>
              <ul className="mt-4 space-y-1.5">
                {service.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm text-muted/90"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent-blue" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
