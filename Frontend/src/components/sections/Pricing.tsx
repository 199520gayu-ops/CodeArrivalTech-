import { useState } from "react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/prefs";
import { ui, plans } from "@/content";
import { cn } from "@/lib/utils";
import { go } from "@/lib/scroll";
import { Wrap } from "@/components/common/Section";

export function Pricing() {
  const { lang } = usePrefs();
  const [yearly, setYearly] = useState(false);

  return (
    <Wrap id="pricing">
      {/* Editorial Header: Pointer + Title on Left, Subcopy on Right */}
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="flex items-center gap-3">
          <span
            className="text-2xl leading-none text-foreground select-none md:text-3xl"
            aria-hidden="true"
          >
            ☞
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-foreground md:text-[2.75rem]">
            {ui.pricing[lang]}
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {ui.pricingSub[lang]}
        </p>
      </div>

      {/* Centered Pill Toggle: Monthly / Yearly + Badge */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-muted/70 p-1 shadow-2xs">
          {[false, true].map((y) => {
            const active = yearly === y;
            return (
              <button
                key={String(y)}
                type="button"
                onClick={() => setYearly(y)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{(y ? ui.yearly : ui.monthly)[lang]}</span>
                {y && (
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                    {ui.free2[lang]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Pricing Cards (Middle Featured Card Dark Contrast) */}
      <div className="grid items-stretch gap-6 md:grid-cols-3 md:gap-7">
        {plans.map((p, i) => {
          const price = yearly ? Math.round((p.m * 10) / 12) : p.m;
          const isHot = Boolean(p.hot);

          return (
            <div
              key={i}
              className={cn(
                "flex flex-col rounded-[24px] border p-7 sm:p-8 transition-all duration-200",
                isHot
                  ? "border-zinc-900 bg-[#141414] text-white shadow-[0_20px_44px_-14px_rgba(0,0,0,0.28)] dark:border-brand/40 dark:bg-brand/20"
                  : "border-border/70 bg-card text-foreground shadow-[0_8px_24px_-12px_rgba(0,0,0,0.06)]"
              )}
            >
              {/* Plan Name + Handwritten "most picked" Label */}
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className={cn(
                    "text-xl font-semibold tracking-tight",
                    isHot ? "text-white" : "text-foreground"
                  )}
                >
                  {p.n[lang]}
                </h3>
                {isHot && (
                  <span
                    style={{ fontFamily: "'Caveat', cursive" }}
                    className="-rotate-3 text-xl font-semibold leading-none text-brand dark:text-brand-foreground"
                  >
                    {ui.picked[lang]}
                  </span>
                )}
              </div>

              {/* Price + Unit */}
              <div className="mt-6 flex items-baseline gap-2">
                <span
                  className={cn(
                    "text-4xl font-semibold tracking-[-0.03em] tabular-nums sm:text-[2.75rem]",
                    isHot ? "text-white" : "text-foreground"
                  )}
                >
                  ₹{price.toLocaleString("en-IN")}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    isHot ? "text-white/65" : "text-muted-foreground"
                  )}
                >
                  {ui.perMonth[lang]}
                </span>
              </div>

              {/* Term / Minimum */}
              <p
                className={cn(
                  "mt-2 text-sm font-semibold",
                  isHot ? "text-white" : "text-foreground"
                )}
              >
                {p.min[lang]}
              </p>

              {/* Plan Description */}
              <p
                className={cn(
                  "mt-3.5 text-sm leading-relaxed",
                  isHot ? "text-white/75" : "text-muted-foreground"
                )}
              >
                {p.desc[lang]}
              </p>

              {/* Divider + Clean Feature Lines */}
              <ul
                className={cn(
                  "my-7 flex-1 divide-y border-y text-sm",
                  isHot
                    ? "divide-white/10 border-white/10 text-white/85"
                    : "divide-border/70 border-border/70 text-muted-foreground"
                )}
              >
                {p.f.map((f, j) => (
                  <li key={j} className="py-3 leading-snug">
                    {f[lang]}
                  </li>
                ))}
              </ul>

              {/* Full-Width CTA Button */}
              <Button
                className={cn(
                  "h-12 w-full rounded-xl text-[15px] font-semibold transition",
                  isHot
                    ? "bg-brand text-brand-foreground hover:opacity-95"
                    : "border border-border/80 bg-card text-foreground shadow-2xs hover:bg-muted"
                )}
                onClick={() => go("contact")}
              >
                {ui.cta[lang]}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Bottom "Rather pay once?" Banner Card */}
      <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-border/70 bg-card p-7 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.06)] sm:p-8 md:flex-row md:items-center">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {ui.oncePay[lang]}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {ui.oncePayP[lang]}
          </p>
        </div>
        <Button
          variant="outline"
          className="h-11 shrink-0 rounded-xl border-border/80 bg-card px-5 text-sm font-semibold text-foreground shadow-2xs hover:bg-muted"
          onClick={() => go("contact")}
        >
          {ui.quote2[lang]}
        </Button>
      </div>
    </Wrap>
  );
}