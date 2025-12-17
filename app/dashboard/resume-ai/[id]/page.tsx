import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { ResumeViewer } from "@/components/resume/resume-viewer";

export default async function ResumeDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await auth();
  const resume = await prisma.resume.findUnique({
    where: {
      id: params.id,
      userId: session?.user?.id,
    },
  });

  if (!resume) {
    notFound();
  }

  return <ResumeViewer resume={resume} />;
}
