"use client";

import { useState } from "react";
import { WorkOSSignIn } from "./workos-sign-in";
import { doWorkOSSignIn } from "@/app/auth/actions";

export function WorkOSSignInWrapper() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async (email: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await doWorkOSSignIn(email);
    } catch (err) {
      console.error('Sign-in error:', err);
      setError('Failed to initiate sign-in. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}
      <WorkOSSignIn onSignIn={handleSignIn} loading={loading} />
    </div>
  );
}
