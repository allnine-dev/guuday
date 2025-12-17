"use client";

import { doSignOut } from "@/app/auth/actions";

export function SignOut() {
  return (
    <form action={doSignOut}>
      <button
        type="submit"
        className="px-4 py-2 font-semibold text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      >
        Sign out
      </button>
    </form>
  );
}
