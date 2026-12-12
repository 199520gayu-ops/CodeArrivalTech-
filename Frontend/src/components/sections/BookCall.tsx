import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { usePrefs, type Lang } from "@/prefs";
import { CONTACT } from "@/content";
import { go } from "@/lib/scroll";

type Tr = Record<Lang, string>;
const T = (en: string, hi: string): Tr => ({ en, hi });

/* ---------- All text for this page (English / Hindi) ---------- */
const txt = {
  title: T("Tell us about your website", "हमें अपनी वेबसाइट के बारे में बताएँ"),
  sub: T(
    "Fill in the form and we’ll reply within one working day with a few questions, or a time for a free 20-minute call.",
    "फॉर्म भरें, हम एक कार्यदिवस के भीतर कुछ सवालों या फ्री 20 मिनट की कॉल के समय के साथ जवाब देंगे।"
  ),
  note: T("we reply within 4 working hours", "हम 4 कार्य घंटों में जवाब देते हैं"),
  email: T("Email", "ईमेल"),
  phone: T("Phone", "फोन"),
  studio: T("Studio", "पता"),
  name: T("Name", "नाम"),
  namePh: T("Your full name", "आपका पूरा नाम"),
  workEmail: T("Work email", "वर्क ईमेल"),
  company: T("Company", "कंपनी"),
  companyPh: T("Company name", "कंपनी का नाम"),
  website: T("Current website (optional)", "मौजूदा वेबसाइट (वैकल्पिक)"),
  need: T("What do you need?", "आपको क्या चाहिए?"),
  budget: T("Budget", "बजट"),
  project: T("Tell us about your project", "अपने प्रोजेक्ट के बारे में बताएँ"),
  projectPh: T(
    "Your business, your customers and what you want the site to do",
    "आपका बिज़नेस, आपके ग्राहक और साइट से आप क्या चाहते हैं"
  ),
  send: T("Book my free call", "मेरी फ्री कॉल बुक करें"),
  sending: T("Sending…", "भेज रहे हैं…"),
  ok: T("Thanks! We’ll reply within 4 working hours.", "धन्यवाद! हम 4 कार्य घंटों में जवाब देंगे।"),
  err: T("Something went wrong. Please email us instead.", "कुछ गड़बड़ हुई। कृपया हमें ईमेल करें।"),
  home: T("Back to home", "होम पर वापस जाएँ"),
};

/* The English text is what gets saved to your Google Sheet. */
const needs: Tr[] = [
  T("A new website", "नई वेबसाइट"),
  T("A web app", "वेब ऐप"),
  T("A website redesign", "वेबसाइट रीडिज़ाइन"),
  T("A landing page", "लैंडिंग पेज"),
  T("Branding", "ब्रांडिंग"),
  T("Ongoing website care", "लगातार वेबसाइट केयर"),
];
const budgets: Tr[] = [
  T("Under ₹1,00,000", "₹1,00,000 से कम"),
  T("₹1,00,000 to ₹2,50,000", "₹1,00,000 – ₹2,50,000"),
  T("₹2,50,000 to ₹5,00,000", "₹2,50,000 – ₹5,00,000"),
  T("Above ₹5,00,000", "₹5,00,000 से ऊपर"),
];

/* ---------- Small helpers ---------- */
const Field = ({ label, children, full }: { label: string; children: ReactNode; full?: boolean }) => (
  <label className={full ? "block sm:col-span-2" : "block"}>
    <span className="mb-2.5 block text-base font-medium">{label}</span>
    {children}
  </label>
);

const Select = ({ name, options, lang }: { name: string; options: Tr[]; lang: Lang }) => (
  <div className="relative">
    <select
      name={name}
      defaultValue={options[0].en}
      className="h-[52px] w-full cursor-pointer appearance-none rounded-xl border border-border bg-card px-4 pr-11 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {options.map((o) => <option key={o.en} value={o.en}>{o[lang]}</option>)}
    </select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2" />
  </div>
);

const inputCls = "h-[52px] rounded-xl";

/* ---------- Page ---------- */
export function BookCall() {
  const { lang } = usePrefs();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    try {
      const url = import.meta.env.VITE_SHEET_URL as string | undefined;
      if (!url) throw new Error("VITE_SHEET_URL is missing in .env");
      await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ ...data, lang }) });
      setState("ok");
      form.reset();
    } catch {
      setState("err");
    }
  }

  const rows: [Tr, string, string?][] = [
    [txt.email, CONTACT.email, `mailto:${CONTACT.email}`],
    [txt.phone, CONTACT.phone, `tel:${CONTACT.phone.replace(/\s/g, "")}`],
    [txt.studio, CONTACT.address],
  ];

  return (
    <main className="px-3 pb-16 pt-12 sm:px-4 lg:py-16">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[minmax(0,1fr)_630px] lg:gap-[76px]">
        {/* Left: heading, note, contact details */}
        <div className="px-2 sm:px-0">
          <h1 className="max-w-[500px] text-[2.8rem] font-medium leading-[1] tracking-[-0.045em] sm:text-[3.6rem] lg:text-[4.5rem] lg:leading-[0.98]">
            {txt.title[lang]}
          </h1>
          <p className="mt-6 max-w-[500px] text-lg leading-[1.5] text-muted-foreground sm:text-xl">{txt.sub[lang]}</p>
          <p style={{ fontFamily: "'Caveat', cursive" }} className="mt-6 -rotate-[2deg] text-[26px] font-medium text-brand">
            {txt.note[lang]}
          </p>
          <dl className="mt-8 max-w-[495px] border-b">
            {rows.map(([label, value, href]) => (
              <div key={label.en} className="border-t py-3.5 leading-6">
                <dt className="text-base text-muted-foreground">{label[lang]}</dt>
                <dd className="text-base font-medium">{href ? <a href={href} className="hover:text-brand">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: form card (grey frame + white card) */}
        <div className="rounded-[28px] bg-muted p-2.5">
          <form onSubmit={onSubmit} className="grid gap-x-[15px] gap-y-4 rounded-[20px] bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:grid-cols-2 sm:p-8">
            <Field label={txt.name[lang]}><Input name="name" required placeholder={txt.namePh[lang]} className={inputCls} /></Field>
            <Field label={txt.workEmail[lang]}><Input name="email" type="email" required placeholder="you@company.com" className={inputCls} /></Field>
            <Field label={txt.company[lang]}><Input name="company" placeholder={txt.companyPh[lang]} className={inputCls} /></Field>
            <Field label={txt.website[lang]}><Input name="website" type="url" placeholder="https://" className={inputCls} /></Field>
            <Field label={txt.need[lang]}><Select name="need" options={needs} lang={lang} /></Field>
            <Field label={txt.budget[lang]}><Select name="budget" options={budgets} lang={lang} /></Field>
            <Field label={txt.project[lang]} full>
              <Textarea name="message" required placeholder={txt.projectPh[lang]} className="min-h-[150px] rounded-xl" />
            </Field>

            <div className="sm:col-span-2">
              <Button type="submit" disabled={state === "sending"} className="h-[52px] w-full rounded-xl text-base">
                {state === "sending" ? txt.sending[lang] : txt.send[lang]}
              </Button>
              {state === "ok" && (
                <p role="status" className="mt-4 font-medium text-brand">
                  {txt.ok[lang]}{" "}
                  <button type="button" onClick={() => go("home")} className="underline underline-offset-4">{txt.home[lang]}</button>
                </p>
              )}
              {state === "err" && <p role="alert" className="mt-4 font-medium text-red-500">{txt.err[lang]}</p>}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
