"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const orderStatuses = [
  { label: "Order Placed", completed: true },
  { label: "Payment Verification", completed: true },
  { label: "Processing", completed: false },
  { label: "Shipped", completed: false },
  { label: "Delivered", completed: false },
];

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderCode = searchParams.get("order") || "PT-XXXXXX";

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-text-primary mb-2">Order Confirmed!</h1>
      <p className="text-text-muted mb-1">Thank you for your order.</p>
      <p className="text-sm text-text-muted">
        Order Code: <span className="font-bold text-primary text-base">{orderCode}</span>
      </p>

      {/* Order Status Tracker */}
      <div className="bg-white rounded-card shadow-card p-6 mt-8 text-left">
        <h2 className="font-bold text-text-primary mb-6">Order Status</h2>
        <div className="space-y-4">
          {orderStatuses.map((status, index) => (
            <div key={status.label} className="flex items-center gap-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  status.completed
                    ? "bg-primary text-white"
                    : "bg-border text-text-muted"
                }`}
              >
                {status.completed ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-xs">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    status.completed ? "text-primary" : "text-text-muted"
                  }`}
                >
                  {status.label}
                </p>
              </div>
              {index === 1 && (
                <span className="text-xs bg-badge-best/20 text-badge-best px-2 py-0.5 rounded-full font-medium">
                  Pending
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-cream rounded-card p-6 mt-6 text-left">
        <p className="text-sm text-text-secondary">
          We&apos;ll verify your payment within <strong>2-4 hours</strong>. You&apos;ll receive a
          confirmation via SMS/WhatsApp once verified. Estimated delivery:{" "}
          <strong>2-5 business days</strong>.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
        <Button variant="primary" size="lg" href="/shop">
          Continue Shopping
        </Button>
        <Button
          variant="whatsapp"
          size="lg"
          href={`https://wa.me/233000000000?text=${encodeURIComponent(
            `Hi! I just placed order ${orderCode}. Can you confirm the status?`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Track via WhatsApp
        </Button>
      </div>

      <Link
        href="/"
        className="inline-block text-sm text-primary font-medium mt-6 hover:underline"
      >
        ← Back to Home
      </Link>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-text-muted">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
