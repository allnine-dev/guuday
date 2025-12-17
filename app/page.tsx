import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOut } from "@/components/auth/sign-out";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Link from "next/link";
import {
  FileText,
  FolderOpen,
  Building2,
  CreditCard,
  Settings,
  User,
  PlusCircle,
  TrendingUp,
  Briefcase
} from "lucide-react";

export default async function Home() {
  const session = await getServerSession(authOptions);

  // If not authenticated, show landing page with sign-in option
  if (!session?.user) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <div className="text-2xl font-bold font-logo text-foreground">
            Guuday
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link
              href="/auth/signin"
              className="px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold font-logo text-foreground">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Guuday
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Your all-in-one platform for AI-powered resume building, business planning, and workspace management.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/auth/signin"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg hover:from-primary-700 hover:to-primary-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Get Started
              </Link>
              <Link
                href="/browse"
                className="text-sm text-primary-600 hover:text-primary-700 underline"
              >
                Browse as Guest
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard content for authenticated users
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Guuday Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/profile"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
              >
                <User className="h-5 w-5" />
                <span>{session.user.name}</span>
              </Link>
              <ThemeToggle />
              <SignOut />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {session.user.name?.split(" ")[0]}!
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            What would you like to do today?
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/dashboard/resume-ai"
            className="group p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Resume AI</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Create professional resumes with AI assistance
            </p>
          </Link>

          <Link
            href="/dashboard/workspace"
            className="group p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <FolderOpen className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Workspace</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Organize your career and business files
            </p>
          </Link>

          <Link
            href="/dashboard/business"
            className="group p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <Building2 className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Business</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Learn business fundamentals and planning
            </p>
          </Link>

          <Link
            href="/profile"
            className="group p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:border-primary-300 dark:hover:border-primary-600"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <User className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profile</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Manage your account and preferences
            </p>
          </Link>
        </div>

        {/* Recent Activity or Stats */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">Resumes Created</span>
                <span className="font-semibold text-gray-900 dark:text-white">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">Files Organized</span>
                <span className="font-semibold text-gray-900 dark:text-white">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">Business Plans</span>
                <span className="font-semibold text-gray-900 dark:text-white">0</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Getting Started
            </h3>
            <div className="space-y-3">
              <Link
                href="/dashboard/resume-ai"
                className="flex items-center space-x-3 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Create your first resume</span>
              </Link>
              <Link
                href="/dashboard/workspace"
                className="flex items-center space-x-3 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
              >
                <FolderOpen className="h-4 w-4" />
                <span>Set up your workspace</span>
              </Link>
              <Link
                href="/profile"
                className="flex items-center space-x-3 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
              >
                <User className="h-4 w-4" />
                <span>Complete your profile</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
