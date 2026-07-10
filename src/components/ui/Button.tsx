import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "nav";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  showArrow?: boolean;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variants: Record<Variant, string> = {
  primary:
    "bg-sunset text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(249,115,22,0.34)] focus-visible:outline-sunset",
  secondary:
    "border border-white/35 bg-white/10 text-white backdrop-blur-md hover:-translate-y-0.5 hover:bg-white/18 focus-visible:outline-white",
  nav: "border border-navy/10 bg-navy text-white hover:-translate-y-0.5 hover:bg-ocean focus-visible:outline-navy",
};

const baseClass =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold tracking-[-0.01em] transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60";

export function Button(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "primary",
    className,
    showArrow = true,
    ...rest
  } = props;

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <a className={cn(baseClass, variants[variant], className)} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button
      suppressHydrationWarning
      className={cn(baseClass, variants[variant], className)}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
