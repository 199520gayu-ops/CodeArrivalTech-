import { useState } from "react";
import { Moon, Sun, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs, type Lang } from "@/prefs";
import { ui } from "@/content";
import { go } from "@/lib/scroll";
import { Logo } from "@/components/layout/Logo";

export function Header() {
  const { lang, setLang, theme, toggle } = usePrefs();
  const [open, setOpen] = useState(false);

  return (
    <header data-gsap-header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      {/* Floating Pill Container */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-brand/10 bg-background/95 px-3 pl-6 shadow-md backdrop-blur-md transition-colors dark:border-border dark:bg-background/95">
        
        {/* Left: Logo */}
        <div className="flex shrink-0 items-center">
          <Logo />
        </div>

        {/* Center/Left-Aligned: Navigation Links */}
        <nav className="hidden items-center gap-7 pl-8 text-sm font-medium md:flex">
          {ui.nav.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="text-brand/80 transition-colors hover:text-brand dark:text-foreground/80 dark:hover:text-brand"
            >
              {n.l[lang]}
            </button>
          ))}
        </nav>

        {/* Right: Controls & Pill CTA */}
        <div className="flex items-center justify-end gap-2">
          <label className="relative hidden items-center sm:flex">
            <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-brand dark:text-foreground" />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="h-9 appearance-none rounded-full border border-brand/20 bg-transparent pl-9 pr-4 text-sm font-medium text-brand focus:outline-none dark:border-border dark:text-foreground"
            >
              <option value="en" className="bg-card text-foreground">English</option>
              <option value="ta" className="bg-card text-foreground">தமிழ்</option>
              <option value="hi" className="bg-card text-foreground">हिन्दी</option>
            </select>
          </label>

          <Button
            variant="outline"
            size="icon"
            onClick={toggle}
            aria-label="Toggle theme"
            className="h-9 w-9 rounded-full border-brand/20 bg-transparent text-brand hover:bg-brand/10 dark:border-border dark:text-foreground dark:hover:bg-muted"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button
            onClick={() => go("contact")}
            className="hidden h-11 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground shadow-sm hover:bg-brand/90 md:inline-flex"
          >
            {ui.cta[lang]}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-brand hover:bg-brand/10 dark:text-foreground dark:hover:bg-muted md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Pill Card */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl space-y-2 rounded-3xl border border-brand/10 bg-background/95 p-5 shadow-lg backdrop-blur-md dark:border-border dark:bg-background/95 md:hidden">
          {ui.nav.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                setOpen(false);
                go(n.id);
              }}
              className="block w-full rounded-xl px-3 py-2 text-left font-medium text-brand hover:bg-brand/5 dark:text-foreground dark:hover:bg-muted"
            >
              {n.l[lang]}
            </button>
          ))}

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="mt-2 h-10 w-full rounded-full border border-brand/20 bg-transparent px-4 text-sm font-medium text-brand dark:border-border dark:text-foreground"
          >
            <option value="en" className="bg-card text-foreground">English</option>
            <option value="ta" className="bg-card text-foreground">தமிழ்</option>
            <option value="hi" className="bg-card text-foreground">हिन्दी</option>
          </select>

          <Button
            className="mt-3 h-11 w-full rounded-full bg-brand text-brand-foreground hover:bg-brand/90"
            onClick={() => {
              setOpen(false);
              go("contact");
            }}
          >
            {ui.cta[lang]}
          </Button>
        </div>
      )}
    </header>
  );
}