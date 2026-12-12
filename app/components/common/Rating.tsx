import { Star } from "lucide-react";
import { cn } from "@/app/lib/utils";

export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
      <span className="text-sm font-semibold text-choco-900">{value}</span>
      {count !== undefined && (
        <span className="text-sm text-choco-500">({count})</span>
      )}
    </div>
  );
}