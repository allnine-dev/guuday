import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  User,
  Settings,
  FileText,
  Briefcase,
  CreditCard,
  Shield,
  Bell,
  Edit3,
  Mail,
  Calendar,
  MapPin
} from "lucide-react";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                ← Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Profile
              </h1>
            </div>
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
                className="flex items-center space-x-3 px-4 py-2 text-gray-900 dark:text-white bg-primary-50 dark:bg-primary-900/20 rounded-lg"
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
              {/* Profile Header */}
              <div className="px-6 py-8 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name || "Profile"}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-12 w-12 text-primary-600 dark:text-primary-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {session.user.name || "User"}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 flex items-center mt-1">
                      <Mail className="h-4 w-4 mr-2" />
                      {session.user.email}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                      Member since {new Date().toLocaleDateString()}
                    </p>
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 border border-primary-200 dark:border-primary-700 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20">
                    <Edit3 className="h-4 w-4" />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>

              {/* Profile Stats */}
              <div className="px-6 py-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Account Overview
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <FileText className="h-8 w-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">0</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Resumes</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <Briefcase className="h-8 w-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">0</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Projects</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <Calendar className="h-8 w-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">0</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Days Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
