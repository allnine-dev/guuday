import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiService } from "@/lib/ai";
import { AiFeature } from "@prisma/client";
import { z } from "zod";

const generateResumeSchema = z.object({
  personalInfo: z.object({
    fullName: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    location: z.string().optional(),
    linkedin: z.string().optional(),
    website: z.string().optional(),
  }),
  experience: z.array(z.object({
    company: z.string(),
    position: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    description: z.string(),
    achievements: z.array(z.string()).optional(),
  })),
  education: z.array(z.object({
    institution: z.string(),
    degree: z.string(),
    field: z.string().optional(),
    graduationDate: z.string().optional(),
    gpa: z.string().optional(),
  })),
  skills: z.array(z.string()),
  targetJob: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = generateResumeSchema.parse(body);

    // Check usage limits
    const usageLimit = await aiService.checkUsageLimit(
      session.user.id,
      AiFeature.RESUME_GENERATION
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

    // Generate resume content
    const resumeContent = await aiService.generateResume(validatedData);

    // Track usage
    await aiService.trackUsage(
      session.user.id,
      AiFeature.RESUME_GENERATION,
      resumeContent.length
    );

    return NextResponse.json({
      content: resumeContent,
      usage: {
        remaining: usageLimit.remaining - 1,
        limit: usageLimit.limit,
        resetDate: usageLimit.resetDate,
      },
    });
  } catch (error) {
    console.error("Resume generation error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}
