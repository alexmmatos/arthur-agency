import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const services = await getTranslations("whatWeDo");

  const navItems = ["home", "services", "solutions", "about", "contact"] as const;
  const serviceTitles = services.raw("services") as { title: string }[];

  return (
    <footer id="about" className="border-t border-surface-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/images/logo-mark.svg" alt="Arthur" width={28} height={28} />
              <span className="text-base font-semibold">Arthur</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted">{t("description")}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">{t("navTitle")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {navItems.map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="hover:text-foreground">
                    {nav(item)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">{t("servicesTitle")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {serviceTitles.map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-surface-border pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} Arthur. {t("copyright")}
          </span>
          <div className="flex gap-4">
            <a href={`mailto:${t("email")}`} className="hover:text-foreground">
              {t("email")}
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
