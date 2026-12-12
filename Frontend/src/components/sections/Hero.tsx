import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/prefs";
import { ui, stats } from "@/content";
import { go } from "@/lib/scroll";
import { Wrap } from "@/components/common/Section";

const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
];

const B = (a: number) => `hsl(var(--brand) / ${a})`;
const FAN = [-3, -2, -1, 0, 1, 2, 3];
const SILK = [
  `linear-gradient(105deg,#ecece4 0%,${B(0.25)} 32%,#f2f0e7 55%,${B(0.4)} 80%,#e8eae0 100%)`,
  `repeating-linear-gradient(95deg,#eeeee6 0 26px,${B(0.22)} 26px 60px,#f6f4ea 60px 86px,${B(0.38)} 86px 104px)`,
  `radial-gradient(90% 55% at 25% 12%,${B(0.9)} 0%,transparent 62%),radial-gradient(70% 60% at 85% 75%,${B(0.25)} 0%,transparent 70%),linear-gradient(160deg,#f3f1e8,#d5e3d8)`,
  `linear-gradient(180deg,#d9ddd0 0%,#c9cfc0 45%,#e3e1d3 100%)`,
  `radial-gradient(60% 50% at 60% 45%,#fbf8ef 0%,transparent 70%),radial-gradient(80% 60% at 20% 80%,${B(0.45)} 0%,transparent 65%),linear-gradient(200deg,#e7e5d8,#cfdccf)`,
  `linear-gradient(120deg,#f3f3ee 0%,#f1f1ea 34%,${B(0.3)} 35%,${B(0.7)} 72%,${B(0.95)} 100%)`,
  `linear-gradient(75deg,#e9ece3,${B(0.3)} 45%,#f0eee4 70%,${B(0.5)})`,
];

const CARD_IMAGES = [
  "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=85",
];

function Ribbon() {
  const d = "M-20 360 C 50 320 70 250 150 250 S 270 160 235 60";
  return (
    <svg viewBox="0 0 300 400" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" strokeWidth="26" strokeLinecap="round" style={{ stroke: B(0.55) }} />
      <path d={d} fill="none" strokeWidth="5" strokeLinecap="round" stroke="rgba(255,255,255,.5)" transform="translate(-7 -5)" />
    </svg>
  );
}

export function Hero() {
  const { lang } = usePrefs();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      className="overflow-x-clip pb-12"
      onClick={() => setActiveIndex(null)}
    >
      <Wrap className="pb-0 pt-12 sm:pt-16 lg:pt-20">
        {/* Badge */}
        <div data-gsap-item className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-border/70 bg-card py-1 pl-1.5 pr-4 text-[14px] text-muted-foreground shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:text-base">
          <span className="flex -space-x-2.5">
            {AVATARS.map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" className="h-8 w-8 rounded-full border-2 border-card object-cover" />
            ))}
          </span>
          <span>{ui.badge[lang]}</span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand" />
            {ui.spots[lang]}
          </span>
        </div>

        {/* Headline */}
        <h1 data-gsap-item className="mx-auto mt-7 max-w-[1000px] text-center text-[2.6rem] font-medium leading-[1.02] tracking-[-0.045em] sm:text-[3.8rem] md:text-[5rem] lg:text-[5.5rem] lg:leading-[0.98]">
          {ui.h1a[lang]} {ui.h1b[lang]} <span className="text-brand">{ui.h1c[lang]}</span>
        </h1>

        {/* Subtitle */}
        <p data-gsap-item className="mx-auto mt-5 max-w-[600px] text-center text-[17px] leading-[1.5] text-muted-foreground sm:text-xl">
          {ui.heroSub[lang]}
        </p>

        {/* CTAs + handwritten note */}
        <div data-gsap-item className="mt-9 flex justify-center">
          <div className="relative flex flex-wrap items-center justify-center gap-2.5">
            <div className="pointer-events-none order-last flex w-full items-center justify-center gap-1 sm:absolute sm:right-[calc(100%+14px)] sm:top-1/2 sm:order-none sm:w-auto sm:-translate-y-[35%]">
              <span style={{ fontFamily: "'Caveat', cursive" }} className="w-[150px] -rotate-[6deg] text-center text-[21px] font-medium leading-[1.05] text-brand">
                {ui.noPitch[lang]}
              </span>
              <svg width="42" height="24" viewBox="0 0 42 24" fill="none" className="mt-3 hidden shrink-0 text-brand sm:block" aria-hidden="true">
                <path d="M2 18C12 22 28 19 39 8M39 8L30 7.5M39 8L37.5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <Button className="h-[46px] rounded-full bg-brand px-6 text-base text-brand-foreground hover:bg-brand/90" onClick={() => go("contact")}>{ui.cta[lang]}</Button>
            <Button variant="outline" className="h-[46px] rounded-xl border-border/70 bg-card px-6 text-base text-foreground hover:bg-card/70" onClick={() => go("work")}>
              {ui.seeWork[lang]}
            </Button>
          </div>
        </div>
      </Wrap>

      {/* Fanned cards: clicking any card brings it smoothly to the front */}
      <div data-gsap-section className="relative mt-10 h-[320px] overflow-visible sm:mt-12 sm:h-[420px] md:mt-16 md:h-[510px] lg:h-[580px]">
        <div className="absolute left-1/2 top-4 h-0 w-0 origin-top scale-[0.54] sm:scale-[0.72] md:scale-[0.87] lg:scale-100">
          {FAN.map((k, i) => {
            const isSelected = activeIndex === i;
            const baseZ = 10 - Math.abs(k);
            const baseTransform = `translateX(calc(-50% + ${k * 226}px)) translateY(${22 * k * k}px) rotate(${k * 6}deg)`;
            const activeTransform = `translateX(calc(-50% + ${k * 226}px)) translateY(${22 * k * k - 28}px) rotate(0deg) scale(1.06)`;

            return (
              <button
                key={k}
                type="button"
                aria-label={`Bring card ${i + 1} to front`}
                aria-pressed={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(i);
                }}
                className="group absolute left-0 top-0 h-[400px] w-[300px] cursor-pointer overflow-hidden rounded-[22px] border-[3px] border-white shadow-[0_24px_50px_-14px_rgba(0,0,0,0.22)] transition-all duration-300 ease-out focus:outline-none dark:border-card"
                style={{
                  backgroundColor: "#ecebe2",
                  backgroundImage: SILK[i],
                  zIndex: isSelected ? 40 : baseZ,
                  transform: isSelected ? activeTransform : baseTransform,
                  boxShadow: isSelected
                    ? "0 30px 65px -12px rgba(0, 0, 0, 0.34)"
                    : undefined,
                }}
              >
                <img
                  src={CARD_IMAGES[i]}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                {k === 0 && <Ribbon />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating + marquee, then intro */}
      <Wrap className="pb-0 pt-5 md:pt-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="flex gap-0.5 text-brand">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </span>
            {ui.rating[lang]}
          </div>
          <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap py-1">
              {[...stats, ...stats].map((s, i) => (
                <span key={i} className="flex items-center gap-10 text-base font-semibold tracking-tight text-muted-foreground/90 sm:text-lg">
                  {s}<span className="h-1.5 w-1.5 rounded-full bg-brand/60" />
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-3xl text-center text-2xl font-medium leading-snug tracking-tight sm:mt-16 md:text-4xl">{ui.intro[lang]}</p>
      </Wrap>
    </section>
  );
}