import type { ProductSpecs } from "@/lib/types/product";

interface SpecsTableProps {
  specs: ProductSpecs;
}

const specLabels: Record<keyof ProductSpecs, string> = {
  cpu: "Processor",
  ram: "Memory (RAM)",
  ssd: "Storage",
  screen: "Display",
  os: "Operating System",
  battery: "Battery Life",
};

const specIcons: Record<keyof ProductSpecs, string> = {
  cpu: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
  ram: "M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7c-2 0-3 1-3 3z",
  ssd: "M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7c-2 0-3 1-3 3z",
  screen: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  os: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
  battery: "M13 10V3L4 14h7v7l9-11h-7z",
};

export function SpecsTable({ specs }: SpecsTableProps) {
  const entries = Object.entries(specs) as [keyof ProductSpecs, string][];

  return (
    <div className="mt-10">
      <h2 className="text-lg font-bold text-text-primary mb-4">Specifications</h2>
      <div className="bg-white rounded-card shadow-card overflow-hidden">
        {entries.map(([key, value], index) => (
          <div
            key={key}
            className={`flex items-center gap-4 px-5 py-3.5 ${
              index % 2 === 0 ? "bg-white" : "bg-cream/50"
            }`}
          >
            <svg
              className="w-5 h-5 text-primary flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d={specIcons[key]}
              />
            </svg>
            <span className="text-sm text-text-muted w-32 flex-shrink-0">
              {specLabels[key]}
            </span>
            <span className="text-sm font-medium text-text-primary">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
