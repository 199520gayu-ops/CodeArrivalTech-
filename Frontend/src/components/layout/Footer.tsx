import { Globe, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePrefs, type Lang } from "@/prefs";
import { COMPANY, CONTACT, ui, services } from "@/content";
import { go } from "@/lib/scroll";
import { Logo } from "@/components/layout/Logo";

type Tr = Record<Lang, string>;
const T = (en: string, ta: string, hi: string): Tr => ({ en, ta, hi });

const studioLabel = T("Studio", "ஸ்டுடியோ", "स्टूडियो");
const privacy = T("Privacy", "தனியுரிமை", "गोपनीयता");
const terms = T("Terms", "விதிமுறைகள்", "शर्तें");

/* Replace the "#" links with your real profiles */
const SOCIALS = [
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "Website", href: "#", Icon: Globe },
  { label: "Instagram", href: "#", Icon: Instagram },
];

const headingCls = "text-[15px] font-normal leading-6 text-muted-foreground";
const listCls =
  "mt-3.5 flex flex-col gap-3 text-[15px] font-medium leading-6 text-foreground";
const linkCls = "text-left transition-colors hover:text-brand";

export function Footer() {
  const { lang } = usePrefs();

  return (
    <footer className="border-t border-border/70 bg-background font-display">
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:py-16">
        {/* Top: 4 columns (brand + newsletter, services, studio, contact) */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2.1fr_1fr_1fr_1fr] lg:gap-8">
          {/* Brand + newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[345px] text-[15px] leading-[1.55] text-muted-foreground sm:text-base">
              {ui.footer[lang]}
            </p>
            <p className="mt-6 text-[15px] font-semibold leading-6 text-foreground">
              {ui.tips[lang]}
            </p>
            <form
              className="mt-3.5 flex max-w-[410px] items-center gap-2.5"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                required
                placeholder={ui.form.email[lang]}
                className="h-11 flex-1 rounded-xl border-border/70 bg-card px-4 text-[15px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              />
              <Button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-brand px-6 text-[15px] font-semibold text-brand-foreground shadow-sm transition hover:opacity-95"
              >
                {ui.subscribe[lang]}
              </Button>
            </form>
          </div>

          {/* Services */}
          <div>
            <p className={headingCls}>{ui.nav[1].l[lang]}</p>
            <ul className={listCls}>
              {services.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go("services")}
                    className={linkCls}
                  >
                    {s.t[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div>
            <p className={headingCls}>{studioLabel[lang]}</p>
            <ul className={listCls}>
              {ui.nav.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => go(n.id)}
                    className={linkCls}
                  >
                    {n.l[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className={headingCls}>{ui.nav[4].l[lang]}</p>
            <ul className={listCls}>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-brand"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-brand"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="leading-relaxed font-normal text-muted-foreground">
                {CONTACT.address}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-muted-foreground sm:text-[15px]">
            © 2026 {COMPANY}. {ui.rights[lang]}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-5 text-sm font-medium text-foreground sm:text-[15px]">
              <button
                type="button"
                onClick={() => go("contact")}
                className={linkCls}
              >
                {privacy[lang]}
              </button>
              <button
                type="button"
                onClick={() => go("contact")}
                className={linkCls}
              >
                {terms[lang]}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-border/70 bg-card text-foreground shadow-2xs transition-colors hover:border-brand/40 hover:text-brand"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}