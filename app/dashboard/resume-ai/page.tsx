import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ResumeForm } from "@/components/resume/resume-form";
import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function ResumeAiPage() {
  const session = await auth();
  const resumes = await prisma.resume.findMany({
    where: {
      userId: session?.user?.id,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resume AI</h1>
          <p className="mt-1 text-gray-600">Create professional resumes with AI assistance</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Resume List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Your Resumes</h2>
                  <p className="text-sm text-gray-600 mt-1">Manage your resume versions</p>
                </div>
                <Link
                  href="/profile/resumes"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  View All
                </Link>
              </div>
            </div>

            <div className="p-6">
              {resumes.length > 0 ? (
                <div className="space-y-3">
                  {resumes.map((resume) => (
                    <Link
                      key={resume.id}
                      href={`/dashboard/resume-ai/${resume.id}`}
                      className="group block p-4 border border-gray-200 rounded-lg hover:border-indigo-300 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <FileText className="h-5 w-5 text-gray-400 group-hover:text-indigo-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 truncate">
                            {resume.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Updated {formatDate(resume.updatedAt)}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="mx-auto h-12 w-12 text-gray-300" />
                  <h3 className="mt-4 text-sm font-medium text-gray-900">No resumes yet</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Create your first resume to get started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <Plus className="h-5 w-5 text-indigo-600" />
                <h2 className="text-lg font-semibold text-gray-900">Create New Resume</h2>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Fill out the form below and let AI help you create a professional resume
              </p>
            </div>

            <div className="p-6">
              <ResumeForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
