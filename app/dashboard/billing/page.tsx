"use client";

import { RevenueCatContext } from "@/lib/revenuecat";
import { useContext, useEffect, useState } from "react";
import {
  Purchases,
  Offering,
  Package,
} from "@revenuecat/purchases-js";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PricingCard } from "@/components/billing/pricing-card";
import { SubscriptionUsage } from "@/components/billing/subscription-usage";
import { Crown, Check, Zap } from "lucide-react";

export default function BillingPage() {
  const context = useContext(RevenueCatContext);
  const [offering, setOffering] = useState<Offering | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  if (!context) {
    throw new Error("BillingPage must be used within a RevenueCatProvider");
  }

  const { isPro, refreshCustomerInfo } = context;

  useEffect(() => {
    const getOfferings = async () => {
      setIsLoading(true);
      try {
        const { current } = await Purchases.getSharedInstance().getOfferings();
        setOffering(current);
      } catch (error) {
        toast.error("Could not fetch subscription plans.");
        console.error("Error fetching offerings:", error);
      }
      setIsLoading(false);
    };
    getOfferings();
  }, []);

  const handlePurchase = async (pack: Package) => {
    setIsLoading(true);
    try {
      const { customerInfo } = await Purchases.getSharedInstance().purchase({
        rcPackage: pack,
      });
      if (customerInfo.entitlements.active["Guuday Premium"]) {
        toast.success("Congratulations! You are now a Pro user.");
        // Refresh customer info in the context
        await refreshCustomerInfo();
        router.refresh();
      }
    } catch (error) {
      toast.error("Something went wrong with your purchase.");
      console.error("Error making purchase:", error);
    }
    setIsLoading(false);
  };

  const handleManageSubscription = async () => {
    setIsLoading(true);
    try {
      const { managementURL } = await Purchases.getSharedInstance().getCustomerInfo();
      if (managementURL) {
        window.location.href = managementURL;
      } else {
        toast.error("Could not open customer portal.");
      }
    } catch (error) {
      toast.error("Could not open customer portal.");
      console.error("Error opening customer portal:", error);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          🌤️ Subscription & Billing
        </h1>
        <div className="flex items-center justify-center space-x-2">
          <span className="text-lg text-gray-600">Current Plan:</span>
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            isPro
              ? 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700'
              : 'bg-gray-100 text-gray-700'
          }`}>
            {isPro && <Crown className="w-4 h-4 mr-1" />}
            {isPro ? "Pro" : "Free"}
          </div>
        </div>
      </div>

      {/* Usage Overview */}
      <SubscriptionUsage />

      {isPro ? (
        <div className="space-y-6">
          {/* Pro Benefits */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Crown className="w-6 h-6 text-purple-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Pro Benefits</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Unlimited resumes",
                "Unlimited AI usage",
                "Unlimited file uploads",
                "Advanced business tools",
                "Priority support",
                "Early access to new features"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <Check className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subscription Management */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Manage Subscription
            </h3>
            <p className="text-gray-600 mb-4">
              Manage your billing, view invoices, or cancel your subscription.
            </p>
            <button
              onClick={handleManageSubscription}
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 disabled:opacity-50"
            >
              {isLoading ? "Loading..." : "Manage Subscription"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Free Plan Limitations */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              Free Plan Limitations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-yellow-700">
              <div>• 3 resumes maximum</div>
              <div>• 10 AI requests per month</div>
              <div>• 5 file uploads maximum</div>
              <div>• 1 business plan</div>
              <div>• 1 brand voice guide</div>
              <div>• 1 marketing plan</div>
            </div>
          </div>

          {/* Pricing Plans */}
          <div>
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Upgrade to Pro
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              {offering?.availablePackages.map((pack) => (
                <PricingCard
                  key={pack.identifier}
                  pack={pack}
                  onPurchase={handlePurchase}
                  isLoading={isLoading}
                />
              ))}
            </div>
          </div>

          {/* Loading State */}
          {isLoading && !offering && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              <div className="h-96 w-full bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-96 w-full bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-96 w-full bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
