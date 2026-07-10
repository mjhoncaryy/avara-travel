import { cn } from "@/lib/utils";

export function SectionLabel({
  number,
  children,
  className,
}: {
  number: string;
  children: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-4 text-xs font-bold uppercase tracking-[0.22em] text-ocean",
        className,
      )}
    >
      <span className="text-sunset">{number}</span>
      <span className="mx-2 text-current/45">/</span>
      {children}
    </p>
  );
}
