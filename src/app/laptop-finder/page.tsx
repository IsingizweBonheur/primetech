"use client";
import { useState, useMemo } from "react";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Product } from "@/lib/types/product";

interface QuizStep {
  question: string;
  options: { label: string; value: string; icon: string }[];
}

const quizSteps: QuizStep[] = [
  {
    question: "What will you primarily use this laptop for?",
    options: [
      { label: "Office & Business", value: "business", icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
      { label: "Gaming", value: "gaming", icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" },
      { label: "School & Studies", value: "school", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
      { label: "Creative Work", value: "creative", icon: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" },
    ],
  },
  {
    question: "What's your budget range?",
    options: [
      { label: "Under $500", value: "0-500", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
      { label: "$500 - $900", value: "500-900", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
      { label: "$900 - $1,500", value: "900-1500", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
      { label: "$1,500+", value: "1500-99999", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    ],
  },
  {
    question: "How important is portability?",
    options: [
      { label: "Very (13-14\")", value: "small", icon: "M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
      { label: "Moderate (15\")", value: "medium", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
      { label: "Not important (17\")", value: "large", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    ],
  },
  {
    question: "Do you prefer new or refurbished?",
    options: [
      { label: "Brand New only", value: "new", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" },
      { label: "Certified Grade A", value: "gradeA", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
      { label: "Best Value (any)", value: "any", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
    ],
  },
];

function filterByAnswers(allProducts: Product[], answers: Record<number, string>): Product[] {
  let result = [...allProducts];

  // Filter by use case (step 0)
  if (answers[0]) {
    switch (answers[0]) {
      case "business":
        result = result.filter(
          (p) => p.category === "business-laptops" || p.category === "ultrabooks"
        );
        break;
      case "gaming":
        result = result.filter((p) => p.category === "gaming-laptops");
        break;
      case "school":
        result = result.filter(
          (p) => (p.discountPrice ?? p.price) <= 800
        );
        break;
      case "creative":
        result = result.filter(
          (p) =>
            p.specs.ram.includes("16") || p.specs.ram.includes("32")
        );
        break;
    }
  }

  // Filter by budget (step 1)
  if (answers[1]) {
    const [min, max] = answers[1].split("-").map(Number);
    result = result.filter((p) => {
      const price = p.discountPrice ?? p.price;
      return price >= min && price <= max;
    });
  }

  // Filter by screen size (step 2)
  if (answers[2]) {
    switch (answers[2]) {
      case "small":
        result = result.filter(
          (p) => p.specs.screen.includes("13") || p.specs.screen.includes("14")
        );
        break;
      case "medium":
        result = result.filter((p) => p.specs.screen.includes("15"));
        break;
      case "large":
        result = result.filter((p) => p.specs.screen.includes("17"));
        break;
    }
  }

  // Filter by condition (step 3)
  if (answers[3]) {
    switch (answers[3]) {
      case "new":
        result = result.filter((p) => p.conditionGrade === "New");
        break;
      case "gradeA":
        result = result.filter(
          (p) => p.conditionGrade === "A" || p.conditionGrade === "New"
        );
        break;
      // "any" shows all
    }
  }

  return result;
}

export default function LaptopFinderPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const results = useMemo(
    () => filterByAnswers(products, answers),
    [answers]
  );

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers, [currentStep]: value };
    setAnswers(newAnswers);

    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (showResults) {
      setShowResults(false);
    } else if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Laptop Finder" }]}
      />

      {!showResults ? (
        <div className="text-center">
          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-10">
            <div className="flex items-center justify-between text-xs text-text-muted mb-2">
              <span>
                Step {currentStep + 1} of {quizSteps.length}
              </span>
              <span>{Math.round(((currentStep + 1) / quizSteps.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / quizSteps.length) * 100}%` }}
              />
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            {quizSteps[currentStep].question}
          </h1>
          <p className="text-text-muted mb-8">Select the option that best fits your needs.</p>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {quizSteps[currentStep].options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`flex items-center gap-4 p-5 border-2 rounded-card text-left transition-all hover:border-primary hover:bg-primary/5 ${
                  answers[currentStep] === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={option.icon} />
                  </svg>
                </div>
                <span className="font-medium text-text-primary">{option.label}</span>
              </button>
            ))}
          </div>

          {currentStep > 0 && (
            <button
              onClick={handleBack}
              className="mt-6 text-sm text-primary font-medium hover:underline"
            >
              ← Back to previous question
            </button>
          )}
        </div>
      ) : (
        <div>
          <div className="text-center mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
              Your Perfect Matches
            </h1>
            <p className="text-text-muted">
              Based on your preferences, we found{" "}
              <span className="font-bold text-primary">{results.length}</span> matching{" "}
              {results.length === 1 ? "laptop" : "laptops"}.
            </p>
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results.slice(0, 6)} columns={3} />
          ) : (
            <div className="text-center py-12 bg-white rounded-card shadow-card">
              <p className="text-text-muted mb-4">
                No exact matches found. Try broadening your criteria.
              </p>
              <Button variant="primary" onClick={handleRestart}>
                Start Over
              </Button>
            </div>
          )}

          <div className="flex justify-center gap-4 mt-10">
            <Button variant="outline" onClick={handleRestart}>
              Take Quiz Again
            </Button>
            <Button variant="primary" href="/shop">
              Browse All Products
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
