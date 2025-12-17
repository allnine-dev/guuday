import { NextResponse } from "next/server";
import { SubscriptionService, requireAuth } from "@/lib/subscription";

export async function GET() {
  try {
    const userId = await requireAuth();
    const { limits, usage, isPro } = await SubscriptionService.getUserSubscription(userId);

    // Map usage data to the expected format
    const usageData = {
      resumes: {
        current: usage.resumes,
        limit: limits.resumes,
      },
      files: {
        current: usage.files,
        limit: limits.fileUploads,
      },
      aiUsage: {
        current: usage.aiUsageThisMonth,
        limit: limits.aiUsagePerMonth,
      },
      businessPlans: {
        current: usage.businessPlans,
        limit: limits.businessPlans,
      },
      brandVoices: {
        current: 0, // TODO: Implement brand voice tracking
        limit: limits.brandVoices,
      },
      marketingPlans: {
        current: 0, // TODO: Implement marketing plan tracking
        limit: limits.marketingPlans,
      },
    };

    return NextResponse.json(usageData);
  } catch (error) {
    console.error("Usage fetch error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch usage" },
      { status: 500 }
    );
  }
}
