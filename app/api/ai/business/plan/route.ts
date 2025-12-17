import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiService } from "@/lib/ai";
import { AiFeature } from "@prisma/client";
import { z } from "zod";

const generateBusinessPlanSchema = z.object({
  businessIdea: z.string(),
  industry: z.string(),
  targetMarket: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { businessIdea, industry, targetMarket } = generateBusinessPlanSchema.parse(body);

    // Check usage limits
    const usageLimit = await aiService.checkUsageLimit(
      session.user.id,
      AiFeature.BUSINESS_PLAN
    );

    if (!usageLimit.canUse) {
      return NextResponse.json(
        {
          error: "Usage limit exceeded",
          limit: usageLimit.limit,
          remaining: usageLimit.remaining,
          resetDate: usageLimit.resetDate,
        },
        { status: 429 }
      );
    }

    // Generate business plan
    const businessPlan = await aiService.generateBusinessPlan(
      businessIdea,
      industry,
      targetMarket
    );

    // Track usage
    await aiService.trackUsage(
      session.user.id,
      AiFeature.BUSINESS_PLAN,
      businessPlan.length
    );

    return NextResponse.json({
      content: businessPlan,
      usage: {
        remaining: usageLimit.remaining - 1,
        limit: usageLimit.limit,
        resetDate: usageLimit.resetDate,
      },
    });
  } catch (error) {
    console.error("Business plan generation error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate business plan" },
      { status: 500 }
    );
  }
}
