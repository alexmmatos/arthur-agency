"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

export function McpSection() {
  const t = useTranslations("mcp");
  const flow = t.raw("flow") as string[];
  const integrations = t.raw("integrations") as string[];

  return (
    <section
      id="solutions"
      className="border-t border-surface-border bg-surface py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="MCP Engineering" title={t("title")} subtitle={t("description")} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-surface-border bg-background p-8"
        >
          {flow.map((step, i) => (
            <Fragment key={step}>
              <span className="rounded-full border border-surface-border px-4 py-2 text-sm font-medium text-foreground">
                {step}
              </span>
              {i < flow.length - 1 && (
                <span className="gradient-text text-lg">→</span>
              )}
            </Fragment>
          ))}
        </motion.div>

        <div className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            {t("integrationsLabel")}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {integrations.map((item) => (
              <span
                key={item}
                className="rounded-full border border-surface-border px-4 py-1.5 text-sm text-muted"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-xl text-sm text-muted">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
