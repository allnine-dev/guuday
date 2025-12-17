import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { WorkspaceClient } from "@/components/workspace/workspace-client";

export default async function WorkspacePage() {
  const session = await auth();
  const folders = await prisma.folder.findMany({
    where: {
      userId: session?.user?.id,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
  const files = await prisma.file.findMany({
    where: {
      userId: session?.user?.id,
      folderId: null,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return <WorkspaceClient initialFolders={folders} initialFiles={files} />;
}

