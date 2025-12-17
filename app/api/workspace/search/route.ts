import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const type = searchParams.get("type"); // 'files' | 'folders' | 'all'

    if (!query) {
      return NextResponse.json({ error: "Search query required" }, { status: 400 });
    }

    const results: any = {
      files: [],
      folders: [],
    };

    if (type === "files" || type === "all" || !type) {
      results.files = await prisma.file.findMany({
        where: {
          userId: session.user.id,
          OR: [
            { name: { contains: query } },
            { tags: { contains: query } },
            { summary: { contains: query } },
          ],
        },
        include: {
          folder: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          updatedAt: "desc",
        },
        take: 20,
      });
    }

    if (type === "folders" || type === "all" || !type) {
      results.folders = await prisma.folder.findMany({
        where: {
          userId: session.user.id,
          name: { contains: query },
        },
        orderBy: {
          updatedAt: "desc",
        },
        take: 20,
      });
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search" },
      { status: 500 }
    );
  }
}
