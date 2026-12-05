import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Wrap = ({ children, className, id }: { children: ReactNode; className?: string; id?: string }) => (
  <section id={id} data-gsap-section className={cn("mx-auto w-full max-w-6xl px-5 py-12 md:py-16", className)}>{children}</section>
);

export const H2 = ({ children, sub }: { children: ReactNode; sub?: string }) => (
  <div className="mb-12 max-w-2xl"><h2 className="text-3xl font-bold tracking-tight md:text-5xl">{children}</h2>{sub && <p className="mt-4 text-lg text-muted-foreground">{sub}</p>}</div>
);
