import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

interface AuthErrorPageProps {
  searchParams: {
    error?: string;
  };
}

export default function AuthErrorPage({ searchParams }: AuthErrorPageProps) {
  const { error } = searchParams;

  const getErrorMessage = (error?: string) => {
    switch (error) {
      case "Configuration":
        return {
          title: "Server Configuration Error",
          description: "There is a problem with the server configuration. Please contact support.",
        };
      case "AccessDenied":
        return {
          title: "Access Denied",
          description: "You do not have permission to sign in with this account.",
        };
      case "Verification":
        return {
          title: "Verification Error",
          description: "The verification token has expired or has already been used.",
        };
      case "Default":
      default:
        return {
          title: "Authentication Error",
          description: "An error occurred during authentication. Please try again.",
        };
    }
  };

  const errorInfo = getErrorMessage(error);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Link href="/" className="text-2xl font-bold font-logo text-foreground">
          Guuday
        </Link>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
            {/* Error Icon */}
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/20 mb-6">
              <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>

            {/* Error Message */}
            <div className="space-y-4 mb-8">
              <h1 className="text-2xl font-bold font-logo text-foreground">
                {errorInfo.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                {errorInfo.description}
              </p>
              {error && (
                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded">
                  Error Code: {error}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <Link
                href="/auth/signin"
                className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                Try Again
              </Link>
              
              <Link
                href="/"
                className="w-full inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </div>
          </div>

          {/* Support Info */}
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Need help?{" "}
              <a href="mailto:support@guuday.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
