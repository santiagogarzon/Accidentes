import { ReactNode } from "react";

interface ContentBlockProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  background?: "white" | "slate";
  id?: string;
}

export function ContentBlock({
  title,
  subtitle,
  children,
  background = "white",
  id,
}: ContentBlockProps) {
  const bgClasses = {
    white: "bg-white",
    slate: "bg-slate-50",
  };

  return (
    <section id={id} className={`py-20 ${bgClasses[background]}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-4 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg text-slate-500 mb-10 leading-relaxed">{subtitle}</p>
        )}
        <div className="space-y-6 text-slate-600 leading-relaxed text-base">
          {children}
        </div>
      </div>
    </section>
  );
}

export function ContentHighlight({ children }: { children: ReactNode }) {
  return (
    <div className="bg-navy-50 border-l-4 border-navy-600 rounded-r-xl px-6 py-5 my-6">
      <div className="text-navy-700 text-sm leading-relaxed font-medium">
        {children}
      </div>
    </div>
  );
}

export function ContentCallout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-5 my-6">
      <p className="font-semibold text-emerald-700 mb-1 text-sm">{title}</p>
      <div className="text-emerald-800 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
