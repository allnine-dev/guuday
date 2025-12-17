import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiService } from "@/lib/ai";
import { AiFeature } from "@prisma/client";
import { z } from "zod";

const generateBrandVoiceSchema = z.object({
  businessDescription: z.string(),
  targetAudience: z.string(),
  values: z.array(z.string()),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { businessDescription, targetAudience, values } = generateBrandVoiceSchema.parse(body);

    // Check usage limits
    const usageLimit = await aiService.checkUsageLimit(
      session.user.id,
      AiFeature.BRAND_VOICE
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

    // Generate brand voice guide
    const brandVoice = await aiService.generateBrandVoice(
      businessDescription,
      targetAudience,
      values
    );

    // Track usage
    await aiService.trackUsage(
      session.user.id,
      AiFeature.BRAND_VOICE,
      brandVoice.length
    );

    return NextResponse.json({
      content: brandVoice,
      usage: {
        remaining: usageLimit.remaining - 1,
        limit: usageLimit.limit,
        resetDate: usageLimit.resetDate,
      },
    });
  } catch (error) {
    console.error("Brand voice generation error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate brand voice guide" },
      { status: 500 }
    );
  }
}
