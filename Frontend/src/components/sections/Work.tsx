import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/prefs";
import { ui, projects } from "@/content";
import { cn } from "@/lib/utils";
import { Wrap } from "@/components/common/Section";

const WORK_ITEMS = [
  {
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    fallbackName: "Aurora",
    fallbackDesc: "Spatial Design System & Architecture",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    fallbackName: "Kinect",
    fallbackDesc: "Ergonomic Commerce Platform",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    fallbackName: "Vista",
    fallbackDesc: "Workspace Experience",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
    fallbackName: "Ion",
    fallbackDesc: "Financial Intelligence Suite",
    fallbackResult: "+340% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    fallbackName: "Sol",
    fallbackDesc: "Architectural Lighting Studio",
    fallbackResult: "+240% ROI",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    fallbackName: "Aura",
    fallbackDesc: "Mobile App Redesign",
    fallbackResult: "+340% ROI",
  },
];

export function Work() {
  const { lang } = usePrefs();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const allItems = WORK_ITEMS.map((item, idx) => {
    const p = projects[idx];
    return {
      ...item,
      idx,
      title: p?.name ?? item.fallbackName,
      description: p?.d?.[lang] ?? item.fallbackDesc,
      result: p?.result ?? item.fallbackResult,
    };
  });

  const featured = allItems[featuredIdx] ?? allItems[0];
  const secondaryItems = allItems
    .filter((item) => item.idx !== featured.idx)
    .slice(0, 3);

  useEffect(() => {
    setProgress(0);
    if (isVideoOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [featured.idx, isVideoOpen]);

  const handleSelectProject = (idx: number, autoPlay = false) => {
    setFeaturedIdx(idx);
    if (autoPlay) {
      setIsVideoOpen(true);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFeaturedIdx((prev) => (prev - 1 + allItems.length) % allItems.length);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFeaturedIdx((prev) => (prev + 1) % allItems.length);
  };

  const togglePlayVideo = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!isVideoOpen) {
      setIsVideoOpen(true);
      return;
    }
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current || !videoRef.current.duration) return;
    setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current || !videoRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    videoRef.current.currentTime = ratio * videoRef.current.duration;
    setProgress(ratio * 100);
  };

  return (
    <Wrap id="work" className="relative">
      <div
        data-gsap-item
        className="relative overflow-hidden rounded-[28px] border border-border bg-card p-4 text-foreground shadow-[0_18px_45px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <article
              onClick={() => {
                if (!isVideoOpen) setIsVideoOpen(true);
              }}
              className="group relative h-full min-h-[400px] w-full cursor-pointer overflow-hidden rounded-[22px] bg-zinc-950 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.22)] ring-1 ring-black/[0.06] sm:min-h-[460px]"
            >
              {isVideoOpen ? (
                <video
                  ref={videoRef}
                  key={featured.video}
                  src={featured.video}
                  poster={featured.image}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />

              <div className="absolute left-4 top-4 z-10 flex items-center gap-2 sm:left-5 sm:top-5">
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-white backdrop-blur-md ring-1 ring-white/25">
                  {String(featured.idx + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-md ring-1 ring-white/15">
                  {featured.result}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-6 sm:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">
                  {isVideoOpen
                    ? ui.nowPlaying[lang]
                    : ui.featuredProject[lang]}
                </span>

                <h3 className="mt-1.5 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
                  {featured.title}
                </h3>

                {isVideoOpen && (
                  <div
                    onClick={handleSeek}
                    role="progressbar"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-4 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/25"
                  >
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlayVideo}
                      aria-label={isVideoOpen ? "Pause or play video" : "Play video"}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-brand hover:bg-brand hover:text-brand-foreground"
                    >
                      {isVideoOpen && videoRef.current && !videoRef.current.paused ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    {isVideoOpen && (
                      <>
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4" />
                          ) : (
                            <Volume2 className="h-4 w-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsVideoOpen(false);
                          }}
                          aria-label="Back to cover image"
                          title="Cover view"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[-0.01em] text-white/95 transition-transform duration-300 group-hover:translate-x-1">
                    {isVideoOpen ? "Watching Preview" : "Watch Reel"}
                    <ArrowUpRight className="h-4 w-4 text-white/85" />
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[-0.01em] text-muted-foreground">
                <span className="inline-block h-2 w-2 rounded-full bg-brand" />
                <span>
                  Project {String(featured.idx + 1).padStart(2, "0")} of{" "}
                  {String(allItems.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  title="Previous"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:border-brand hover:bg-brand hover:text-brand-foreground active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  title="Next"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:border-brand hover:bg-brand hover:text-brand-foreground active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {ui.work[lang]} · {featured.title}
                </p>
                <h2 className="mt-2 max-w-2xl text-2xl font-bold leading-[1.15] tracking-[-0.035em] text-foreground sm:text-3xl">
                  {featured.description}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {ui.workSub[lang]}
                </p>
              </div>

              <Button
                size="sm"
                onClick={() => setIsVideoOpen(true)}
                className="h-10 shrink-0 self-start rounded-full px-5 sm:self-auto"
              >
                {ui.playReel[lang]}
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {secondaryItems.map((card) => (
                <article
                  key={`${card.title}-${card.idx}`}
                  onClick={() => handleSelectProject(card.idx, false)}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectProject(card.idx, false);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${card.title} project`}
                  className="group relative aspect-[16/7] cursor-pointer overflow-hidden rounded-[18px] bg-zinc-900 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:aspect-[4/3] lg:aspect-[4/5]"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                    <h3 className="line-clamp-1 text-sm font-bold tracking-[-0.02em] text-white sm:text-base">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/85">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrap>
  );
}