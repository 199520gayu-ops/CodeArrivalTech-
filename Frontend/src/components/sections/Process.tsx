import { useState } from "react";
import { usePrefs } from "@/prefs";
import { ui, steps } from "@/content";
import { Wrap } from "@/components/common/Section";
import { cn } from "@/lib/utils";

export function Process() {
  const { lang } = usePrefs();
  const [activeIndex, setActiveIndex] = useState<number>(steps.length - 1);

  const progressPercent =
    steps.length > 1
      ? Math.min(100, Math.max(0, (activeIndex / (steps.length - 1)) * 100))
      : 100;

  return (
    <Wrap id="process">
      {/* Editorial Header: Pointer + Title on Left, Subcopy on Right */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="flex items-center gap-3">
          <span
            className="text-2xl leading-none text-foreground select-none md:text-3xl"
            aria-hidden="true"
          >
            ☞
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-foreground md:text-[2.75rem]">
            {ui.steps[lang]}
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {ui.stepsSub[lang]}
        </p>
      </div>

      {/* Horizontal Track Bar Across the 4 Columns */}
      <div className="relative mb-10 h-[2px] w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full bg-brand transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 4-Column Step Layout: Large Number -> Title -> Description -> Timeline Label */}
      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
        {steps.map((s, i) => {
          const isActive = i === activeIndex;

          return (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              onMouseEnter={() => setActiveIndex(i)}
              className="group flex flex-col items-start text-left focus:outline-none"
            >
              <span
                className={cn(
                  "text-5xl font-semibold leading-none tracking-[-0.04em] tabular-nums transition-colors duration-200 sm:text-6xl md:text-[4.25rem]",
                  isActive
                    ? "text-brand"
                    : "text-foreground group-hover:text-brand/80"
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                {s.t[lang]}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {s.d[lang]}
              </p>

              <p
                className={cn(
                  "mt-6 text-sm font-semibold transition-colors duration-200 sm:text-[15px]",
                  isActive ? "text-brand" : "text-foreground/80"
                )}
              >
                {s.w[lang]}
              </p>
            </button>
          );
        })}
      </div>
    </Wrap>
  );
}