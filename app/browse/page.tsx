import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { 
  FileText, 
  Briefcase, 
  Upload, 
  Zap, 
  Users, 
  TrendingUp,
  Lock,
  ArrowRight
} from "lucide-react";

export default function BrowsePage() {
  const features = [
    {
      icon: FileText,
      title: "Resume AI",
      description: "AI-powered resume builder with ATS optimization",
      preview: "Create professional resumes that get noticed",
    },
    {
      icon: Upload,
      title: "Smart Workspace",
      description: "File organization with AI-powered actions",
      preview: "Organize and manage your career documents",
    },
    {
      icon: Briefcase,
      title: "Guuday Business",
      description: "Business planning tools and educational resources",
      preview: "Build and grow your business with AI assistance",
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights",
      description: "Track your progress and optimize your approach",
      preview: "Get insights into your career and business growth",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/logos/symbol.png"
              alt="Guuday symbol"
              width={32}
              height={32}
              className="rounded-md"
            />
            <span className="font-bold font-logo text-xl text-gray-900 dark:text-gray-100">Guuday</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="px-4 py-2 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Image
              src="/assets/logos/logo.png"
              alt="Guuday logo"
              width={400}
              height={100}
              priority
              className="mx-auto mb-8"
            />
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Make today a <span className="text-primary-600">Guuday</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              AI-powered smart workspace for creating professional resumes, organizing career files, 
              and building your business with intelligent tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-12">
              Powerful Features for Your Success
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <feature.icon className="h-8 w-8 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        {feature.description}
                      </p>
                      <p className="text-sm text-primary-600 dark:text-primary-400">
                        {feature.preview}
                      </p>
                    </div>
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-8">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Ready to Transform Your Career?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Join thousands of professionals who use Guuday to accelerate their career growth 
                and business success with AI-powered tools.
              </p>
              <Link
                href="/"
                className="inline-flex items-center px-8 py-4 font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors text-lg"
              >
                Start Your Journey
                <Zap className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-white/80 dark:bg-gray-900/80 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <p>Powered by the Allnine Network</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
