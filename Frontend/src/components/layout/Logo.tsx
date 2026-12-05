import { COMPANY } from "@/content";

export function Logo() {
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 text-lg tracking-tight">
      <img src="/brand-logo.png" alt="" className="h-9 w-9 rounded-lg object-cover" />
      <span>
        <span className="font-light">{COMPANY.replace(/ Tech$/, "")}</span>{" "}
        <span className="font-extrabold">Tech</span>
      </span>
    </button>
  );
}
