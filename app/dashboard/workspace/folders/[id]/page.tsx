import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { FileBrowser } from "@/components/workspace/file-browser";

export default async function FolderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await auth();
  const folder = await prisma.folder.findUnique({
    where: {
      id: params.id,
      userId: session?.user?.id,
    },
    include: {
      files: true,
    },
  });

  if (!folder) {
    notFound();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{folder.name}</h1>
        <FileBrowser folderId={folder.id} />
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold">Files</h2>
        <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-4">
          {folder.files.map((file) => (
            <div key={file.id} className="p-4 border rounded-lg">
              {file.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
