import { cn } from "@/lib/utils/cn";
import type { BadgeType } from "@/lib/types/product";

interface BadgeProps {
  type: BadgeType;
  className?: string;
}

const badgeStyles: Record<BadgeType, string> = {
  Promotion: "bg-badge-promo text-white",
  New: "bg-badge-new text-white",
  Bestseller: "bg-badge-best text-white",
  "Customer Favorite": "bg-primary-light text-white",
};

export function Badge({ type, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 text-xs font-medium rounded-badge",
        badgeStyles[type],
        className
      )}
    >
      {type}
    </span>
  );
}
