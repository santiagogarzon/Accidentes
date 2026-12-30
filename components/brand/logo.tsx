import { clsx } from "clsx";

interface LogoMarkProps {
  /** "light": navy mark for light backgrounds. "dark": white mark for navy backgrounds. */
  tone?: "light" | "dark";
  className?: string;
  title?: string;
}

const NAVY = "#0B2545";
const ORANGE = "#F26B21";

/** GD shield monogram with the orange road line. */
export function LogoMark({ tone = "light", className, title }: LogoMarkProps) {
  const ink = tone === "dark" ? "#FFFFFF" : NAVY;
  const cut = tone === "dark" ? NAVY : "#FFFFFF";
  return (
    <svg
      viewBox="0 0 120 132"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M10 10 H110 V62 C110 96 86 116 60 126 C34 116 10 96 10 62 Z"
        fill={tone === "dark" ? NAVY : "none"}
        stroke={ink}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <g fill="none" stroke={ink} strokeWidth={9}>
        <path d="M49.5 44.5 A19 19 0 1 0 55.5 63 H42" />
        <path d="M72 42 V84 M72 42 H75 A21 21 0 0 1 75 84 H72" />
      </g>
      <path d="M56 132 C59 100 61 50 63 2" fill="none" stroke={cut} strokeWidth={10} />
      <path
        d="M56.5 128 C59 100 61 50 63 6"
        fill="none"
        stroke={ORANGE}
        strokeWidth={4}
        strokeDasharray="9 6"
      />
    </svg>
  );
}

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
  compact?: boolean;
}

/** Mark + wordmark, as on the brand board. */
export function Logo({ tone = "light", className, compact = false }: LogoProps) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <LogoMark tone={tone} className={compact ? "h-10 w-auto" : "h-12 w-auto"} />
      <span className="flex flex-col leading-none">
        <span
          className={clsx(
            "font-extrabold tracking-tight",
            compact ? "text-lg" : "text-xl",
            tone === "dark" ? "text-white" : "text-navy-600"
          )}
        >
          Gastón Durio
        </span>
        <span className="mt-1.5 h-0.5 w-full bg-brand-500" aria-hidden="true" />
        <span
          className={clsx(
            "mt-1.5 text-[11px] font-medium",
            tone === "dark" ? "text-sand-200" : "text-slate-600"
          )}
        >
          Abogado de accidentes de tránsito
        </span>
      </span>
    </span>
  );
}
