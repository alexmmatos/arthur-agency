"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../SectionHeading";

const CONTACT_EMAIL = "contato@arthur.dev";

export function Contact() {
  const t = useTranslations("contact");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const body = [
      `${t("fields.name")}: ${name}`,
      `${t("fields.email")}: ${email}`,
      `${t("fields.company")}: ${company}`,
      `${t("fields.projectType")}: ${projectType}`,
      "",
      description,
    ].join("\n");

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      t("mailSubject"),
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section id="contact" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-2xl px-6">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <form onSubmit={handleSubmit} className="mt-10 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("fields.name")}
              className="rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent-blue focus:outline-none"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("fields.email")}
              className="rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent-blue focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={t("fields.company")}
              className="rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent-blue focus:outline-none"
            />
            <input
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              placeholder={t("fields.projectType")}
              className="rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent-blue focus:outline-none"
            />
          </div>

          <textarea
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t("fields.description")}
            className="rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent-blue focus:outline-none"
          />

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:w-auto sm:justify-self-start"
          >
            {t("submit")}
          </button>
        </form>
      </div>
    </section>
  );
}
