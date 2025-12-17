"use client";

import { useContext, useEffect, useState } from "react";
import { RevenueCatContext } from "@/lib/revenuecat";
import { Crown, Lock, Zap } from "lucide-react";
import Link from "next/link";

interface FeatureUsage {
  canUse: boolean;
  limit: number;
  current: number;
  remaining: number;
}

interface FeatureGateProps {
  feature: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showUsage?: boolean;
}

export function FeatureGate({ 
  feature, 
  children, 
  fallback, 
  showUsage = false 
}: FeatureGateProps) {
  const context = useContext(RevenueCatContext);
  const [usage, setUsage] = useState<FeatureUsage | null>(null);
  const [loading, setLoading] = useState(true);

  if (!context) {
    throw new Error("FeatureGate must be used within a RevenueCatProvider");
  }

  const { isPro } = context;

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const response = await fetch(`/api/subscription/check-access?feature=${feature}`);
        if (response.ok) {
          const data = await response.json();
          setUsage(data);
        }
      } catch (error) {
        console.error("Error checking feature access:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAccess();
  }, [feature]);

  if (loading) {
    return (
      <div className="animate-pulse bg-gray-200 rounded-lg h-32 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!usage?.canUse) {
    return fallback || (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-3">
            <Crown className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Upgrade to Pro
          </h3>
          <p className="text-gray-600 mb-4">
            {usage?.limit === 0 
              ? "This feature is only available for Pro users."
              : `You've reached your limit of ${usage?.limit} ${feature}. Upgrade to Pro for unlimited access.`
            }
          </p>
          <Link
            href="/dashboard/billing"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 border border-transparent rounded-md shadow-sm hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <Zap className="w-4 h-4 mr-2" />
            Upgrade Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {showUsage && usage && !isPro && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Lock className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-sm text-yellow-800">
                {usage.remaining} of {usage.limit} {feature} remaining
              </span>
            </div>
            {usage.remaining <= 1 && (
              <Link
                href="/dashboard/billing"
                className="text-sm text-yellow-800 hover:text-yellow-900 underline"
              >
                Upgrade
              </Link>
            )}
          </div>
          <div className="mt-2 w-full bg-yellow-200 rounded-full h-2">
            <div
              className="bg-yellow-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((usage.current / usage.limit) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

interface ProBadgeProps {
  className?: string;
}

export function ProBadge({ className = "" }: ProBadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded-full ${className}`}>
      <Crown className="w-3 h-3 mr-1" />
      Pro
    </span>
  );
}

interface UpgradePromptProps {
  feature: string;
  description: string;
  className?: string;
}

export function UpgradePrompt({ feature, description, className = "" }: UpgradePromptProps) {
  return (
    <div className={`bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 text-white ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold mb-1">Unlock {feature}</h4>
          <p className="text-sm text-purple-100">{description}</p>
        </div>
        <Link
          href="/dashboard/billing"
          className="bg-white text-purple-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-50 transition-colors"
        >
          Upgrade
        </Link>
      </div>
    </div>
  );
}
