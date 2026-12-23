import { studio } from "@/content/studio";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="h-6 w-auto" aria-hidden="true">
        <path d="M2 24V11L11 3l9 8v13zM20 24h10V12l-8-7-4 3.500" />
      </svg>
      <span className="font-display text-[1.45rem] font-semibold leading-none tracking-tight">{studio.name}</span>
    </span>
  );
}
