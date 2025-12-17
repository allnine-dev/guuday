"use client";

import { doSignIn } from "@/app/auth/actions";
import { useAuthProviders, getProviderIcon, getProviderDisplayName } from "./auth-providers";

export function SignIn() {
  const { providers, loading } = useAuthProviders();

  if (loading) {
    return (
      <div className="flex flex-col w-full space-y-4">
        <div className="animate-pulse">
          <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        </div>
        <div className="animate-pulse">
          <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full space-y-4">
      {Object.entries(providers).map(([providerId, provider]) => (
        <form key={providerId} action={() => doSignIn(providerId as any)}>
          <button
            type="submit"
            className="group w-full inline-flex items-center justify-center py-4 px-6 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {getProviderIcon(providerId)}
            <span className="group-hover:scale-105 transition-transform">
              {getProviderDisplayName(providerId, provider.name)}
            </span>
          </button>
        </form>
      ))}
    </div>
  );
}
