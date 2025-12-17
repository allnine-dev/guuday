import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import { AiFeature } from "@prisma/client";
import { readFile } from "fs/promises";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const file = await prisma.file.findUnique({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    });

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // Check usage limits
    const usageLimit = await aiService.checkUsageLimit(
      session.user.id,
      AiFeature.FILE_SUMMARY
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

    // Read file content
    let content = "";
    try {
      if (file.type === "text/plain" || file.type === "text/csv") {
        content = await readFile(file.path, "utf-8");
      } else if (file.type === "application/pdf") {
        // TODO: Implement PDF text extraction
        throw new Error("PDF text extraction not yet implemented");
      } else if (
        file.type === "application/msword" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        // TODO: Implement Word document text extraction
        throw new Error("Word document text extraction not yet implemented");
      } else {
        throw new Error("File type not supported for summarization");
      }
    } catch (error) {
      return NextResponse.json(
        { error: "Could not read file content" },
        { status: 400 }
      );
    }

    if (content.length === 0) {
      return NextResponse.json(
        { error: "File appears to be empty" },
        { status: 400 }
      );
    }

    // Generate summary
    const summary = await aiService.summarizeFile(content, file.name);

    // Update file with summary
    await prisma.file.update({
      where: { id: file.id },
      data: { summary },
    });

    // Track usage
    await aiService.trackUsage(
      session.user.id,
      AiFeature.FILE_SUMMARY,
      summary.length
    );

    return NextResponse.json({
      summary,
      usage: {
        remaining: usageLimit.remaining - 1,
        limit: usageLimit.limit,
        resetDate: usageLimit.resetDate,
      },
    });
  } catch (error) {
    console.error("File summarization error:", error);
    return NextResponse.json(
      { error: "Failed to summarize file" },
      { status: 500 }
    );
  }
}
