"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import type { ShippingAddress, PaymentMethod } from "@/lib/types/order";

const steps = ["Shipping", "Payment", "Review"];

const regions = [
  "Kigali",
  "Northern Province",
  "Southern Province",
  "Eastern Province",
  "Western Province",
];

const paymentMethods: { value: PaymentMethod; label: string; number: string }[] = [
  { value: "momo_mtn", label: "MTN Mobile Money", number: "078 000 0000" },
  { value: "momo_vodafone", label: "Airtel Money", number: "073 000 0000" },
  { value: "momo_airteltigo", label: "Tigo Cash", number: "072 000 0000" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { state, clearCart } = useCart();
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);

  const [shipping, setShipping] = useState<ShippingAddress>({
    fullName: "",
    phone: "",
    region: "",
    city: "",
    address: "",
    landmark: "",
  });

  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | "">("");
  const [transactionId, setTransactionId] = useState("");

  const deliveryFee = state.totalPrice > 500 ? 0 : 15;
  const grandTotal = state.totalPrice + deliveryFee;

  if (state.items.length === 0) {
    router.push("/cart");
    return null;
  }

  const canProceedToPayment =
    shipping.fullName && shipping.phone && shipping.region && shipping.city && shipping.address;

  const canProceedToReview = selectedPayment && transactionId;

  const handlePlaceOrder = () => {
    const orderCode = `PT-${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    addToast("Order placed successfully!");
    router.push(`/order-success?order=${orderCode}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-4 mt-4 mb-10">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index <= currentStep
                  ? "bg-primary text-white"
                  : "bg-border text-text-muted"
              }`}
            >
              {index < currentStep ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                index + 1
              )}
            </div>
            <span
              className={`text-sm font-medium hidden sm:block ${
                index <= currentStep ? "text-primary" : "text-text-muted"
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-0.5 ${
                  index < currentStep ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {currentStep === 0 && (
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-lg font-bold mb-6">Shipping Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={shipping.fullName}
                    onChange={(e) =>
                      setShipping({ ...shipping, fullName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={shipping.phone}
                    onChange={(e) =>
                      setShipping({ ...shipping, phone: e.target.value })
                    }
                    className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="+250 780 000 000"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Region *
                    </label>
                    <select
                      value={shipping.region}
                      onChange={(e) =>
                        setShipping({ ...shipping, region: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                    >
                      <option value="">Select region</option>
                      {regions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={shipping.city}
                      onChange={(e) =>
                        setShipping({ ...shipping, city: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Kigali"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={shipping.address}
                    onChange={(e) =>
                      setShipping({ ...shipping, address: e.target.value })
                    }
                    className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="KG 123 Street"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Landmark (optional)
                  </label>
                  <input
                    type="text"
                    value={shipping.landmark || ""}
                    onChange={(e) =>
                      setShipping({ ...shipping, landmark: e.target.value })
                    }
                    className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Near the market"
                  />
                </div>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="w-full mt-6"
                onClick={() => setCurrentStep(1)}
                disabled={!canProceedToPayment}
              >
                Continue to Payment
              </Button>
            </div>
          )}

          {/* Step 2: Payment */}
          {currentStep === 1 && (
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-lg font-bold mb-6">Payment Method</h2>

              <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => (
                  <label
                    key={method.value}
                    className={`flex items-center gap-4 p-4 border rounded-card cursor-pointer transition-all ${
                      selectedPayment === method.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={selectedPayment === method.value}
                      onChange={(e) => setSelectedPayment(e.target.value as PaymentMethod)}
                      className="w-4 h-4 text-primary"
                    />
                    <div>
                      <p className="text-sm font-medium text-text-primary">{method.label}</p>
                    </div>
                  </label>
                ))}
              </div>

              {selectedPayment && (
                <div className="bg-cream rounded-card p-6 mb-6">
                  <h3 className="font-medium text-text-primary mb-3">
                    Send payment to complete your order
                  </h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-text-secondary">
                      Amount:{" "}
                      <span className="font-bold text-primary text-lg">
                        {formatPrice(grandTotal)}
                      </span>
                    </p>
                    <p className="text-sm text-text-secondary">
                      Send to:{" "}
                      <span className="font-bold text-text-primary text-lg">
                        {paymentMethods.find((m) => m.value === selectedPayment)?.number}
                      </span>
                    </p>
                    <p className="text-sm text-text-secondary">
                      Account Name:{" "}
                      <span className="font-medium">PrimeTech Hub</span>
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Transaction ID *
                    </label>
                    <input
                      type="text"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full px-4 py-2.5 border border-border rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                      placeholder="Enter your MoMo transaction ID"
                    />
                    <p className="text-xs text-text-muted mt-1">
                      You&apos;ll receive an SMS with the transaction ID after sending payment.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setCurrentStep(0)}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={() => setCurrentStep(2)}
                  disabled={!canProceedToReview}
                >
                  Review Order
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Shipping Summary */}
              <div className="bg-white rounded-card shadow-card p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-text-primary">Shipping Address</h3>
                  <button
                    onClick={() => setCurrentStep(0)}
                    className="text-xs text-primary font-medium hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-sm text-text-secondary">{shipping.fullName}</p>
                <p className="text-sm text-text-secondary">{shipping.phone}</p>
                <p className="text-sm text-text-secondary">
                  {shipping.address}, {shipping.city}, {shipping.region}
                </p>
                {shipping.landmark && (
                  <p className="text-sm text-text-muted">Near: {shipping.landmark}</p>
                )}
              </div>

              {/* Payment Summary */}
              <div className="bg-white rounded-card shadow-card p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-text-primary">Payment</h3>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-xs text-primary font-medium hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-sm text-text-secondary">
                  {paymentMethods.find((m) => m.value === selectedPayment)?.label}
                </p>
                <p className="text-sm text-text-secondary">
                  Transaction ID: <span className="font-medium">{transactionId}</span>
                </p>
              </div>

              {/* Order Items */}
              <div className="bg-white rounded-card shadow-card p-6">
                <h3 className="font-bold text-text-primary mb-4">Order Items</h3>
                <div className="space-y-3">
                  {state.items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-text-secondary">
                        {item.product.name.split(" - ")[0]} x{item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(
                          (item.product.discountPrice ?? item.product.price) * item.quantity
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setCurrentStep(1)}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={handlePlaceOrder}
                >
                  Place Order — {formatPrice(grandTotal)}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-card shadow-card p-6 sticky top-24">
            <h3 className="text-lg font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex justify-between">
                  <span className="text-text-muted truncate mr-2">
                    {item.product.name.split(" - ")[0]} x{item.quantity}
                  </span>
                  <span className="font-medium flex-shrink-0">
                    {formatPrice(
                      (item.product.discountPrice ?? item.product.price) * item.quantity
                    )}
                  </span>
                </div>
              ))}
              <div className="border-t border-border pt-2 mt-2 flex justify-between">
                <span className="text-text-muted">Subtotal</span>
                <span className="font-medium">{formatPrice(state.totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Delivery</span>
                <span className="font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary text-lg">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
