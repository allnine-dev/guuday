import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  User,
  Settings,
  FileText,
  Briefcase,
  Plus,
  Download,
  Edit3,
  Trash2,
  Eye,
  Calendar,
  Star
} from "lucide-react";

export default async function MyResumesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  // Mock resume data - in a real app, this would come from your database
  const resumes = [
    {
      id: 1,
      title: "Software Engineer Resume",
      lastModified: "2024-01-15",
      status: "Complete",
      downloads: 5,
      isFavorite: true
    },
    {
      id: 2,
      title: "Product Manager Resume",
      lastModified: "2024-01-10",
      status: "Draft",
      downloads: 2,
      isFavorite: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/profile"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                ← Back to Profile
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                My Resumes
              </h1>
            </div>
            <Link
              href="/dashboard/resume-ai"
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Resume</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              <Link
                href="/profile"
                className="flex items-center space-x-3 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
              >
                <User className="h-5 w-5" />
                <span>Profile</span>
              </Link>
              <Link
                href="/profile/resumes"
                className="flex items-center space-x-3 px-4 py-2 text-gray-900 dark:text-white bg-primary-50 dark:bg-primary-900/20 rounded-lg"
              >
                <FileText className="h-5 w-5" />
                <span>My Resumes</span>
              </Link>
              <Link
                href="/profile/workspace"
                className="flex items-center space-x-3 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
              >
                <Briefcase className="h-5 w-5" />
                <span>My Workspace</span>
              </Link>
              <Link
                href="/profile/settings"
                className="flex items-center space-x-3 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Your Resumes ({resumes.length})
                  </h2>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Last updated: {new Date().toLocaleDateString()}
                  </div>
                </div>
              </div>

              {resumes.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No resumes yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Get started by creating your first professional resume with AI assistance.
                  </p>
                  <Link
                    href="/dashboard/resume-ai"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Create Your First Resume</span>
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {resumes.map((resume) => (
                    <div key={resume.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                            <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                {resume.title}
                              </h3>
                              {resume.isFavorite && (
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              )}
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                Modified {resume.lastModified}
                              </span>
                              <span className="flex items-center">
                                <Download className="h-4 w-4 mr-1" />
                                {resume.downloads} downloads
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                resume.status === 'Complete' 
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                              }`}>
                                {resume.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <Download className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
