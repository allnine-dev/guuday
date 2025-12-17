"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { writeFile } from "fs/promises";
import { join } from "path";
import { checkFeatureAccess } from "@/lib/subscription";

export async function uploadFile(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  // Check file upload limits
  const access = await checkFeatureAccess('fileUploads');
  if (!access.canUse) {
    throw new Error(`Free tier limited to ${access.limit} file uploads. Upgrade to Pro for unlimited uploads.`);
  }

  const file = formData.get("file") as File;
  if (!file) {
    throw new Error("No file provided");
  }

  const folderId = formData.get("folderId") as string | undefined;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filePath = join(process.cwd(), "uploads", file.name);
  await writeFile(filePath, buffer);

  await prisma.file.create({
    data: {
      name: file.name,
      type: file.type,
      path: filePath,
      size: file.size,
      userId: session.user.id,
      folderId: folderId,
    },
  });

  if (folderId) {
    revalidatePath(`/dashboard/workspace/folders/${folderId}`);
  } else {
    revalidatePath("/dashboard/workspace");
  }
}

export async function createFolder(folderName: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  await prisma.folder.create({
    data: {
      name: folderName,
      userId: session.user.id,
    },
  });

  revalidatePath("/dashboard/workspace");
}
