"use client";

import { Package } from "@revenuecat/purchases-js";
import { Check } from "lucide-react";

type PricingCardProps = {
  pack: Package;
  onPurchase: (pack: Package) => void;
  isLoading: boolean;
};

export function PricingCard({
  pack,
  onPurchase,
  isLoading,
}: PricingCardProps) {
  const product = pack.webBillingProduct;

  const features =
    product.identifier === "monthly" || product.identifier === "yearly"
      ? [
          "Unlimited resumes",
          "Advanced AI tools",
          "Business toolkit",
        ]
      : ["One-time purchase", "All Pro features for life"];

  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm">
      <h3 className="text-2xl font-bold">{product.displayName || product.title}</h3>
      <p className="mt-2 text-4xl font-bold">${product.price?.amount} {product.price?.currency}</p>
      <ul className="mt-6 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-center space-x-2">
            <Check className="w-5 h-5 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={() => onPurchase(pack)}
        disabled={isLoading}
        className="w-full mt-8 px-4 py-2 font-bold text-white bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
      >
        {isLoading ? "Purchasing..." : "Get Started"}
      </button>
    </div>
  );
}
