import type { TestedChecklist as TestedChecklistType } from "@/lib/types/product";

interface TestedChecklistProps {
  tested: TestedChecklistType;
}

const checklistLabels: Record<keyof TestedChecklistType, string> = {
  battery: "Battery Health",
  keyboard: "Keyboard",
  screen: "Screen Quality",
  ports: "All Ports",
  speakers: "Speakers & Audio",
};

export function TestedChecklist({ tested }: TestedChecklistProps) {
  const entries = Object.entries(tested) as [keyof TestedChecklistType, boolean][];

  return (
    <div className="mt-8">
      <h2 className="text-lg font-bold text-text-primary mb-4">Tested & Verified</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {entries.map(([key, passed]) => (
          <div
            key={key}
            className={`flex flex-col items-center gap-2 p-4 rounded-card border text-center ${
              passed
                ? "bg-primary/5 border-primary/20"
                : "bg-cream border-border"
            }`}
          >
            {passed ? (
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <span className={`text-xs font-medium ${passed ? "text-primary" : "text-text-muted"}`}>
              {checklistLabels[key]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
