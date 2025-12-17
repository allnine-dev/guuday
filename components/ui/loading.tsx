import { Loader2, FileText, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <Loader2 
      className={cn("animate-spin", sizeClasses[size], className)} 
    />
  );
}

interface LoadingStateProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingState({ 
  message = "Loading...", 
  size = "md", 
  className 
}: LoadingStateProps) {
  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <div className="text-center">
        <LoadingSpinner size={size} className="mx-auto text-indigo-600 mb-4" />
        <p className="text-gray-600 text-sm">{message}</p>
      </div>
    </div>
  );
}

interface PageLoadingProps {
  title?: string;
  description?: string;
}

export function PageLoading({ 
  title = "Loading", 
  description = "Please wait while we load your content..." 
}: PageLoadingProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 text-indigo-600 mb-4">
          <LoadingSpinner size="lg" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

interface SkeletonProps {
  className?: string;
  variant?: "text" | "rectangular" | "circular";
}

export function Skeleton({ className, variant = "rectangular" }: SkeletonProps) {
  const baseClasses = "animate-pulse bg-gray-200";
  const variantClasses = {
    text: "h-4 rounded",
    rectangular: "rounded-md",
    circular: "rounded-full",
  };

  return (
    <div 
      className={cn(baseClasses, variantClasses[variant], className)} 
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
      <Skeleton className="h-6 w-3/4" variant="text" />
      <Skeleton className="h-4 w-full" variant="text" />
      <Skeleton className="h-4 w-2/3" variant="text" />
      <div className="flex space-x-2 pt-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-16" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4 bg-white border border-gray-200 rounded-lg">
          <Skeleton className="h-10 w-10" variant="circular" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" variant="text" />
            <Skeleton className="h-3 w-1/2" variant="text" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}

interface AILoadingProps {
  message?: string;
  feature?: string;
}

export function AILoading({ 
  message = "AI is thinking...", 
  feature = "content" 
}: AILoadingProps) {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="text-center">
        <div className="relative mx-auto h-12 w-12 mb-4">
          <Sparkles className="h-12 w-12 text-purple-600 animate-pulse" />
          <div className="absolute inset-0 h-12 w-12 text-purple-400 animate-ping">
            <Sparkles className="h-12 w-12" />
          </div>
        </div>
        <p className="text-gray-700 font-medium mb-1">{message}</p>
        <p className="text-gray-500 text-sm">Generating {feature} with AI...</p>
      </div>
    </div>
  );
}

interface FileLoadingProps {
  fileName?: string;
  action?: string;
}

export function FileLoading({ 
  fileName = "file", 
  action = "processing" 
}: FileLoadingProps) {
  return (
    <div className="flex items-center space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <FileText className="h-5 w-5 text-blue-600" />
      <div className="flex-1">
        <p className="text-sm font-medium text-blue-900">
          {action.charAt(0).toUpperCase() + action.slice(1)} {fileName}...
        </p>
      </div>
      <LoadingSpinner size="sm" className="text-blue-600" />
    </div>
  );
}
