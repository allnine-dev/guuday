import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  User,
  Settings,
  FileText,
  Briefcase,
  Folder,
  File,
  Plus,
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  Download
} from "lucide-react";

export default async function MyWorkspacePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  // Mock workspace data - in a real app, this would come from your database
  const folders = [
    {
      id: 1,
      name: "Job Applications",
      fileCount: 12,
      lastModified: "2024-01-15",
      type: "folder"
    },
    {
      id: 2,
      name: "Certificates",
      fileCount: 5,
      lastModified: "2024-01-10",
      type: "folder"
    }
  ];

  const recentFiles = [
    {
      id: 1,
      name: "Cover Letter - Tech Company.pdf",
      size: "245 KB",
      lastModified: "2024-01-15",
      type: "pdf"
    },
    {
      id: 2,
      name: "Portfolio Screenshots.zip",
      size: "2.1 MB",
      lastModified: "2024-01-14",
      type: "zip"
    },
    {
      id: 3,
      name: "Interview Notes.docx",
      size: "89 KB",
      lastModified: "2024-01-12",
      type: "docx"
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
                My Workspace
              </h1>
            </div>
            <Link
              href="/dashboard/workspace"
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Upload Files</span>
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
                className="flex items-center space-x-3 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
              >
                <FileText className="h-5 w-5" />
                <span>My Resumes</span>
              </Link>
              <Link
                href="/profile/workspace"
                className="flex items-center space-x-3 px-4 py-2 text-gray-900 dark:text-white bg-primary-50 dark:bg-primary-900/20 rounded-lg"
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
          <div className="lg:col-span-3 space-y-6">
            {/* Workspace Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <Folder className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{folders.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Folders</div>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <File className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{recentFiles.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Files</div>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <Download className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">3.2 MB</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Storage Used</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Folders Section */}
            <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Folders
                </h3>
              </div>
              <div className="p-6">
                {folders.length === 0 ? (
                  <div className="text-center py-8">
                    <Folder className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-300">No folders yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {folders.map((folder) => (
                      <div key={folder.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <Folder className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">{folder.name}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{folder.fileCount} files</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Files Section */}
            <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Files
                </h3>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentFiles.map((file) => (
                  <div key={file.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <File className="h-6 w-6 text-gray-400" />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{file.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {file.size} • Modified {file.lastModified}
                          </p>
                        </div>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
