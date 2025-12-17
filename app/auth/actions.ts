"use server";

import { redirect } from "next/navigation";
import { getWorkOSAuthorizationUrl } from "@/lib/workos";



export async function doSignOut() {
  redirect("/api/auth/signout");
}

export async function doSignIn(providerId: string) {
  // Redirect to NextAuth sign-in with the specified provider
  redirect(`/api/auth/signin/${providerId}`);
}

export async function doWorkOSSignIn(email: string) {
  try {
    // Extract domain from email for WorkOS SSO
    const domain = email.split('@')[1];

    // Generate WorkOS authorization URL with the domain
    const authUrl = getWorkOSAuthorizationUrl(undefined, domain);

    // Redirect to WorkOS authorization URL
    redirect(authUrl);
  } catch (error) {
    console.error('WorkOS sign-in error:', error);
    // Fallback to regular WorkOS provider if domain-specific auth fails
    redirect('/api/auth/signin/workos');
  }
}
