import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { SignIn } from "@/components/auth/sign-in";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Link from "next/link";

interface SignInPageProps {
  searchParams: {
    callbackUrl?: string;
    error?: string;
  };
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const session = await getServerSession(authOptions);

  // If already authenticated, redirect to dashboard or callback URL
  if (session?.user) {
    redirect(searchParams.callbackUrl || "/dashboard");
  }

  const { error, callbackUrl } = searchParams;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <Link href="/" className="text-2xl font-bold font-logo text-foreground">
          Guuday
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
            {/* Header */}
            <div className="text-center space-y-4 mb-8">
              <h1 className="text-3xl font-bold font-logo text-foreground">
                Welcome Back
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Sign in to access your Guuday dashboard
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-800 dark:text-red-200">
                  {error === "OAuthSignin" && "Error occurred during sign-in. Please try again."}
                  {error === "OAuthCallback" && "Error occurred during authentication callback."}
                  {error === "OAuthCreateAccount" && "Could not create account. Please try again."}
                  {error === "EmailCreateAccount" && "Could not create account. Please try again."}
                  {error === "Callback" && "Error occurred during callback. Please try again."}
                  {error === "OAuthAccountNotLinked" && 
                    "Account is already linked to another provider. Please sign in with the original provider."}
                  {error === "EmailSignin" && "Check your email for a sign-in link."}
                  {error === "CredentialsSignin" && "Invalid credentials. Please check your details."}
                  {error === "SessionRequired" && "Please sign in to access this page."}
                  {!["OAuthSignin", "OAuthCallback", "OAuthCreateAccount", "EmailCreateAccount", 
                     "Callback", "OAuthAccountNotLinked", "EmailSignin", "CredentialsSignin", 
                     "SessionRequired"].includes(error) && "An error occurred. Please try again."}
                </p>
              </div>
            )}

            {/* Sign In Component */}
            <SignIn />

            {/* Callback URL Info */}
            {callbackUrl && callbackUrl !== "/" && (
              <div className="mt-6 p-3 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg">
                <p className="text-xs text-primary-800 dark:text-primary-200">
                  You'll be redirected after signing in
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <span className="text-primary-600 dark:text-primary-400">
                Sign up with any provider above
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
