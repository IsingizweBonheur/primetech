import type { ConditionGrade } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";

interface ConditionBadgeProps {
  grade: ConditionGrade;
  className?: string;
}

const gradeConfig: Record<ConditionGrade, { label: string; color: string; description: string }> = {
  New: {
    label: "Brand New",
    color: "bg-primary text-white",
    description: "Factory sealed, unused",
  },
  A: {
    label: "Grade A",
    color: "bg-primary-light text-white",
    description: "Like new, minimal signs of use",
  },
  B: {
    label: "Grade B",
    color: "bg-badge-best text-white",
    description: "Good condition, minor cosmetic wear",
  },
  C: {
    label: "Grade C",
    color: "bg-text-muted text-white",
    description: "Fair condition, visible cosmetic wear",
  },
};

export function ConditionBadge({ grade, className }: ConditionBadgeProps) {
  const config = gradeConfig[grade];

  return (
    <div className={cn("inline-flex items-center gap-2 mt-3", className)}>
      <span className={cn("px-3 py-1 text-xs font-bold rounded-full", config.color)}>
        {config.label}
      </span>
      <span className="text-xs text-text-muted">{config.description}</span>
    </div>
  );
}
