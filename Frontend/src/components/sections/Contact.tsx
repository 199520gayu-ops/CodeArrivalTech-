import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { usePrefs } from "@/prefs";
import { ui } from "@/content";

export function Contact() {
  const { lang } = usePrefs();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [openForm, setOpenForm] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    setState("sending");
    try {
      const url = import.meta.env.VITE_SHEET_URL as string | undefined;
      if (!url) throw new Error("VITE_SHEET_URL missing");
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ ...d, lang }),
      });
      setState("ok");
      f.reset();
    } catch {
      setState("err");
    }
  }

  return (
    <section id="contact" data-gsap-section className="border-t border-border/80 bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 py-12 text-center md:py-16">
        {/* Centered Headline with Handwritten Reply Note on Top-Right */}
        <div className="relative inline-block">
          <span
            style={{ fontFamily: "'Caveat', cursive" }}
            className="mb-2 block rotate-6 text-right text-xl font-semibold leading-none text-brand sm:absolute sm:-right-28 sm:-top-3 sm:mb-0 sm:text-2xl md:-right-36 md:text-[26px]"
          >
            {ui.reply[lang]}
          </span>

          <h2 className="text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-foreground sm:text-7xl md:text-[6.25rem]">
            {ui.talk[lang]}
          </h2>
        </div>

        {/* Centered Subtitle */}
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {ui.talkSub[lang]}
        </p>

        {/* Centered CTA Button (Reveals or Focuses the Form Smoothly) */}
        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            onClick={() => setOpenForm((prev) => !prev)}
            className="h-12 rounded-xl bg-brand px-7 text-[15px] font-semibold text-brand-foreground shadow-sm transition hover:opacity-95"
          >
            <span>{ui.cta[lang]}</span>
            <ArrowUpRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {/* Expandable Contact Form Preserving All Existing Fields & Submit Logic */}
        {openForm && (
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-10 max-w-xl space-y-3 rounded-[24px] border border-border/80 bg-card p-6 text-left text-foreground shadow-[0_14px_34px_-12px_rgba(0,0,0,0.08)] sm:p-7"
          >
            <Input
              name="name"
              required
              placeholder={ui.form.name[lang]}
              className="h-11 rounded-xl bg-background"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                name="email"
                type="email"
                required
                placeholder={ui.form.email[lang]}
                className="h-11 rounded-xl bg-background"
              />
              <Input
                name="phone"
                type="tel"
                placeholder={ui.form.phone[lang]}
                className="h-11 rounded-xl bg-background"
              />
            </div>
            <Textarea
              name="message"
              required
              placeholder={ui.form.msg[lang]}
              className="min-h-[110px] rounded-xl bg-background"
            />
            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-brand text-[15px] font-semibold text-brand-foreground hover:opacity-95"
              disabled={state === "sending"}
            >
              {state === "sending" ? ui.form.sending[lang] : ui.form.send[lang]}
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Button>
            {state === "ok" && (
              <p className="pt-1 text-sm font-medium text-brand" role="status">
                {ui.form.ok[lang]}
              </p>
            )}
            {state === "err" && (
              <p className="pt-1 text-sm font-medium text-red-500" role="alert">
                {ui.form.err[lang]}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}