import { cn } from "@/app/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ title, subtitle, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", align === "center" ? "text-center" : "text-left", className)}>
      <h2 className="font-display text-4xl md:text-5xl text-choco-900 mb-4">{title}</h2>
      {subtitle && (
        <p className="text-choco-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}