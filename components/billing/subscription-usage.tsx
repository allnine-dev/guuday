"use client";

import { useContext, useEffect, useState } from "react";
import { RevenueCatContext } from "@/lib/revenuecat";
import { 
  FileText, 
  Upload, 
  Zap, 
  Building, 
  Megaphone, 
  Target,
  TrendingUp,
  Crown
} from "lucide-react";

interface UsageData {
  resumes: { current: number; limit: number };
  files: { current: number; limit: number };
  aiUsage: { current: number; limit: number };
  businessPlans: { current: number; limit: number };
  brandVoices: { current: number; limit: number };
  marketingPlans: { current: number; limit: number };
}

export function SubscriptionUsage() {
  const context = useContext(RevenueCatContext);
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);

  if (!context) {
    throw new Error("SubscriptionUsage must be used within a RevenueCatProvider");
  }

  const { isPro } = context;

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const response = await fetch("/api/subscription/usage");
        if (response.ok) {
          const data = await response.json();
          setUsage(data);
        }
      } catch (error) {
        console.error("Error fetching usage data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsage();
  }, []);

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!usage) {
    return null;
  }

  const usageItems = [
    {
      name: "Resumes",
      icon: FileText,
      current: usage.resumes.current,
      limit: usage.resumes.limit,
      color: "blue",
    },
    {
      name: "File Uploads",
      icon: Upload,
      current: usage.files.current,
      limit: usage.files.limit,
      color: "green",
    },
    {
      name: "AI Requests",
      icon: Zap,
      current: usage.aiUsage.current,
      limit: usage.aiUsage.limit,
      color: "purple",
    },
    {
      name: "Business Plans",
      icon: Building,
      current: usage.businessPlans.current,
      limit: usage.businessPlans.limit,
      color: "indigo",
    },
    {
      name: "Brand Voices",
      icon: Megaphone,
      current: usage.brandVoices.current,
      limit: usage.brandVoices.limit,
      color: "pink",
    },
    {
      name: "Marketing Plans",
      icon: Target,
      current: usage.marketingPlans.current,
      limit: usage.marketingPlans.limit,
      color: "teal",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "text-blue-600 bg-blue-100",
      green: "text-green-600 bg-green-100",
      purple: "text-purple-600 bg-purple-100",
      indigo: "text-indigo-600 bg-indigo-100",
      pink: "text-pink-600 bg-pink-100",
      teal: "text-teal-600 bg-teal-100",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return "bg-red-500";
    if (percentage >= 75) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Usage Overview</h2>
        {isPro && (
          <div className="flex items-center text-purple-600">
            <Crown className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">Unlimited</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {usageItems.map((item) => {
          const Icon = item.icon;
          const isUnlimited = isPro && item.limit === -1;
          const percentage = isUnlimited ? 0 : (item.current / item.limit) * 100;
          
          return (
            <div key={item.name} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${getColorClasses(item.color)}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="ml-3 text-sm font-medium text-gray-900">
                    {item.name}
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {isUnlimited ? "∞" : `${item.current}/${item.limit}`}
                </span>
              </div>
              
              {!isUnlimited && (
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
