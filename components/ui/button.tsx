import { clsx } from "clsx";
import { ElementType, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  as?: ElementType;
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500 shadow-sm shadow-brand-500/20",
  secondary:
    "bg-white text-navy-600 border border-navy-200 hover:bg-navy-50 focus-visible:outline-navy-600",
  ghost: "text-navy-600 hover:bg-navy-50 focus-visible:outline-navy-600",
  white:
    "bg-white text-navy-600 hover:bg-slate-100 focus-visible:outline-white shadow-sm",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  as: Tag = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Tag
      className={clsx(
        "inline-flex items-center justify-center gap-2",
        "font-semibold rounded-xl",
        "transition-all duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
