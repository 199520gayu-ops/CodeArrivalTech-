import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/prefs";
import { ui, projects } from "@/content";
import { cn } from "@/lib/utils";
import { Wrap } from "@/components/common/Section";

const WORK_ITEMS = [
  {
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Aurora",
    fallbackDesc: "Spatial Design System",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Kinect",
    fallbackDesc: "Ergonomic Commerce Platform",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Vista",
    fallbackDesc: "Workspace Experience",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Ion",
    fallbackDesc: "Financial Intelligence Suite",
    fallbackResult: "+340% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Sol",
    fallbackDesc: "Architectural Lighting Studio",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    fallbackName: "Aura",
    fallbackDesc: "Mobile App Redesign",
    fallbackResult: "+340% ROI",
  },
];

const CARD_PRESETS = [
  {
    gridClass: "md:col-span-3 md:row-span-2",
    aspectClass: "aspect-[4/4.3] md:aspect-auto md:flex-1",
    cardBg:
      "bg-gradient-to-br from-[#f2d5c8] via-[#f6e6de] to-[#fbf8f5] text-[#1a1816] ring-1 ring-black/[0.06]",
    subText: "text-[#635d56]",
    pillBg: "bg-black/[0.05] text-[#1a1816] ring-1 ring-black/[0.08]",
    actionBtn:
      "bg-black/5 text-[#1a1816] group-hover:bg-[#1a1816] group-hover:text-white",
    imageTint: "from-[#d99b88]/25 via-transparent to-black/10",
  },
  {
    gridClass: "md:col-span-3 md:row-span-2",
    aspectClass: "aspect-[4/4.1] md:aspect-auto md:flex-1",
    cardBg:
      "bg-gradient-to-br from-[#c38264] via-[#b47254] to-[#9c5d41] text-white ring-1 ring-white/20",
    subText: "text-white/80",
    pillBg: "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md",
    actionBtn:
      "bg-white/15 text-white group-hover:bg-white group-hover:text-[#9c5d41]",
    imageTint: "from-[#7a4128]/30 via-transparent to-black/20",
  },
  {
    gridClass: "md:col-span-3 md:row-span-1",
    aspectClass: "aspect-[16/9]",
    cardBg:
      "bg-gradient-to-br from-[#d3e5f3] via-[#e2eef7] to-[#eef5fa] text-[#14202b] ring-1 ring-[#14202b]/[0.07]",
    subText: "text-[#4c6070]",
    pillBg:
      "bg-[#14202b]/[0.06] text-[#14202b] ring-1 ring-[#14202b]/[0.08]",
    actionBtn:
      "bg-[#14202b]/5 text-[#14202b] group-hover:bg-[#14202b] group-hover:text-white",
    imageTint: "from-[#8ab4d4]/20 via-transparent to-transparent",
  },
  {
    gridClass: "md:col-span-6 md:row-span-1",
    aspectClass: "aspect-[21/9]",
    cardBg:
      "bg-gradient-to-br from-[#1b2c4e] via-[#13203b] to-[#0b1324] text-white ring-1 ring-white/15",
    subText: "text-slate-300/85",
    pillBg: "bg-white/10 text-sky-200 ring-1 ring-white/15 backdrop-blur-md",
    actionBtn:
      "bg-white/10 text-white group-hover:bg-white group-hover:text-[#0b1324]",
    imageTint: "from-[#091021]/40 via-transparent to-[#0b1324]/40",
  },
  {
    gridClass: "md:col-span-3 md:row-span-1",
    aspectClass: "aspect-[4/3]",
    cardBg:
      "bg-gradient-to-br from-[#ead6a3] via-[#efe0b8] to-[#f6ecd2] text-[#241e12] ring-1 ring-black/[0.06]",
    subText: "text-[#61563d]",
    pillBg: "bg-black/[0.05] text-[#241e12] ring-1 ring-black/[0.08]",
    actionBtn:
      "bg-black/5 text-[#241e12] group-hover:bg-[#241e12] group-hover:text-white",
    imageTint: "from-[#c2a45b]/25 via-transparent to-transparent",
  },
  {
    gridClass: "md:col-span-3 md:row-span-1",
    aspectClass: "aspect-[16/9]",
    cardBg:
      "bg-gradient-to-br from-[#adc0b2] via-[#bccbc0] to-[#cdd9d0] text-[#152118] ring-1 ring-black/[0.06]",
    subText: "text-[#3d5042]",
    pillBg: "bg-black/[0.05] text-[#152118] ring-1 ring-black/[0.08]",
    actionBtn:
      "bg-black/5 text-[#152118] group-hover:bg-[#152118] group-hover:text-white",
    imageTint: "from-[#76917d]/25 via-transparent to-transparent",
  },
];

export function Work() {
  const { lang } = usePrefs();

  return (
    <Wrap id="work" className="relative">
      {/* Header matching the Hatch / Framer clean sans-serif aesthetic */}
      <div data-gsap-item className="mb-10 flex items-center justify-between gap-4 md:mb-12">
        <div className="flex items-center gap-3">
          <span
            className="select-none text-2xl leading-none text-[#18181b] md:text-[2rem]"
            aria-hidden="true"
          >
            ☞
          </span>
          <h2 className="font-sans text-3xl font-medium tracking-[-0.035em] text-[#18181b] sm:text-4xl md:text-[2.65rem]">
            {ui.work[lang]}
          </h2>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="h-10 rounded-[12px] border-[#e4e4e7] bg-white px-4 font-sans text-sm font-medium tracking-[-0.01em] text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:bg-[#fafafa] hover:text-[#18181b]"
        >
          {ui.all[lang]}
        </Button>
      </div>

      {/* Floto Bento Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-9 md:gap-6">
        {WORK_ITEMS.map((item, idx) => {
          const p = projects[idx];
          const preset = CARD_PRESETS[idx % CARD_PRESETS.length];
          const indexLabel = String(idx + 1).padStart(2, "0");

          const title = p?.name ?? item.fallbackName;
          const description = p?.d?.[lang] ?? item.fallbackDesc;
          const result = p?.result ?? item.fallbackResult;

          return (
            <article
              key={`${title}-${idx}`}
              data-gsap-item
              className={cn(
                "group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] p-3.5 font-sans shadow-[0_16px_38px_-14px_rgba(0,0,0,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_28px_56px_-14px_rgba(0,0,0,0.2)] sm:p-4",
                preset.gridClass,
                preset.cardBg
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-80"
              />

              <div
                className={cn(
                  "relative w-full overflow-hidden rounded-[18px] ring-1 ring-black/[0.06] shadow-[0_6px_20px_rgba(0,0,0,0.07)]",
                  preset.aspectClass
                )}
              >
                <img
                  src={item.image}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  loading="lazy"
                />

                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-b",
                    preset.imageTint
                  )}
                />

                <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white/95 backdrop-blur-md ring-1 ring-white/20">
                    {indexLabel}
                  </span>

                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 group-hover:scale-105",
                      preset.actionBtn
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between gap-3 px-1 pb-0.5">
                <div className="min-w-0">
                  <h3 className="truncate font-sans text-lg font-medium tracking-[-0.025em] sm:text-xl">
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "mt-0.5 truncate text-xs font-normal tracking-[-0.01em] sm:text-[13px]",
                      preset.subText
                    )}
                  >
                    {description}
                  </p>
                </div>

                <span
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1 text-[11px] font-medium tracking-[-0.01em] transition-transform duration-300 group-hover:scale-[1.03]",
                    preset.pillBg
                  )}
                >
                  {result}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </Wrap>
  );
}