import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiService } from "@/lib/ai";
import { AiFeature } from "@prisma/client";
import { z } from "zod";

const generateCoverLetterSchema = z.object({
  resumeContent: z.string(),
  jobDescription: z.string(),
  companyName: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { resumeContent, jobDescription, companyName } = generateCoverLetterSchema.parse(body);

    // Check usage limits
    const usageLimit = await aiService.checkUsageLimit(
      session.user.id,
      AiFeature.COVER_LETTER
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

    // Generate cover letter
    const coverLetter = await aiService.generateCoverLetter(
      resumeContent,
      jobDescription,
      companyName
    );

    // Track usage
    await aiService.trackUsage(
      session.user.id,
      AiFeature.COVER_LETTER,
      coverLetter.length
    );

    return NextResponse.json({
      content: coverLetter,
      usage: {
        remaining: usageLimit.remaining - 1,
        limit: usageLimit.limit,
        resetDate: usageLimit.resetDate,
      },
    });
  } catch (error) {
    console.error("Cover letter generation error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate cover letter" },
      { status: 500 }
    );
  }
}
