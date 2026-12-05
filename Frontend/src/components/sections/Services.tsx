import { usePrefs } from "@/prefs";
import { ui, services } from "@/content";
import { Wrap } from "@/components/common/Section";

export function Services() {
  const { lang } = usePrefs();

  return (
    <Wrap id="services">
      {/* Editorial Header: Pointer + Title on Left, Subcopy on Right */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border/80 pb-8 md:flex-row md:items-start">
        <div className="flex items-center gap-3">
          <span
            className="text-2xl leading-none text-foreground select-none md:text-3xl"
            aria-hidden="true"
          >
            ☞
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-foreground md:text-[2.75rem]">
            {ui.what[lang]}
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right sm:text-[15px]">
          {ui.whatSub[lang]}
        </p>
      </div>

      {/* Horizontal Row List: Number | Title | Description | Price */}
      <div className="divide-y divide-border/80 border-b border-border/80">
        {services.map((s, i) => (
          <div
            key={i}
            className="group grid grid-cols-1 items-center gap-4 py-8 transition-colors hover:bg-card/50 sm:grid-cols-[44px_minmax(190px,1.1fr)_1.4fr_auto] sm:gap-6 md:py-9"
          >
            <span className="text-sm font-medium tabular-nums text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>

            <h3 className="text-xl font-semibold leading-tight tracking-[-0.025em] text-foreground transition-colors group-hover:text-brand sm:text-2xl md:text-[1.7rem]">
              {s.t[lang]}
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {s.d[lang]}
            </p>

            <p className="text-sm font-semibold text-foreground sm:text-right sm:text-[15px]">
              <span className="font-normal text-muted-foreground">{ui.from[lang]} </span>
              {s.p}
            </p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}