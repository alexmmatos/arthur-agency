"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

const sections = [
  { href: "#home", key: "home" },
  { href: "#services", key: "services" },
  { href: "#solutions", key: "solutions" },
  { href: "#about", key: "about" },
  { href: "#contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-surface-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo-mark.svg" alt="Arthur" width={28} height={28} />
          <span className="text-base font-semibold tracking-tight">Arthur</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {sections.map((s) => (
            <a
              key={s.key}
              href={s.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {t(s.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            {t("cta")}
          </a>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="text-2xl leading-none">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-surface-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {sections.map((s) => (
              <a
                key={s.key}
                href={s.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-foreground"
              >
                {t(s.key)}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
