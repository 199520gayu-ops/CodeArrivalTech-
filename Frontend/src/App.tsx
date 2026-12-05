import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Tools } from "@/components/sections/Tools";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { BookCall } from "@/components/sections/BookCall";
import { BOOK_HASH } from "@/lib/scroll";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export default function App() {
  const [isBookingPage, setIsBookingPage] = useState(() => window.location.hash === BOOK_HASH);

  useEffect(() => {
    const updatePage = () => setIsBookingPage(window.location.hash === BOOK_HASH);
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-gsap-header]", {
        y: -8,
        duration: 0.3,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap-section]").forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>("[data-gsap-item]");

        if (items.length) {
          gsap.from(items, {
            y: 12,
            duration: 0.32,
            stagger: 0.035,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              once: true,
            },
          });
        } else {
          gsap.from(section, {
            y: 12,
            duration: 0.32,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              once: true,
            },
          });
        }
      });
    });

    return () => {
      ctx.revert();
    };
  }, [isBookingPage]);

  return (
    <>
      <Header />
      {isBookingPage ? (
        <BookCall />
      ) : (
        <>
          <main>
            <Hero />
            <Work />
            <Services />
            <Tools />
            <Process />
            <About />
            <Pricing />
            <Faq />
          </main>
          <Contact />
        </>
      )}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
