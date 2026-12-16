import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "link" | "link-light";

const STYLES: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-white hover:bg-brand-800 px-5 py-3 rounded-md shadow-[inset_0_-2px_0_rgb(0_0_0/0.15)]",
  secondary:
    "border border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white px-5 py-3 rounded-md",
  light: "bg-white text-navy-900 hover:bg-navy-50 px-5 py-3 rounded-md",
  "outline-light":
    "border border-white/50 text-white hover:bg-white hover:text-navy-900 px-5 py-3 rounded-md",
  link: "text-brand-700 hover:text-brand-800 underline-offset-4 hover:underline",
  "link-light": "text-brand-300 hover:text-white underline-offset-4 hover:underline",
};

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}

/** Every call to action on the site: internal links, tel:, mailto: and WhatsApp. */
export function ButtonLink({
  to,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  external,
}: ButtonLinkProps) {
  const classes = `group inline-flex items-center justify-center gap-2 font-display text-[0.9375rem] font-semibold transition-colors duration-200 ${STYLES[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(to);
  if (isExternal) {
    const newTab = to.startsWith("http");
    return (
      <a
        href={to}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={classes} prefetch="intent">
      {content}
    </Link>
  );
}
