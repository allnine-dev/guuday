import { NextRequest, NextResponse } from "next/server";
import { SubscriptionService, requireAuth } from "@/lib/subscription";

export async function GET(request: NextRequest) {
  try {
    const userId = await requireAuth();
    const { searchParams } = new URL(request.url);
    const feature = searchParams.get("feature");

    if (!feature) {
      return NextResponse.json(
        { error: "Feature parameter is required" },
        { status: 400 }
      );
    }

    // Validate feature name
    const validFeatures = [
      'resumes',
      'aiUsagePerMonth',
      'fileUploads',
      'businessPlans',
      'brandVoices',
      'marketingPlans'
    ];

    if (!validFeatures.includes(feature)) {
      return NextResponse.json(
        { error: "Invalid feature name" },
        { status: 400 }
      );
    }

    const access = await SubscriptionService.checkFeatureAccess(
      userId,
      feature as any
    );

    return NextResponse.json(access);
  } catch (error) {
    console.error("Check access error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to check access" },
      { status: 500 }
    );
  }
}
