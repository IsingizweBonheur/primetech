import { cn } from "@/lib/utils/cn";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  showValue = false,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: maxRating }, (_, i) => {
        const fillPercent = Math.min(Math.max(rating - i, 0), 1) * 100;
        return (
          <svg
            key={i}
            className={cn(sizeMap[size], "text-badge-best")}
            viewBox="0 0 20 20"
          >
            <defs>
              <linearGradient id={`star-fill-${i}-${rating}`}>
                <stop offset={`${fillPercent}%`} stopColor="currentColor" />
                <stop offset={`${fillPercent}%`} stopColor="#E5E5E5" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#star-fill-${i}-${rating})`}
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        );
      })}
      {showValue && (
        <span className="ml-1 text-sm font-medium text-text-secondary">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
