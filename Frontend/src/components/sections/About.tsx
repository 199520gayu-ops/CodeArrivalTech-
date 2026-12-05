import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/prefs";
import { COMPANY, ui } from "@/content";
import { go } from "@/lib/scroll";
import { Wrap } from "@/components/common/Section";
import { cn } from "@/lib/utils";

const FOUNDER_PHOTO =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85";

interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  metric: string;
  avatar: string;
  quote?: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Sofia Marín",
    role: "Founder",
    company: "Olmo",
    metric: "+41% online bookings",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85",
  },
  {
    name: "Daniel Osei",
    role: "Director",
    company: "Saltway",
    metric: "3x trip enquiries",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85",
    quote:
      "“They turned a slow brochure site into our #1 source of qualified client calls within weeks.”",
  },
  {
    name: "Kenji Takahashi",
    role: "Co-founder",
    company: "Keel Studio",
    metric: "+32% qualified leads",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85",
    quote:
      "“Clear timelines, zero agency fluff, and a fast site our marketing team can update in seconds.”",
  },
  {
    name: "Leah Brooks",
    role: "Director",
    company: "Fold Architects",
    metric: "2x project enquiries",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
    quote:
      "“They rebuilt our site in five weeks and I can change anything myself. I haven’t emailed a developer since.”",
  },
  {
    name: "Marcus & Claire",
    role: "Partners",
    company: "Hale & Finch",
    metric: "+56% booked calls",
    avatar:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=85",
    quote:
      "“Showing clear pricing upfront doubled the quality of prospects booking onto our calendar.”",
  },
  {
    name: "Elena Russo",
    role: "General manager",
    company: "Casa Orla",
    metric: "+27% direct bookings",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=85",
    quote:
      "“Direct bookings went up in the first month, and we pay a lot less commission to the booking sites.”",
  },
];

function MetricTicker({
  onSelect,
  className,
}: {
  onSelect: (index: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("border-y border-border/80 bg-card/60 py-5", className)}>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((item, i) => {
            const realIdx = i % TESTIMONIALS.length;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onSelect(realIdx)}
                className="flex items-center gap-3.5 text-left transition hover:opacity-80"
              >
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-9 w-9 rounded-full object-cover"
                  loading="lazy"
                />
                <span className="text-[15px] font-semibold text-foreground sm:text-base">
                  {item.metric}
                </span>
                <span className="text-sm text-muted-foreground">
                  {item.name}, {item.company}
                </span>
                <span className="ml-6 h-1.5 w-1.5 rounded-full bg-brand" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function About() {
  const { lang } = usePrefs();
  const [activeIdx, setActiveIdx] = useState(0);

  const active = TESTIMONIALS[activeIdx];
  const activeQuote = activeIdx === 0 ? ui.quote[lang] : active.quote ?? ui.quote[lang];
  const activeRole = activeIdx === 0 ? ui.quoteBy[lang] : `${active.role}, ${active.company}`;

  const prevTestimonial = () =>
    setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextTestimonial = () =>
    setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="overflow-x-clip py-12 md:py-16">
      <Wrap id="about" className="pb-0 pt-0">
        {/* Top Founder / Team Section */}
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="aspect-[4/4.9] w-full overflow-hidden rounded-[22px] border border-border/60 bg-card shadow-[0_14px_32px_-12px_rgba(0,0,0,0.12)]">
              <img
                src={FOUNDER_PHOTO}
                alt={COMPANY}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="flex items-start gap-3">
              <span
                className="mt-1.5 shrink-0 text-2xl leading-none text-foreground select-none md:mt-2 md:text-3xl"
                aria-hidden="true"
              >
                ☞
              </span>
              <h2 className="max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl md:text-[3.1rem]">
                {ui.meetH[lang]}
              </h2>
            </div>

            <p className="mt-5 max-w-xl text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
              {ui.meetP[lang]}
            </p>

            <ul className="mt-7 divide-y divide-border/80 border-y border-border/80">
              {ui.meetPts.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3.5 py-3.5 text-[15px] font-medium text-foreground sm:text-base"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{p[lang]}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <p
                style={{ fontFamily: "'Caveat', cursive" }}
                className="text-3xl font-semibold leading-none text-foreground sm:text-[34px]"
              >
                {COMPANY}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {ui.founder[lang]}
              </p>
            </div>

            <Button
              className="mt-6 h-12 rounded-xl bg-brand px-6 text-[15px] font-semibold text-brand-foreground shadow-sm transition hover:opacity-95"
              onClick={() => go("contact")}
            >
              <span>{ui.bookTeam[lang]}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Wrap>

      {/* Top Client Metric Carousel Strip */}
      <MetricTicker onSelect={setActiveIdx} className="mt-12 md:mt-16" />

      {/* Interactive Testimonial Quote + 3x2 Client Photo Selector */}
      <Wrap className="pb-0 pt-12 md:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <blockquote className="text-2xl font-medium leading-[1.24] tracking-[-0.025em] text-foreground sm:text-3xl md:text-[2.35rem]">
              {activeQuote}
            </blockquote>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-[15px] font-semibold text-foreground">
                    {active.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{activeRole}</p>
                </div>
              </div>

              <span className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-brand-foreground shadow-xs">
                {active.metric}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
              {TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View quote from ${item.name}`}
                    className={cn(
                      "group relative aspect-square overflow-hidden rounded-2xl border-2 bg-card transition-all duration-200 focus:outline-none",
                      isSelected
                        ? "border-brand shadow-md"
                        : "border-transparent opacity-60 grayscale hover:opacity-95 hover:grayscale-0"
                    )}
                  >
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition hover:bg-muted"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Wrap>

      {/* Bottom Client Metric Carousel Strip */}
      <MetricTicker onSelect={setActiveIdx}  />
    </section>
  );
}