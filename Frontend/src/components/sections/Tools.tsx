import type { ReactNode } from "react";
import { usePrefs } from "@/prefs";
import { ui, tools } from "@/content";
import { Wrap } from "@/components/common/Section";

/* ---------- Brand icons (36px) ---------- */
const Svg = ({ children, vb = "0 0 28 28" }: { children: ReactNode; vb?: string }) => (
  <svg viewBox={vb} className="h-9 w-9 text-foreground" aria-hidden="true">{children}</svg>
);

const ICONS: Record<string, ReactNode> = {
  "google sheets": (
    <Svg>
      <path d="M8 3h8l5 5v16a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 7 24V4.5A1.5 1.5 0 0 1 8 3z" fill="#0F9D58" />
      <path d="M16 3l5 5h-4a1 1 0 0 1-1-1V3z" fill="#87CEAC" />
      <rect x="10" y="12" width="8" height="8" rx=".8" fill="#fff" />
      <path d="M10 14.7h8M10 17.3h8M13.2 12v8" stroke="#0F9D58" strokeWidth="1" />
    </Svg>
  ),
  whatsapp: (
    <Svg>
      <circle cx="14" cy="14" r="11" fill="#25D366" />
      <path d="M14 7.5a6.5 6.5 0 0 0-5.6 9.8L7.5 20.5l3.3-.9A6.5 6.5 0 1 0 14 7.5z" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="M11.8 11.3c.3 2 2.3 4 4.4 4.6l1-1.2-1.7-.9-.7.6c-.8-.3-1.6-1.1-1.9-1.9l.6-.7-.9-1.7-.8.2z" fill="#fff" />
    </Svg>
  ),
  razorpay: (
    <Svg>
      <path d="M12.5 4 6 23l4.6-1.6L17 4h-4.5z" fill="#3395FF" />
      <path d="M15.5 12.5 11.5 24l10-11.5h-6z" fill="#072654" />
    </Svg>
  ),
  stripe: (
    <Svg>
      <rect x="5" y="5" width="18" height="18" rx="4.5" fill="#635BFF" />
      <path d="M11 11.5h6l-1 5h-6l1-5z" fill="#FFFFFF" />
    </Svg>
  ),
  "google analytics": (
    <Svg>
      <rect x="6" y="15" width="4" height="8" rx="2" fill="#F9AB00" />
      <rect x="12" y="10" width="4" height="13" rx="2" fill="#F57C00" />
      <circle cx="20" cy="21" r="2" fill="#F9AB00" />
      <rect x="18" y="5" width="4" height="13" rx="2" fill="#F57C00" />
    </Svg>
  ),
  "search console": (
    <Svg>
      <rect x="7" y="14" width="4" height="9" rx="2" fill="#34A853" />
      <rect x="12.5" y="9" width="4" height="14" rx="2" fill="#4285F4" />
      <rect x="18" y="6" width="4" height="12" rx="2" fill="#FBBC05" />
      <circle cx="11" cy="12" r="4.5" fill="#EA4335" fillOpacity="0.9" />
    </Svg>
  ),
  hubspot: (
    <Svg>
      <circle cx="14" cy="15" r="4.2" fill="none" stroke="#FF7A59" strokeWidth="2.4" />
      <circle cx="14" cy="7.5" r="2.2" fill="#FF7A59" />
      <circle cx="20.5" cy="18.5" r="2.2" fill="#FF7A59" />
      <circle cx="7.5" cy="18.5" r="2.2" fill="#FF7A59" />
      <path d="M14 9.7v1.1M17.6 17l1.2.7M10.4 17l-1.2.7" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  mailchimp: (
    <Svg>
      <circle cx="14" cy="14" r="10" fill="#FFE01B" />
      <circle cx="11.5" cy="12.5" r="1.2" fill="#241C15" />
      <circle cx="16.5" cy="12.5" r="1.2" fill="#241C15" />
      <path d="M10.5 16c1.8 1.8 5.2 1.8 7 0" fill="none" stroke="#241C15" strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  ),
  slack: (
    <Svg>
      <rect x="11" y="4" width="3.5" height="8" rx="1.75" fill="#E01E5A" />
      <path d="M14.5 9.75A1.75 1.75 0 0 1 16.25 8H18a1.75 1.75 0 1 1 0 3.5h-3.5v-1.75z" fill="#E01E5A" />
      <rect x="16" y="11" width="8" height="3.5" rx="1.75" fill="#36C5F0" />
      <path d="M18.25 14.5A1.75 1.75 0 0 1 20 16.25V18a1.75 1.75 0 1 1-3.5 0v-3.5h1.75z" fill="#36C5F0" />
      <rect x="13.5" y="16" width="3.5" height="8" rx="1.75" fill="#2EB67D" />
      <path d="M13.5 18.25A1.75 1.75 0 0 1 11.75 20H10a1.75 1.75 0 1 1 0-3.5h3.5v1.75z" fill="#2EB67D" />
      <rect x="4" y="13.5" width="8" height="3.5" rx="1.75" fill="#ECB22E" />
      <path d="M9.75 13.5A1.75 1.75 0 0 1 8 11.75V10a1.75 1.75 0 1 1 3.5 0v3.5H9.75z" fill="#ECB22E" />
    </Svg>
  ),
  notion: (
    <Svg>
      <rect x="5" y="4" width="18" height="20" rx="2.5" fill="#FFFFFF" stroke="#111827" strokeWidth="2" />
      <path d="M10.5 19.5V9.5l7 10V9.5" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  figma: (
    <Svg>
      <path d="M10 4h4v8h-4a4 4 0 0 1 0-8z" fill="#F24E1E" />
      <path d="M14 4h4a4 4 0 0 1 0 8h-4V4z" fill="#FF7262" />
      <path d="M14 12h4a4 4 0 1 1 0 8h-4v-8z" fill="#1ABCFE" />
      <path d="M10 12h4v8h-4a4 4 0 0 1 0-8z" fill="#A259FF" />
      <path d="M10 20h4v4a4 4 0 1 1-4-4z" fill="#0ACF83" />
    </Svg>
  ),
  github: (
    <Svg vb="0 0 16 16">
      <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </Svg>
  ),
  shopify: (
    <Svg>
      <path d="M8 9.5h12l1.3 13.5H6.7L8 9.5z" fill="#95BF47" />
      <path d="M11 9.5a3 3 0 0 1 6 0" fill="none" stroke="#5E8E3E" strokeWidth="2.2" />
      <path d="M15.8 13.5c-.6-.3-1.4-.3-1.8.2-.4.5 0 1.2 1.1 1.6 1.2.4 1.6 1.1 1.1 1.9-.5.8-1.7.9-2.8.4" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  ),
  calendly: (
    <Svg>
      <circle cx="14" cy="14" r="9.5" fill="#006BFF" />
      <path d="M17.5 10.5a5 5 0 1 0 0 7" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </Svg>
  ),
};

const ToolIcon = ({ name }: { name: string }) =>
  ICONS[name.toLowerCase()] ?? (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-background">
      {name.slice(0, 2).toUpperCase()}
    </span>
  );

/* Pointing-hand doodle shown before the title */
const HandIcon = () => (
  <svg viewBox="0 0 48 36" className="h-8 w-[42px] shrink-0 md:h-9 md:w-[48px]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="12" width="7" height="16" rx="1.5" />
    <path d="M10 14.5 17 12.5C19.5 11.8 22 11.2 25 11.2H40.5a3.1 3.1 0 0 1 0 6.2H29" />
    <path d="M29 17.4H38a3 3 0 0 1 0 6H29" />
    <path d="M29 23.4H36.5a3 3 0 0 1 0 5.6H27" />
    <path d="M27 29H22C19 29 17 28 14 26.5L10 25.5" />
  </svg>
);

/* ---------- Section ---------- */
export function Tools() {
  const { lang } = usePrefs();

  return (
    <Wrap id="tools" className="max-w-[1200px] px-4 font-display">
      {/* Header: hand + title on the left, sub copy on the right */}
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="flex items-center gap-[18px]">
          <HandIcon />
          <h2 className="text-[2.4rem] font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl md:text-[3.5rem]">
            {ui.tools[lang]}
          </h2>
        </div>
        <p className="max-w-[432px] text-[18px] leading-[1.5] text-muted-foreground">{ui.toolsSub[lang]}</p>
      </div>

      {/* Grey frame + 6 x 2 white tiles */}
      <div className="rounded-[30px] bg-foreground/[0.04] p-2.5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {tools.slice(0, 12).map(([name, desc]) => (
            <div key={name} className="flex h-[152px] flex-col justify-between rounded-[20px] border border-border/60 bg-card p-[22px] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <ToolIcon name={name} />
              <div>
                <p className="text-[18px] font-medium leading-6 tracking-[-0.01em]">{name}</p>
                <p className="text-base leading-[22px] text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}