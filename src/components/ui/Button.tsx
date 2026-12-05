import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white border border-brand hover:bg-brand-hover hover:border-brand-hover active:scale-[0.99]",
  secondary:
    "bg-surface text-ink-primary border border-[var(--border-hairline)] hover:border-brand/60 hover:bg-surface-elevated active:scale-[0.99]",
  ghost:
    "bg-transparent text-ink-primary border-b border-[var(--border-hairline)] hover:border-brand hover:text-brand-accent px-0 rounded-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-xs sm:text-sm",
  lg: "min-h-13 px-7 py-3.5 text-sm sm:text-base",
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string
) {
  return cn(
    "group inline-flex items-center justify-center gap-3 font-sans font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:pointer-events-none disabled:opacity-45 cursor-pointer select-none",
    variant !== "ghost" && sizeStyles[size],
    variant === "ghost" && "py-2 text-xs sm:text-sm",
    variantStyles[variant],
    className
  );
}

type ActionButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

export function ActionButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  type = "button",
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
}

type ActionLinkProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export function ActionLink({
  children,
  href,
  variant = "primary",
  size = "md",
  icon,
  external = false,
  className,
  ...props
}: ActionLinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        <span>{children}</span>
        {icon && (
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </Link>
  );
}